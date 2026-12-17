// Read-only HTTP audit. Use --staging to inspect the currently deployed build.
// Compare live production separately. A parked domain must fail even on HTTP 200.
import {mkdirSync,writeFileSync} from 'node:fs';
import {connecticutTowns} from '../lib/connecticut-towns.ts';
import {fy2027MillRates} from '../lib/fy2027-mill-rates.ts';
import schools from '../lib/community/school.json' with {type:'json'};
import census from '../lib/community/census.json' with {type:'json'};
import crime from '../lib/community/crime.json' with {type:'json'};

const stage = 'https://explore-connecticut-living-staging.joeysellsct.workers.dev';
const mode = process.argv.includes('--production') ? 'production' : process.argv.includes('--staging') ? 'staging' : 'local';
const production = mode === 'production';
const origin = production ? 'https://exploreconnecticutliving.com' : mode==='staging' ? stage : process.env.TEST_ORIGIN || 'http://localhost:3100';
const canonical = mode==='local' ? process.env.NEXT_PUBLIC_SITE_URL || stage : origin;
const report = {mode,origin,checkedAt:new Date().toISOString(),failures:[],pages:[],deployment:null};
const fail=(path,reason)=>report.failures.push({path,reason});
async function get(path){
  const response=await fetch(origin+path,{redirect:'error',signal:AbortSignal.timeout(30000)});
  const html=await response.text();
  if (!response.ok) {
    const cloudflare=html.trim().match(/^error code: (1[01]\d\d)$/);
    throw Error('HTTP '+response.status+(cloudflare?' Cloudflare '+cloudflare[1]:''));
  }
  if (!html.trim()) throw Error('Empty response');
  return {html,headers:response.headers};
}
function tags(body,name){
  return [...body.matchAll(new RegExp('<'+name+'\\b[^>]*>','gi'))].map(match=>
    Object.fromEntries([...match[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(([,key,value])=>[key.toLowerCase(),value])));
}
const count = (s,re)=>[...s.matchAll(re)].length;
const expected = new Set();
const links = new Set();
const shared = ['','/towns','/about','/moving-resources','/terms','/privacy','/town-match','/compare'];
for(const locale of ['en','es']){
  for(const suffix of shared) expected.add('/'+locale+suffix);
  for(const {slug} of connecticutTowns) expected.add('/'+locale+'/towns/'+slug);
}
const descriptions=new Map();
const titles=new Set();
async function check(path){
  const start=performance.now();
  const {html,headers}=await get(path);
  const es=path.startsWith('/es/');
  const locale=path.split('/')[1];
  const slug=path.split('/')[3];
  const require=(passed,why)=>{if(!passed)fail(path,why)};
  const a=tags(html,'a'),l=tags(html,'link'),m=tags(html,'meta');
  require(tags(html,'html')[0]?.lang===locale,'document language');
  require(count(html,/<h1\b/g)===1,'expected one H1');
  if(production){
    require(!headers.get('x-robots-tag')?.includes('noindex')&&!m.some(x=>x.name==='robots'&&x.content?.includes('noindex')),'production not indexable');
  } else {
    require(headers.get('x-robots-tag')?.includes('noindex'),'noindex header');
    require(m.some(x=>x.name==='robots'&&x.content.includes('noindex')),'noindex metadata');
  }
  require(l.some(x=>x.rel==='canonical'&&x.href===canonical+path),'canonical');
  for(const lang of ['en-US','es-US','x-default']){
    const target=canonical+path.replace(/^\/(en|es)/,lang==='es-US'?'/es':'/en');
    require(l.some(x=>x.rel==='alternate'&&x.hreflang===lang&&x.href===target),'alternate '+lang);
  }
  require(a.some(x=>x.href===path.replace(/^\/(en|es)/,locale==='en'?'/es':'/en')),'language switch');
  for (const {href} of a) if(href?.startsWith('/'))links.add(href.split(/[?#]/)[0]);
  const images=tags(html,'img');
  require(images.every(img=>img.src && Object.hasOwn(img,'alt')),'image alt attribute');
  require(html.includes('RES.0820513')&&html.includes(locale==='es'?'Igualdad de oportunidades de vivienda':'Equal Housing Opportunity'),'housing and license');
  if(slug){
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description=m.find(x=>x.name==='description')?.content;
    require(title?.includes(es?'Vivir en':'Living in')&&!titles.has(title),'unique localized title');
    titles.add(title);
    require(description&&(!descriptions.has(description)),'missing or duplicate description '+(descriptions.get(description)||''));
    descriptions.set(description,path);
    const schema=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(x=>JSON.parse(x[1]));
    require(schema.some(x=>x['@type']==='BreadcrumbList'&&x.itemListElement.at(-1).item===canonical+path),'breadcrumbs');
    require(schema.some(x=>x['@graph']?.some(y=>y['@type']==='WebPage'&&y.url===canonical+path&&y.inLanguage===locale+'-US')),'WebPage schema');
    require(a.filter(x=>x.rel?.includes('sponsored')&&/https:\/\/(www\.amazon\.com\/shop|frontier\.com\/ftr-buy)/.test(x.href)).length>=2,'sponsored links');
    require(html.includes(es?'Divulgación':'Disclosure'),'affiliate disclosure');
    if(mode==='local'){
      require(a.some(x=>x.href==='https://joeymcvety.mgarealty.com/'),'brokerage search');
      require(a.filter(x=>x.href?.startsWith('mailto:')&&x.href.includes('body=')).length>=4,'search inquiries');
      // Ignore serialized React flight data. Verify text in the rendered document.
      const text=html.replace(/<script\b[^>]*>.*?<\/script>/gs,'').replace(/<[^>]+>/g,'');
      const formatted=n=>new Intl.NumberFormat(locale+'-US').format(n);
      require(text.includes(schools[slug].code)&&text.includes(census[slug].fips),'school or Census ID');
      require(text.includes(formatted(census[slug].population))&&text.includes(formatted(census[slug].housing)),'Census figures');
      require(crime[slug].every(row=>text.includes(row.ori)&&text.includes(formatted(row.total))),'crime figures');
      require(text.includes(fy2027MillRates[slug]+' mills'),'tax data');
    }
  }
  report.pages.push({path,ms:Math.round(performance.now()-start),bytes:Buffer.byteLength(html),images:images.length});
}
try {
  const {html}=await get('/api/deployment');
  const {workerVersionId,workerVersionCreatedAt,buildCommit}=JSON.parse(html);
  report.deployment={workerVersionId,workerVersionCreatedAt,buildCommit:buildCommit||null};
  if(!workerVersionId)fail('/api/deployment','missing Worker ID');
  if(process.env.EXPECTED_BUILD_COMMIT && buildCommit!==process.env.EXPECTED_BUILD_COMMIT)fail('/api/deployment','build commit mismatch');
} catch(error) {
  report.deployment={reason:error.message};
  if(mode!=='local'||process.env.REQUIRE_WORKER==='1')fail('/api/deployment',error.message);
}
let validSitemap=false;
for(const path of ['/robots.txt','/sitemap.xml']){
  try{
    const {html}=await get(path);
    if(path==='/robots.txt'&&!production&&!/^Disallow:\s*\/\s*$/mi.test(html))fail(path,'missing crawl block');
    if(path==='/sitemap.xml'){
      const urls=Array.from(html.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]);
      validSitemap=urls.length===expected.size&&[...expected].every(path=>urls.includes(canonical+path));
      if(!validSitemap)fail(path,'expected 354 bilingual URLs, found '+urls.length);
    }
  } catch(error){fail(path,error.message)}
}
const paths=production&&!validSitemap?['/en/towns/milford','/es/towns/west-haven']:[...expected];
const queue=[...paths];
await Promise.all(Array.from({length:mode==='local'?6:1},async()=>{
  while(queue.length){
    const path=queue.shift();
    try{await check(path)}catch(e){fail(path,e.message)}
    if(mode!=='local')await new Promise(r=>setTimeout(r,1250));
  }
}));
for (const path of links) if(path!=='/'&&!expected.has(path))fail(path,'internal link outside sitemap');
report.pages.sort((a,b)=>a.path.localeCompare(b.path));
report.summary={checked:paths.length,nonemptyResponses:report.pages.length,townPages:report.pages.filter(x=>x.path.includes('/towns/')).length,
  internalTargets:links.size,failures:report.failures.length,
  p95Ms:report.pages.map(p=>p.ms).sort((a,b)=>a-b)[Math.floor(report.pages.length*.95)],
  maxHtmlBytes:Math.max(0,...report.pages.map(p=>p.bytes))};
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/routes-'+mode+'.json',JSON.stringify(report,null,2)+'\n');
console.log(report.summary,report.deployment,report.failures.slice(0,8));
if(report.failures.length)process.exitCode=1;
