// Local production build only. Third-party traffic is blocked. Image delivery and
// live partner/registration destinations require separate network checks.
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { connecticutTowns } from '../lib/connecticut-towns.ts';
import { townPhotography } from '../lib/town-photography.ts';

const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3100';
if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)) throw Error('Use a local test build');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const context=await browser.newContext({baseURL:origin,reducedMotion:'reduce'});
await context.route('**/*', r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
context.setDefaultTimeout(5000);
const widths=[390,768,1440];
const report={checkedAt:new Date().toISOString(),origin,widths,layouts:[],axe:[],interactions:[],failures:[]};
const record=(path,problem)=>report.failures.push({path,problem});
const samples=['milford','west-haven','east-haven','sherman','franklin'];
const routes=['','/towns','/town-match','/compare','/about','/terms','/privacy','/moving-resources',
  ...connecticutTowns.filter(t=>!process.argv.includes('--sample')||samples.includes(t.slug)).map(t=>'/towns/'+t.slug)];
const jobs=['en','es'].flatMap(locale=>routes.map(suffix=>'/'+locale+suffix));
async function load(page,path){
  const response=await page.goto(path,{waitUntil:'domcontentloaded',timeout:18000});
  assert.equal(response.status(),200);
  await page.locator('main h1').first().waitFor();
  await page.evaluate(()=>document.fonts.ready.then(()=>true));
}
async function layouts(){
  const page=await context.newPage();
  page.on('pageerror',e=>record(page.url(),e.message.slice(0,200)));
  while(jobs.length){
    const path=jobs.shift(), slug=path.split('/')[3];
    try {
      await load(page,path);
      for(const width of widths){
        await page.setViewportSize({width,height:width===390?844:960});
        const info=await page.evaluate(()=>{
          const figures=[...document.querySelectorAll('figure')];
          return {
            scroll:document.documentElement.scrollWidth,
            photos:figures.length,
            invalid:figures.filter(f=>!f.querySelector('img')?.alt.trim() ||
              !f.querySelector('figcaption small')?.textContent.trim() ||
              !f.querySelector('a[href*="commons.wikimedia.org/wiki/File:"]') ||
              f.querySelectorAll('figcaption a').length<2).length,
            language:document.documentElement.lang,
            headings:document.querySelectorAll('h1').length,
            switcher:document.querySelector('a.header-language')?.getAttribute('href')
          };
        });
        report.layouts.push({path,width,...info});
        if(info.scroll>width+1) record(path,'overflow at '+width+' to '+info.scroll);
        if(info.language!==path.split('/')[1]||info.headings!==1||info.switcher!==path.replace(/^\/(en|es)/,info.language==='es'?'/en':'/es')) record(path,'language, switch or H1');
        if(slug && (info.invalid||info.photos!==(townPhotography[slug]?.length||0))) record(path,'photo markup');
        if(width===1440 && (!slug || ['milford','west-haven','east-haven'].includes(slug))){
          const {violations,incomplete}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
          report.axe.push({path,incomplete:incomplete.map(v=>v.id),violations:violations.map(v=>({
            id:v.id,nodes:v.nodes.map(n=>({target:n.target,reason:n.failureSummary}))
          }))});
          for(const v of violations) record(path,'axe '+v.id+' ('+v.nodes.length+')');
        }
      }
    } catch(e){ record(path,e.message.slice(0,240)); }
  }
  await page.close();
}
async function interactions(locale){
  const page=await context.newPage();
  const root='/'+locale;
  await page.setViewportSize({width:390,height:844});
  const test=async(name,fn)=>{
    try {await fn();report.interactions.push({locale,name});}
    catch(e){record(root+'/'+name,e.message.slice(0,260));}
  };
  await test('directory',async()=>{
    await load(page,root+'/towns');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.tagName),'A');
    const search=page.getByRole('searchbox');
    await search.fill('  miLfOrd ');
    await page.waitForFunction(()=>document.querySelectorAll('.town-card').length===2);
    await page.locator('.towns-filter-pills button').filter({hasText:'New Haven'}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.town-card').length===1);
    await page.locator('.town-card').press('Enter');
    await page.waitForURL(root+'/towns/milford');
    await page.locator('.header-language').click();
    await page.waitForURL((locale==='en'?'/es':'/en')+'/towns/milford');
    assert.equal(await page.locator('html').getAttribute('lang'),locale==='en'?'es':'en');
  });
  await test('municipal-filter',async()=>{
    await load(page,root+'/towns/milford');
    const input=page.locator('.municipal-filter input');
    const cards=page.locator('.municipal-filter + .eh-resource-grid a');
    const full=await cards.count();
    assert.ok(full>100);
    await input.fill('GIS');
    await page.waitForFunction(n=>{
      const count=document.querySelectorAll('.municipal-filter + .eh-resource-grid a').length;
      return count>0&&count<n;
    },full);
    assert.ok((await cards.allTextContents()).every(s=>/gis/i.test(s)));
    await input.fill('no-such-resource-000');
    await cards.first().waitFor({state:'detached'});
    await page.locator('.municipal-filter button').press('Enter');
    await cards.first().waitFor();
    assert.equal(await cards.count(),full);
    assert.ok(await input.evaluate(el=>document.activeElement===el));
  });
  await test('tax',async()=>{
    await load(page,root+'/towns/west-haven');
    assert.equal(await page.locator('.tax-estimate strong').count(),0);
    await page.locator('.moving-resources select').first().selectOption({index:1});
    await page.locator('.tax-estimate strong').waitFor();
    const input=page.locator('.moving-resources input[type="number"]');
    await input.nth(1).fill('100000');
    await page.waitForFunction(()=>document.querySelector('.tax-estimate strong')?.textContent.includes('3,648'));
    await input.nth(2).fill('25.58');
    await page.locator('.tax-estimate strong').waitFor({state:'hidden'});
  });
  await test('compare',async()=>{
    await load(page,root+'/compare');
    assert.equal(await page.locator('select').count(),3);
    await page.locator('select').first().selectOption('hartford');
    await page.locator('.compare-column').first().locator('a[href$="/towns/hartford"]').waitFor();
  });
  await test('match',async()=>{
    await load(page,root+'/town-match');
    for(let i=0;i<5;i++){
      await page.locator('.match-option').first().press('Space');
      await page.locator('.match-controls .match-next').click();
    }
    await page.locator('.match-results-grid article').last().waitFor();
    assert.equal(await page.locator('.match-results-grid article').count(),4);
    assert.equal(await page.locator('.match-lead form').evaluate(form=>form.checkValidity()),false);
    await page.locator('.match-restart').click();
    await page.locator('.match-options').waitFor();
  });
  await page.close();
}
try {
  await Promise.all([layouts(),layouts()]);
  for(const locale of ['en','es'])await interactions(locale);
} finally {
  await browser.close();
  mkdirSync('artifacts',{recursive:true});
  writeFileSync('artifacts/browser-qa.json',JSON.stringify(report,null,2)+'\n');
}
console.log({layouts:report.layouts.length,axePages:report.axe.length,interactions:report.interactions.length,failures:report.failures.length},report.failures.slice(0,12));
if(report.failures.length) process.exitCode=1;
