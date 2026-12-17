"""Build a review-only reference CSV. No database connection and no writes to Git paths."""
import argparse
import csv
import hashlib
import io
import json
import re
import subprocess
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'artifacts' / 'town-reference'
REVIEW = ROOT / 'supabase' / 'review'
PREFIX = 'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_gaz_'


def check(valid, message):
    if not valid:
        raise ValueError(message)


def source(name):
    url = PREFIX + name + '_09.txt'
    request = urllib.request.Request(url, headers={'User-Agent':'ExploreConnecticutLiving/1.0 (reference review)'})
    with urllib.request.urlopen(request, timeout=22) as r:
        data = r.read(500_001)
        check(r.status == 200 and r.url == url and 0 < len(data) <= 500_000, 'Unexpected Census response')
        metadata = dict(url=url, sha256=hashlib.sha256(data).hexdigest(),
                        lastModified=r.headers.get('Last-Modified'),
                        checkedAt=datetime.now(timezone.utc).isoformat(timespec='seconds'))
    rows = list(csv.DictReader(io.StringIO(data.decode('utf-8-sig')), delimiter='|'))
    check(all(r['USPS']=='CT' and r['GEOID'].startswith('09') for r in rows), 'Connecticut only')
    check(len({r['GEOID'] for r in rows}) == len(rows), 'Duplicate Census GEOID')
    return rows, metadata


def reference_ids(table, count):
    # Use only the reviewed seed IDs. Reconfirm those against the target before any future import.
    sql = (ROOT / 'supabase/migrations/0001_foundation.sql').read_text()
    values = sql.split(f'insert into public.{table} (id,name,slug) values')[1].split(';')[0]
    rows = re.findall(r"\((\d+),'([^']+)','[^']+'\)", values)
    ids = {name: int(key) for key, name in rows}
    check(len(rows) == len(ids) == len(set(ids.values())) == count, f'Unexpected {table} reference list')
    return ids


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true', help='Also compare to the reviewed CSV and source hashes')
    args = parser.parse_args()
    towns = json.loads(subprocess.check_output(['node','--input-type=module','-e',
        "import {connecticutTowns as t} from './lib/connecticut-towns.ts';console.log(JSON.stringify(t))"], cwd=ROOT))
    counties = reference_ids('counties',8)
    regions = reference_ids('planning_regions',9)
    rows, local_source = source('cousubs')
    region_rows, region_source = source('counties')
    by_region = {r['GEOID']:regions[r['NAME'].removesuffix(' Planning Region')] for r in region_rows}
    check(len(by_region) == len(set(by_region.values())) == 9, 'Planning regions')
    check(all(r['NAME']=='County subdivisions not defined' and r['GEOID'].endswith('00000')
              for r in rows if r['FUNCSTAT']=='F'), 'Unknown nonmunicipal geography')
    actual = [r for r in rows if r['FUNCSTAT']!='F']
    by_name = {r['NAME']:r for r in actual}
    check(len(towns)==len(actual)==len(by_name)==169, 'Missing or duplicate town')
    output = io.StringIO()
    writer = csv.writer(output, lineterminator='\n')
    writer.writerow(['name','slug','county_id','planning_region_id','census_geoid','latitude','longitude'])
    counts = Counter()
    for t in sorted(towns,key=lambda t:t['slug']):
        r = by_name[t['name']+' town']
        geoid = r['GEOID']
        check(r['FUNCSTAT'] in ('A','C') and re.fullmatch(r'09\d{8}',geoid), 'Unexpected town code')
        # Only the subdivision part is stable across the change from counties to planning regions.
        check(geoid[-5:] == t['fips'][-5:], 'Town subdivision mismatch for '+t['slug'])
        check(40.9<float(r['INTPTLAT'])<42.1 and -73.8<float(r['INTPTLONG'])<-71.7, 'Unexpected internal point')
        region = by_region[geoid[:5]]
        counts[region] += 1
        writer.writerow([t['name'],t['slug'],counties[t['county']],region,geoid,r['INTPTLAT'],r['INTPTLONG']])
    check(len(counts)==9, 'Missing planning region')
    OUTPUT.mkdir(parents=True,exist_ok=True)
    data = output.getvalue()
    metadata = {'subdivisions':local_source,'planningRegions':region_source}
    (OUTPUT/'towns.csv').write_text(data)
    (OUTPUT/'sources.json').write_text(json.dumps(metadata,indent=2)+'\n')
    if args.check:
        check((REVIEW/'towns.csv').read_text()==data, 'Town reference changes require review')
        previous = json.loads((REVIEW/'sources.json').read_text())
        check(all(previous[k]['sha256']==v['sha256'] and previous[k]['url']==v['url']
                  for k,v in metadata.items()), 'Census source changes require review')
    print('Review only, no database changes.', len(towns), 'towns,',len(counties),'counties,',len(regions),'regions.')
    print('Planning region counts', sorted(counts.items()))


if __name__ == '__main__':
    main()
