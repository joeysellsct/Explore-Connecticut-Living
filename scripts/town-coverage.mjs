// Deterministic inventory of what the public components can render.
// A populated field never implies a town has passed editorial or launch review.
import {readFileSync,writeFileSync} from 'node:fs';
import {connecticutTowns as towns} from '../lib/connecticut-towns.ts';
import {fy2027MillRates} from '../lib/fy2027-mill-rates.ts';
import {townHighlights} from '../lib/town-highlights.ts';
import {shorelineGuides} from '../lib/shoreline-guides.ts';
import {townOfficialLinks} from '../lib/town-official-links.ts';
import {townPhotography} from '../lib/town-photography.ts';
import {townRestaurants} from '../lib/town-restaurants.ts';
import {getVerifiedTownRestaurants} from '../lib/verified-town-restaurants.ts';
import {uiElectricTowns} from '../lib/moving-resources.ts';
import sites from '../lib/community/municipal-sites.json' with {type:'json'};
import census from '../lib/community/census.json' with {type:'json'};
import schools from '../lib/community/school.json' with {type:'json'};
import crime from '../lib/community/crime.json' with {type:'json'};
import sources from '../lib/community-sources.json' with {type:'json'};

if(towns.length!==169||new Set(towns.map(t=>t.slug)).size!==169)throw Error('Expected 169 distinct municipalities');
const countyOrder=['New Haven','Fairfield','Hartford','Litchfield','Middlesex','New London','Tolland','Windham'];
const priority=slug=>slug==='milford'?0:slug==='west-haven'?1:2;
const bilingual=g=>Boolean(g?.en?.trim()&&g?.es?.trim()&&g.en!==g.es);
const completeCredit=p=>p.file&&p.credit&&p.license&&p.licenseUrl&&p.title&&p.titleEs;
const diningKey=r=>r.name.toLowerCase().replace(/[’']/g,'').trim();
const gaps=towns.map(({slug,county,name})=>{
  const guides=[townHighlights[slug],shorelineGuides[slug]].filter(bilingual);
  const links=townOfficialLinks[slug]??[];
  const urls=links.map(x=>x.url);
  const restaurantRows=[...(townRestaurants[slug]||[]),...getVerifiedTownRestaurants(slug)];
  const dated=restaurantRows.filter(x=>x.sourceUrl&&(x.checkedOn||x.verifiedOn));
  const restaurants=new Set(dated.map(diningKey)).size;
  const photos=townPhotography[slug]??[];
  const row={
    county,town:name,slug,bilingualGuide:guides.length>0,
    pointsOfInterest:new Set(guides.flatMap(g=>g.places).filter(Boolean)).size,
    schoolDirectory:!!schools[slug]?.code,census:!!census[slug]?.population,
    crimeReportingAreas:crime[slug]?.length||0,fy2027BaseRate:fy2027MillRates[slug]>0,
    municipalSite:sites[slug]??null,municipalLinks:links.length,
    duplicateMunicipalUrls:[...new Set(urls.filter((url,index)=>urls.indexOf(url)!==index))],
    incompleteMunicipalTranslations:links.filter(l=>!bilingual(l)).length,
    restaurants,operatorAndTourism:dated.filter(r=>r.website&&r.sourceUrl.startsWith('https://ctvisit.com/')).length,
    oldestDiningCheck:dated.map(r=>r.checkedOn||r.verifiedOn).sort()[0]??null,
    photos:photos.length,bilingualPhotoCredits:photos.filter(completeCredit).length,
    datedPhotoChecks:photos.filter(p=>p.checkedOn&&completeCredit(p)).length,
    electricServiceAreaUI:uiElectricTowns.has(slug),
    missing:[
      ...(!guides.length?['bilingual-guide']:[]),
      ...(!guides.some(g=>g.places?.length)?['points-of-interest']:[]),
      ...(!schools[slug]?['school-directory']:[]),...(!census[slug]?['census']:[]),
      ...(!crime[slug]?.length?['crime']:[]),...(!fy2027MillRates[slug]?['verified-fy2027-base-rate']:[]),
      ...(!links.length?['municipal-resources']:[]),...(!sites[slug]?['confirmed-municipal-homepage']:[]),
      ...(restaurants<5?['restaurants-to-five']:[]),
      ...(!photos.length?['licensed-photography']:[]),
      ...(photos.some(p=>!completeCredit(p))?['bilingual-photo-credit']:[]),
      ...(photos.some(p=>!p.checkedOn)?['structured-photo-review-date']:[]),
      ...(!shorelineGuides[slug]?.checkedOn?['structured-guide-review-date']:[]),
    ],
    certified:false,
  };
  return row;
}).sort((a,b)=>countyOrder.indexOf(a.county)-countyOrder.indexOf(b.county)||priority(a.slug)-priority(b.slug)||a.town.localeCompare(b.town,'en'));

function totals(rows){
  const count=fn=>rows.filter(fn).length;
  const sum=k=>rows.reduce((n,r)=>n+r[k],0);
  return {
    towns:rows.length,bilingualGuides:count(r=>r.bilingualGuide),localPlaces:count(r=>r.pointsOfInterest>0),
    schoolDirectory:count(r=>r.schoolDirectory),census:count(r=>r.census),crime:count(r=>r.crimeReportingAreas>0),
    fy2027BaseRates:count(r=>r.fy2027BaseRate),municipalDirectories:count(r=>r.municipalLinks>0),
    directMunicipalSites:count(r=>r.municipalSite),electricServiceAreaUI:count(r=>r.electricServiceAreaUI),
    restaurantDirectories:count(r=>r.restaurants>0),restaurantDirectoriesWithFive:count(r=>r.restaurants>=5),
    diningEntries:sum('restaurants'),photographyCollections:count(r=>r.photos>0),photos:sum('photos'),
    bilingualPhotoCredits:sum('bilingualPhotoCredits'),datedPhotoChecks:sum('datedPhotoChecks'),
    certified:count(r=>r.certified)
  };
}
const summary=totals(gaps);
const byCounty=countyOrder.map(county=>({county,...totals(gaps.filter(r=>r.county===county))}));
const types=[...new Set(gaps.flatMap(r=>r.missing))].sort();
const report={
  notice:'Record coverage only. An empty missing array does not close shared review requirements. Every town remains uncertified.',
  publicData:{census:'2020 PL 94-171 town population and housing',crime:'2025 DESPP Section 13 reporting areas',
    school:'CSDE October 2026 directory example, not an assignment',tax:'OPM FY2027 municipal base only'},
  sourceChecks:Object.fromEntries(Object.entries(sources).map(([k,v])=>[k,v.checkedAt])),
  sharedResources:['bilingual moving checklist','PURA electric, gas and water contacts','DEEP sewer resources',
    'FCC address lookup','brokerage search link','localized SEO templates and internal navigation'],
  reviewRequiredForEveryTown:['department destinations and enrollment by address','local utility providers and service boundaries',
    'restaurant operation and dates','photo rights, crop and bilingual captions','local prose and source dates',
    'live bilingual SEO and links','manual accessibility and visual review','live deployment provenance'],
  definitions:{municipalDirectories:'Includes state and federal research links. Direct municipal sites are counted separately.',
    directMunicipalSites:'Municipal homepages that responded with an identifiable local government page at review time.',
    electricServiceAreaUI:'Existing United Illuminating territory flag only. Other towns still have state directories.',
    diningEntries:'Distinct names with source and date, including cafes. Operating status can change.',
    datedPhotoChecks:'Complete bilingual photo credits with a structured check date. Historical dates in comments are excluded.'},
  summary,byCounty,missingByType:Object.fromEntries(types.map(t=>[t,gaps.filter(r=>r.missing.includes(t)).length])),
  townsWithDuplicateMunicipalUrls:gaps.filter(r=>r.duplicateMunicipalUrls.length).length,
  townsWithIncompleteMunicipalTranslations:gaps.filter(r=>r.incompleteMunicipalTranslations).length,
  priorityGaps:gaps.filter(r=>r.missing.some(m=>!m.startsWith('structured-'))).slice(0,25),
  gaps
};
const target=new URL('../docs/statewide-coverage.json',import.meta.url);
const encoded=JSON.stringify(report,null,2)+'\n';
if(process.argv.includes('--write'))writeFileSync(target,encoded);
if(process.argv.includes('--check')&&readFileSync(target,'utf8')!==encoded)throw Error('Refresh the inventory with node scripts/town-coverage.mjs --write');
if(process.argv.includes('--json'))process.stdout.write(encoded);
else {
  console.log(report.notice,summary);
  if(!process.argv.includes('--check')&&!process.argv.includes('--write')){
    console.log('county,town,guide,municipal_links,restaurants,photos,fy2027_base_rate');
    for (const r of gaps) console.log([r.county,r.town,+r.bilingualGuide,r.municipalLinks,r.restaurants,r.photos,+r.fy2027BaseRate].join(','));
  }
}
