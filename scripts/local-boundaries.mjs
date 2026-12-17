// Never send a lead, contact an identity provider or write a record.
import assert from 'node:assert/strict';
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3100';
if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)) throw Error('Local builds only');
const probe=(path,options)=>fetch(origin+path,{redirect:'manual',...options});
const get=async(path,status,location)=>{
  const r=await probe(path);
  assert.equal(r.status,status,path);
  if(location)assert.equal(new URL(r.headers.get('location'),origin).pathname,location,path);
  return r;
};
await get('/',307,'/en');
for(const path of ['/fr','/en/towns/nonexistent','/es/towns/nonexistent'])await get(path,404);
const admin=await get('/admin',307,'/admin/login');
assert.match(admin.headers.get('x-robots-tag')||'',/noindex/);
const login=await get('/admin/login',200);
assert.match(await login.text(),/Administrator sign in/);
await get('/auth/callback?next=https%3A%2F%2Fexample.org',307,'/admin/login');
assert.equal((await (await get('/api/health',200)).json()).status,'ok');
const page=await get('/es/towns/milford',200);
for(const [name,value] of [['x-content-type-options','nosniff'],['x-frame-options','SAMEORIGIN'],['referrer-policy','strict-origin-when-cross-origin']])assert.equal(page.headers.get(name),value);
assert.equal(page.headers.get('x-powered-by'),null);
const sample={
  name:'QA',email:'qa@example.invalid',phone:'000-000-0000',consent:false,message:'',
  locale:'en',matches:['Milford','West Haven','New Haven','East Haven'],website:'',formStartedAt:Date.now()-9000,
  answers:{budget:['unsure'],setting:['city'],commute:['flexible'],priority:['walk'],home:['unsure']}
};
async function post(body,status,headers={}){
  const r=await probe('/api/town-match',{method:'POST',body,headers:{'Content-Type':'application/json',origin,...headers}});
  assert.equal(r.status,status,JSON.stringify(await r.json()));
}
await post('{',400);
await post('null',400);
await post('{}',415,{'Content-Type':'text/plain'});
await post('{}',403,{origin:'null'});
await post('{}',403,{origin:'https://example.org'});
await post(JSON.stringify(sample),400);
await post(JSON.stringify({...sample,answers:{...sample.answers,home:['constructor']}}),400);
await post(JSON.stringify({...sample,matches:['Milford','Milford','West Haven','Fake']}),400);
await post(JSON.stringify({...sample,message:'é'.repeat(6200)}),413);
async function* oversized(){yield ' '.repeat(6001);yield ' '.repeat(6001);}
const chunked=await probe('/api/town-match',{method:'POST',duplex:'half',body:oversized(),headers:{origin,'content-type':'application/json'}});
assert.equal(chunked.status,413);
console.log('PASS root, three unknown routes, admin gate, login, OAuth redirect, health, headers and 10 rejected lead submissions');
