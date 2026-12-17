import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {connecticutTowns as towns} from '../lib/connecticut-towns.ts';
import {townPhotography} from '../lib/town-photography.ts';
import {townRestaurants,joeyTopPicks} from '../lib/town-restaurants.ts';
import {shorelineGuides} from '../lib/shoreline-guides.ts';
import {townHighlights} from '../lib/town-highlights.ts';
import {fy2027MillRates} from '../lib/fy2027-mill-rates.ts';
import schools from '../lib/community/school.json' with {type:'json'};
import census from '../lib/community/census.json' with {type:'json'};
import crime from '../lib/community/crime.json' with {type:'json'};
import sites from '../lib/community/municipal-sites.json' with {type:'json'};
import sources from '../lib/community-sources.json' with {type:'json'};
import coverage from '../docs/statewide-coverage.json' with {type:'json'};

const slugs=towns.map(t=>t.slug).sort();
test('All state datasets cover exactly the canonical 169 slugs and reconcile to Census controls',()=>{
  for(const rows of [schools,census,crime,fy2027MillRates])assert.deepEqual(Object.keys(rows).sort(),slugs);
  assert.equal(Object.values(census).reduce((n,v)=>n+v.population,0),3605944);
  assert.equal(Object.values(census).reduce((n,v)=>n+v.housing,0),1530197);
  for(const {slug,fips} of towns){
    assert.equal(census[slug].fips,fips);
    assert.ok(census[slug].population>0&&census[slug].housing>0);
    assert.match(schools[slug].code,/^\d{7}$/);
    assert.ok(schools[slug].name&&schools[slug].district);
    assert.ok(fy2027MillRates[slug]>0&&fy2027MillRates[slug]<200);
  }
  assert.equal(fy2027MillRates['west-haven'],25.58);
  assert.equal(fy2027MillRates.milford,28.67);
  assert.equal(schools.haddam.code,'2176112');
  assert.equal(schools.harwinton.code,'2100312');
});
test('DESPP reporting areas retain split jurisdictions, page citations and valid offense totals',()=>{
  const seen=new Set();
  for(const [slug,rows] of Object.entries(crime)){
    assert.equal(rows.length,slug==='groton'?3:slug==='windham'?2:1);
    for(const row of rows){
      assert.ok(row.area&&row.page>=97&&row.page<=102);
      assert.ok(['police','trooper','state'].includes(row.reporting));
      assert.ok(Number.isSafeInteger(row.total)&&row.total>=0);
      assert.match(row.ori,/^CT[A-Z0-9]{7}$/);
      assert.ok(!seen.has(row.ori));
      seen.add(row.ori);
    }
  }
  assert.equal(seen.size,172);
  assert.ok(crime.windham.some(r=>r.area==='Willimantic'));
  assert.ok(crime.groton.some(r=>r.area==='Groton Long Point'));
});
test('Every town has distinct bilingual local content and places',()=>{
  for(const slug of slugs){
    const g=townHighlights[slug]??shorelineGuides[slug];
    assert.ok(g?.en.length>50&&g.es.length>50&&g.en!==g.es&&g.places.length>0,slug);
    if(shorelineGuides[slug]?.checkedOn)assert.ok(URL.canParse(shorelineGuides[slug].source));
  }
});
test('Gallery captions, rights, legacy attribution corrections and dates are preserved',()=>{
  for(const slug of slugs){
    const photos=townPhotography[slug];
    assert.ok(photos?.length,slug);
    assert.equal(new Set(photos.map(p=>p.file)).size,photos.length);
    for(const p of photos){
      assert.ok(p.title&&p.titleEs&&p.credit&&p.license&&p.file);
      assert.match(p.checkedOn,/^\d{4}-\d\d-\d\d$/);
      assert.equal(new URL(p.licenseUrl).hostname,'creativecommons.org');
      const match=p.license.match(/^CC (BY(?:-SA)?) (\d\.\d)$/);
      const expected=match?'/licenses/'+match[1].toLowerCase()+'/'+match[2]+'/':'/publicdomain/zero/1.0/';
      assert.ok(new URL(p.licenseUrl).pathname.startsWith(expected),slug+' '+p.file);
    }
  }
  assert.equal(townPhotography['east-haven'].find(x=>x.file==='EH Old Stone Church.jpg').credit,'Dep369');
});
test('State tourism entries link to operators and never imply personal endorsement or ratings',()=>{
  const rows=Object.values(townRestaurants).flat().filter(x=>x.sourceUrl.startsWith('https://ctvisit.com/listings/')&&x.checkedOn==='2026-12-17');
  assert.equal(rows.length,135);
  for(const r of rows){
    assert.equal(new URL(r.website).protocol,'https:');
    assert.notEqual(new URL(r.website).hostname,'ctvisit.com');
    assert.ok(!r.rating&&!r.reviewCount);
  }
  assert.deepEqual(Object.keys(joeyTopPicks).sort(),['branford','cheshire','west-haven']);
});
test('The inventory reproduces from the public data, with unconfirmed municipal sites left open',()=>{
  execFileSync(process.execPath,['scripts/town-coverage.mjs','--check']);
  assert.deepEqual(coverage.gaps.map(r=>r.slug).sort(),slugs);
  assert.equal(coverage.byCounty.reduce((total,r)=>total+r.towns,0),169);
  assert.equal(coverage.summary.directMunicipalSites,Object.keys(sites).length);
  for(const r of coverage.gaps){
    assert.equal(r.missing.includes('confirmed-municipal-homepage'),!sites[r.slug]);
    assert.equal(r.missing.includes('restaurants-to-five'),r.restaurants<5);
  }
});
test('Every town appears in the read-only watch and no affiliate links are probed',()=>{
  const rows=JSON.parse(execFileSync(process.execPath,['scripts/source-registry.mjs'],{maxBuffer:4_000_000}));
  assert.equal(new Set(rows.map(x=>x.url)).size,rows.length);
  const monitored=new Set(rows.flatMap(x=>x.towns));
  assert.ok(slugs.every(s=>monitored.has(s)));
  for(const r of rows)assert.doesNotMatch(r.url,/affiliateKey|amazon\.com|frontier\.com|mgarealty\.com/i);
  assert.equal(Object.keys(sources).length,5);
  for(const source of Object.values(sources)){
    assert.ok(Number.isFinite(Date.parse(source.checkedAt)));
    assert.match(source.sha256,/^[a-f0-9]{64}$/);
    assert.equal(new URL(source.url).protocol,'https:');
  }
});
test('Town review CSV keeps historical and planning-region Census identifiers distinct',()=>{
  const [header,...rows]=readFileSync('supabase/review/towns.csv','utf8').trim().split('\n');
  assert.equal(header,'name,slug,county_id,planning_region_id,census_geoid,latitude,longitude');
  assert.equal(rows.length,169);
  const names=['Fairfield','Hartford','Litchfield','Middlesex','New Haven','New London','Tolland','Windham'];
  const geoids=new Set(),seen=new Set();
  for(const line of rows){
    const [name,slug,county,region,geoid,lat,lon]=line.split(',');
    const town=towns.find(t=>t.slug===slug);
    assert.equal(town.name,name);
    assert.equal(names[Number(county)-1],town.county);
    assert.match(region,/^[1-9]$/);
    assert.equal(geoid,'091'+region+'0'+town.fips.slice(-5));
    assert.notEqual(geoid,town.fips);
    assert.ok(Number(lat)>40.9&&Number(lat)<42.1&&Number(lon)>-73.8&&Number(lon)<-71.7);
    geoids.add(geoid);seen.add(slug);
  }
  assert.equal(geoids.size,169);
  assert.deepEqual([...seen].sort(),slugs);
});
