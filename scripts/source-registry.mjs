// Registry for scheduled public checks. Never send secrets or visit affiliate tracking URLs.
import {readFileSync} from 'node:fs';
import {connecticutTowns} from '../lib/connecticut-towns.ts';
import {townOfficialLinks} from '../lib/town-official-links.ts';
import {townRestaurants} from '../lib/town-restaurants.ts';
import {getVerifiedTownRestaurants} from '../lib/verified-town-restaurants.ts';
import {townPhotography} from '../lib/town-photography.ts';
import {shorelineGuides} from '../lib/shoreline-guides.ts';
import {fy2027MillRateSource} from '../lib/fy2027-mill-rates.ts';
import sites from '../lib/community/municipal-sites.json' with {type:'json'};

const registry=new Map();
function add(raw,category,town='*'){
  if(!raw)return;
  const url=new URL(raw);
  if(url.username||url.password||url.protocol!=='https:'||url.port)throw Error('Invalid public source for '+town);
  if(/(^|\.)(amazon\.com|frontier\.com|amzn\.to|mgarealty\.com)$/.test(url.hostname))return;
  url.hash='';
  const key=url.href;
  if(!registry.has(key))registry.set(key,{url:key,categories:new Set(),towns:new Set()});
  registry.get(key).categories.add(category);
  registry.get(key).towns.add(town);
}
add(fy2027MillRateSource,'tax');
add('https://ct.beyond2020.com/','crime');
add('https://data.census.gov/','demographics');
add('https://data.ct.gov/Education/Education-Directory/9k2y-kqxn','schools');
const resources=readFileSync(new URL('../app/[locale]/towns/[slug]/TownMovingResources.tsx',import.meta.url),'utf8');
for(const [,href] of resources.matchAll(/href="(https:\/\/[^"]+)"/g)){
  add(href,'moving-and-utilities');
}
for(const {slug} of connecticutTowns){
  add(sites[slug],'municipality',slug);
  for(const {url} of townOfficialLinks[slug]??[])add(url,'local-resources',slug);
  for(const row of [...(townRestaurants[slug]??[]),...getVerifiedTownRestaurants(slug)]){
    add(row.sourceUrl,'dining',slug);
    add(row.website,'dining',slug);
  }
  add(shorelineGuides[slug]?.source,'local-guide',slug);
  for(const p of townPhotography[slug]??[])add('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(p.file),'photography',slug);
}
console.log(JSON.stringify([...registry.values()].map(r=>({...r,towns:[...r.towns],categories:[...r.categories]}))));
