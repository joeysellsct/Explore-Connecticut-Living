"""Rebuild review candidates from primary sources. Never edit published data."""
import hashlib
import io
import json
import re
import subprocess
import sys
import urllib.request
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'artifacts' / 'statewide'
SOURCES = {
    'tax': 'https://data.ct.gov/resource/emyx-j53e.json?fiscal_year=2027&$limit=2000',
    'school': 'https://data.ct.gov/resource/9k2y-kqxn.json?$limit=5000',
    'census': 'https://www2.census.gov/programs-surveys/decennial/2020/data/01-Redistricting_File--PL_94-171/Connecticut/ct2020.pl.zip',
    'crime': 'https://portal.ct.gov/despp/-/media/despp-beta/pdf/data/cic-annual-report-2025.pdf?rev=0b73fb2ae32e4b29b573afcd10292f3d&hash=8EFEDC5B315C6FB55B9954C1AA961026',
    'municipality': 'https://portal.ct.gov/en/Government/Cities-and-Towns',
}


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def unique(rows, key):
    result = {}
    for row in rows:
        name = row[key]
        require(name and name not in result, f'Missing or duplicate {key} {name}')
        result[name] = row
    return result


def tax(data, towns):
    rows = json.loads(data)
    require(169 <= len(rows) < 2000, 'OPM feed size or truncation')
    base = unique((r for r in rows if r['town_code'] == r.get('service_district_code')), 'municipality')
    require(len(base) == 169 and len(unique(base.values(), 'town_code')) == 169, 'OPM coverage')
    result = {}
    for t in towns:
        row = base[t['name']]
        require(row['grand_list_year'] == '2025' and row['fiscal_year'] == '2027', 'Unexpected tax year')
        rate = float(row['mill_rate_real_personal'])
        require(0 < rate < 200, 'Invalid tax rate')
        result[t['slug']] = rate
    return result


def school(data, towns):
    rows = json.loads(data)
    require(900 < len(rows) < 5000, 'CSDE feed size or truncation')
    schools = unique((r for r in rows if r['organization_type'] in ('Public Schools', 'Regional Schools')), 'organization_code')
    # A directory mailing locality may differ from a town. Use named districts
    # first, then regional locations. Two localities require explicit CSDE codes.
    regional_codes = {'Haddam': '2176112', 'Harwinton': '2100312'}
    result = {}
    for t in towns:
        name = t['name']
        options = [r for r in schools.values() if r['district_name'] == name + ' School District']
        if not options:
            options = [r for r in schools.values() if r['organization_type'] == 'Regional Schools' and r['town'] == name]
        if name in regional_codes:
            options = [schools[regional_codes[name]]]
            require(name in options[0]['name'], 'Unexpected regional school')
        require(options and len({r['district_name'] for r in options}) == 1, 'School district ambiguous: ' + name)
        row = min(options, key=lambda s: s['organization_code'])
        require(re.fullmatch(r'\d{7}', row['organization_code']) and row['name'].strip(), 'Invalid CSDE record')
        result[t['slug']] = dict(code=row['organization_code'], name=row['name'], district=row['district_name'])
    return result


def census(data, towns):
    with ZipFile(io.BytesIO(data)) as archive:
        member = archive.getinfo('ctgeo2020.pl')
        require(member.file_size < 120_000_000, 'Unexpected Census file size')
        with archive.open(member) as stream:
            rows = [line.decode('latin1').split('|') for line in stream if line.startswith(b'PLST|CT|060|00|00|')]
    by_fips = unique(rows, 9)
    result = {}
    for t in towns:
        row = by_fips[t['fips']]
        require(row[86] == t['name'] and row[88] in ('A', 'C'), 'Census 2020 FIPS/name mismatch')
        population, housing = int(row[90]), int(row[91])
        require(population > 0 and housing > 0, 'Invalid Census counts')
        result[t['slug']] = dict(fips=t['fips'], population=population, housing=housing)
    # Ignore only zero-population, zero-housing water areas.
    for fips in set(by_fips) - {t["fips"] for t in towns}:
        require(by_fips[fips][88] == "F" and by_fips[fips][90:92] == ["0", "0"], "Unmatched Census geography")
    require(sum(x['population'] for x in result.values()) == 3605944 and
            sum(x['housing'] for x in result.values()) == 1530197, 'CT totals do not reconcile')
    return result


