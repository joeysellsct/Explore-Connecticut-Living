"""Observe public sources in daily batches. No credentials, publishing or application writes."""
import argparse
import hashlib
import ipaddress
import json
import re
import socket
import subprocess
import time
import urllib.error
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'artifacts' / 'source-watch'
WINDOW = 28
MAX_SIZE = 4_000_000


def validate(url):
    u = urlsplit(url)
    if (u.scheme != 'https' or u.username is not None or u.password is not None
            or u.port not in (None, 443) or not u.hostname or '.' not in u.hostname
            or not re.fullmatch('[a-z0-9.-]+', u.hostname)):
        raise ValueError('Invalid public URL')
    addresses = socket.getaddrinfo(u.hostname, 443, type=socket.SOCK_STREAM)
    if not addresses or not all(ipaddress.ip_address(a[4][0]).is_global for a in addresses):
        raise ValueError('Nonpublic destination')


class SafeRedirect(urllib.request.HTTPRedirectHandler):
    max_redirections = 3

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        validate(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hidden = 0
        self.chunks = []

    def handle_starttag(self, tag, attrs):
        if tag in ('style', 'script', 'svg', 'template'):
            self.hidden += 1
        if tag == 'a' and not self.hidden:
            href = dict(attrs).get('href') or ''
            if re.search(r'\.pdf(?:$|[?#])', href, re.I):
                self.chunks.append(href.split('?')[0])

    def handle_endtag(self, tag):
        if tag in ('style', 'script', 'svg', 'template'):
            self.hidden = max(self.hidden - 1, 0)

    def handle_data(self, text):
        if not self.hidden:
            self.chunks.append(text)


def observe(url):
    validate(url)
    client = urllib.request.build_opener(SafeRedirect())
    request = urllib.request.Request(url, headers={'User-Agent': 'ExploreConnecticutLiving/1.0 (public source monitoring)'})
    with client.open(request, timeout=15) as response:
        destination = response.url
        validate(destination)
        content_type = response.headers.get_content_type()
        raw = response.read(MAX_SIZE + 1)
        if response.status != 200 or not raw or len(raw) > MAX_SIZE:
            raise ValueError('Non-200, empty or oversized')
        if content_type == 'text/html':
            parser = VisibleText()
            parser.feed(raw.decode(response.headers.get_content_charset() or 'utf-8', errors='replace'))
            visible = ' '.join(' '.join(parser.chunks).split())
            if len(visible) < 100 or re.search(
                r'captcha|domain for sale|web page blocked|verify you are human|access denied|'
                r'page not found|just a moment\.\.\.|checking your browser', visible[:600], re.I
            ):
                raise ValueError('Thin page, challenge or possible soft error')
            raw = visible.encode()
        elif content_type != 'application/pdf' or not raw.startswith(b'%PDF-'):
            raise ValueError('Unsupported or unexpected response type')
        return dict(sha256=hashlib.sha256(raw).hexdigest(), lastModified=response.headers.get('Last-Modified'),
                    destinationHost=urlsplit(destination).hostname, redirected=destination != url)


def run():
    parser = argparse.ArgumentParser()
    parser.add_argument('--limit', type=int, help='Small local check of the first N registered URLs')
    parser.add_argument('--shard', type=int, choices=range(WINDOW))
    args = parser.parse_args()
    OUT.mkdir(exist_ok=True, parents=True)
    cache = OUT / 'observations.json'
    prior = json.loads(cache.read_text()) if cache.exists() else {}
    now = datetime.now(timezone.utc)
    start = now.isoformat(timespec='seconds')
    shard = args.shard if args.shard is not None else now.date().toordinal() % WINDOW
    sources = json.loads(subprocess.check_output(['node','--no-warnings','scripts/source-registry.mjs'], cwd=ROOT))
    if len({t for s in sources for t in s['towns'] if t != '*'}) != 169:
        raise ValueError('Missing town source registrations')
    selected = sources[:args.limit] if args.limit else [
        row for row in sources if int(hashlib.sha256(row['url'].encode()).hexdigest(), 16) % WINDOW == shard]
    if not selected:
        raise ValueError('Empty sample')
    report = []
    last = {}
    for row in selected:
        url = row['url']
        host = urlsplit(url).hostname
        old = prior.get(url, {})
        entry = dict(**row, previousSuccess=old.get('checkedAt'), previousHash=old.get('sha256'))
        if old:
            entry['staleBeforeCheck'] = (now - datetime.fromisoformat(old['checkedAt'])).days >= WINDOW + 7
        try:
            time.sleep(max(0, last.get(host, 0) + 2 - time.monotonic()))
            observation = observe(url)
            entry['status'] = ('first_observation' if not old else 'unchanged' if
                               all(old.get(k) == observation[k] for k in ('sha256','destinationHost','redirected'))
                               else 'changed')
            entry.update(observation)
            prior[url] = dict(**observation, checkedAt=datetime.now(timezone.utc).isoformat(timespec='seconds'))
        except (OSError, ValueError, LookupError, urllib.error.URLError) as exc:
            entry.update(status='error', error=type(exc).__name__, code=getattr(exc, 'code', None))
        entry['checkedAt'] = datetime.now(timezone.utc).isoformat(timespec='seconds')
        last[host] = time.monotonic()
        report.append(entry)
    summary = dict(startedAt=start, shard=shard, cycleDays=WINDOW, registered=len(sources),
                   examined=len(report), counts=Counter(x['status'] for x in report),
                   stale=[s['url'] for s in sources if s['url'] in prior and
                          (now-datetime.fromisoformat(prior[s['url']]['checkedAt'])).days >= WINDOW+7],
                   neverObserved=sum(s['url'] not in prior for s in sources))
    (OUT / 'report.json').write_text(json.dumps(dict(**summary, checks=report), indent=2)+'\n')
    # The cache is previous network evidence only. Failed checks retain their
    # previous successful observation. Content baselines always live in Git.
    cache.with_suffix('.tmp').write_text(json.dumps(prior, sort_keys=True)+'\n')
    cache.with_suffix('.tmp').replace(cache)
    print(json.dumps({k:v for k,v in summary.items() if k != 'stale'}), 'stale', len(summary['stale']))
    if any(x['status'] in ('changed', 'error') for x in report) or summary['stale']:
        print('::warning::Public source changes or unresolved checks need review in the report')


if __name__ == '__main__':
    run()