def crime(data, towns):
    pages = subprocess.run(['pdftotext', '-layout', '-f', '108', '-l', '113', '-', '-'],
                           input=data, capture_output=True, timeout=45, check=True).stdout.decode().split('\f')
    aliases = {'East Lyme (Niantic)': 'East Lyme', 'Killingly/Danielson': 'Killingly',
               'Mansfield (Storrs)': 'Mansfield', 'Willimantic': 'Windham',
               'Groton City': 'Groton', 'Groton Town': 'Groton', 'Groton Long Point': 'Groton'}
    result = {t['slug']: [] for t in towns}
    slugs = {t['name']: t['slug'] for t in towns}
    seen = set()
    for page, text in enumerate(pages[:6], 97):
        kind = 'police' if page < 100 else 'trooper' if page < 102 else 'state'
        require('Total NIBRS' in text and 'Section 13: Town Data' in text, 'Crime table format changed')
        for line in text.splitlines():
            fields = line.replace(',', '').split()
            if not fields or not fields[0].startswith('CT'):
                continue
            ori = fields[0]
            require(re.fullmatch(r'CT[A-Z0-9]{7}', ori) and ori not in seen, 'Invalid or duplicate ORI')
            seen.add(ori)
            label = ' '.join(fields[1:-7 if kind == 'police' else -8])
            slug = slugs[aliases.get(label, label)]
            total, persons, property_count, society = map(int, fields[-4:])
            require(min(persons, property_count, society) >= 0 and total == persons + property_count + society,
                    'Inconsistent offense counts for ' + label)
            result[slug].append(dict(area=label, ori=ori, reporting=kind, total=total, page=page))
    require(len(seen) == 172, 'Crime row count')
    for slug, rows in result.items():
        require(len(rows) == {'groton': 3, 'windham': 2}.get(slug, 1), 'Crime coverage: ' + slug)
    return result


class Directory(HTMLParser):
    def __init__(self):
        super().__init__()
        self.href = None
        self.links = {}

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.href = dict(attrs).get('href')
            self.label = ''

    def handle_data(self, data):
        if self.href:
            self.label += data

    def handle_endtag(self, tag):
        if tag == 'a' and self.href:
            self.links.setdefault(self.label.strip(), set()).add(self.href.strip())
            self.href = None


def municipality(data, towns):
    directory = Directory()
    directory.feed(data.decode())
    result = {}
    for t in towns:
        links = directory.links[t['name']]
        require(len(links) == 1, 'Ambiguous CT directory entry')
        url = next(iter(links))
        require(re.fullmatch(r'https?://[a-zA-Z0-9.-]+(?:/[^\s]*)?', url), 'Unknown directory format')
        result[t['slug']] = url.replace('http:', 'https:', 1)
    return result


def digest(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True).encode()).hexdigest()


def write(name, data):
    (OUTPUT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    towns = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
        "import {connecticutTowns} from './lib/connecticut-towns.ts'; console.log(JSON.stringify(connecticutTowns))"], cwd=ROOT))
    require(len(unique(towns, 'slug')) == len(unique(towns, 'fips')) == 169, 'Town registry')
    baseline = ROOT / 'lib/community-sources.json'
    reviewed = json.loads(baseline.read_text()) if baseline.exists() else {}
    report = {}
    parsers = dict(tax=tax, school=school, census=census, crime=crime, municipality=municipality)
    for key, url in SOURCES.items():
        (OUTPUT / (key + '.json')).unlink(missing_ok=True)
        now = datetime.now(timezone.utc)
        entry = report[key] = dict(url=url, checkedAt=now.isoformat(timespec='seconds'))
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'ExploreConnecticutLiving/1.0 (source verification)'})
            with urllib.request.urlopen(req, timeout=45) as response:
                require(response.status == 200 and response.url == url, 'Unexpected status or redirect')
                entry['lastModified'] = response.headers.get('Last-Modified')
                data = response.read(25_000_001)
            require(len(data) <= 25_000_000, 'Oversized response')
            rows = parsers[key](data, towns)
            entry['sha256'] = digest(rows)
            previous = reviewed.get(key, {})
            entry['status'] = 'unchanged' if previous.get('url') == url and previous.get('sha256') == entry['sha256'] else 'review'
            if previous:
                days = (now - datetime.fromisoformat(previous['checkedAt'])).days
                require(days >= 0, 'Review timestamp is in the future')
                entry['daysSinceReview'] = days
                entry['stale'] = days >= (30 if key in ('tax','school','municipality') else 180)
            write(key + '.json', rows)
            if key != 'municipality':
                if key == 'tax':
                    published = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
                        "import {fy2027MillRates} from './lib/fy2027-mill-rates.ts'; console.log(JSON.stringify(fy2027MillRates))"], cwd=ROOT))
                else:
                    published = json.loads((ROOT / 'lib/community' / (key + '.json')).read_text())
                entry['differentTowns'] = sorted(k for k in set(published) | set(rows) if published.get(k) != rows.get(k))
                if entry['differentTowns']:
                    entry['status'] = 'review'
        except Exception as error:
            entry.update(status='error', error=f'{type(error).__name__}: {str(error)[:120]}')
        print(key, entry['status'], entry.get('error', ''))
    write('report.json', report)
    if any(r['status'] != 'unchanged' or r.get('stale') for r in report.values()):
        sys.exit(1)


if __name__ == '__main__':
    main()
