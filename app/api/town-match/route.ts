import {siteUrl} from '../../../lib/seo';
import {NextRequest,NextResponse} from 'next/server';
import {getCloudflareContext} from '@opennextjs/cloudflare';
import {connecticutTowns} from '../../../lib/connecticut-towns';
const townNames = new Set(connecticutTowns.map(t=>t.name));
 const labels:Record<string,Record<string,string>>={
 budget:{under300:'Under $300,000','300-450':'$300,000–$450,000','450-650':'$450,000–$650,000',over650:'$650,000+',unsure:'Not sure yet'},
 setting:{shore:'Coastal / shoreline',suburb:'Suburban',city:'City',country:'Rural / quieter area'},
 commute:{'new-haven':'Near New Haven',train:'Rail / train access',hartford:'Near Hartford',nyc:'Commute toward New York City',flexible:'Flexible / remote work'},
 priority:{water:'Waterfront and beaches',walk:'Restaurants and downtown',quiet:'Space and quiet'},
 home:{single:'Single-family',condo:'Condo / townhome',multi:'Multi-family',unsure:'Open to options'}
 };

const maxBytes = 12_000;
const invalid = () => NextResponse.json({error:'Invalid details'},{status:400});
const oversized = () => NextResponse.json({error:'Request too large'},{status:413});

function validAnswers(answers:unknown) {
 if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return false;
 const groups = answers as Record<string,unknown>;
 return Object.keys(groups).length === Object.keys(labels).length && Object.entries(labels).every(([key,options])=>{
   const choices = groups[key];
   return Array.isArray(choices) && choices.length > 0 && choices.length <= Object.keys(options).length &&
     new Set(choices).size === choices.length && (!choices.includes('unsure') || choices.length === 1) &&
     choices.every(choice=>typeof choice === 'string' && Object.hasOwn(options,choice));
 });
}

export async function POST(req:NextRequest){
 try {
 const origin=req.headers.get('origin');
 // NextURL normalizes 127.0.0.1 to localhost. Keep the actual HTTP host and port.
 const sameOrigin=req.nextUrl.protocol+'//'+(req.headers.get('host')||req.nextUrl.host);
 if(origin && origin!==sameOrigin)return NextResponse.json({error:'Forbidden'},{status:403});
 if(req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json'){
   return NextResponse.json({error:'Expected JSON'},{status:415});
 }
 if(Number(req.headers.get('content-length')||0)>maxBytes)return oversized();
 // Enforce the actual wire limit for chunked bodies, even without Content-Length.
 const reader=req.body?.getReader();
 if(!reader)return invalid();
 const body=new Uint8Array(maxBytes);
 let offset=0;
 for(;;){
   const {value,done}=await reader.read();
   if(done)break;
   if(offset+value.length>maxBytes){
     await reader.cancel().catch(()=>{});
     return oversized();
   }
   body.set(value,offset);
   offset+=value.length;
 }
 let d;
 try{d=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(body.subarray(0,offset)));}
 catch{return invalid();}
 if(!d || !validAnswers(d.answers) || !Array.isArray(d.matches) ||
    d.matches.some((town:unknown)=>typeof town!=='string'||!townNames.has(town)) ||
    new Set(d.matches).size!==4 || !['en','es'].includes(d.locale))return invalid();
 if(typeof d.name!=='string'||/[\u0000-\u001F]/.test(d.name)||d.name.length>120||typeof d.email!=='string'||d.email.length>254||typeof d.phone!=='string'||d.phone.length>30||!/^[+0-9(). -]+$/.test(d.phone)||typeof d.message!=='string'||d.message.length>2000||!Array.isArray(d.matches)||d.matches.length!==4||d.matches.some((x:unknown)=>typeof x!=='string'||x.length>80))return NextResponse.json({error:'Invalid details'},{status:400});
 if(d.website!==''||typeof d.formStartedAt!=='number'||Date.now()-d.formStartedAt<3000||Date.now()-d.formStartedAt>86400000)return NextResponse.json({error:'Invalid submission'},{status:400});
 if(d.consent!==true||typeof d.name!=='string'||d.name.trim().length<2||typeof d.email!=='string'||!/^\S+@\S+\.\S+$/.test(d.email)||typeof d.phone!=='string'||d.phone.replace(/\D/g,'').length<10||!d.answers||!Array.isArray(d.matches))return NextResponse.json({error:'Invalid details'},{status:400});
 // Rate-limit only the lead submission endpoint, using the verified edge client IP.
 // On local Next.js development (without a Worker context), this check is skipped.
 if(process.env.NODE_ENV==='production'){
  let context;
  try{context=getCloudflareContext();}
  catch{return NextResponse.json({error:'Rate limiter unavailable'},{status:503});}
  const env=context.env as unknown as {TOWN_MATCH_RATE_LIMITER?:{limit:(input:{key:string})=>Promise<{success:boolean}>}};
  const limiter=env.TOWN_MATCH_RATE_LIMITER;
  if(!limiter)return NextResponse.json({error:'Rate limiter not configured'},{status:503});
  const ip=req.headers.get('cf-connecting-ip');
  if(!ip)return NextResponse.json({error:'Client address unavailable'},{status:503});
  const {success}=await limiter.limit({key:ip});
  if(!success)return NextResponse.json({error:'Too many requests. Please wait a minute and try again.'},{status:429,headers:{'Retry-After':'60'}});
 }
 const turnstileSecret=process.env.TURNSTILE_SECRET_KEY;
 if(turnstileSecret){
  if(typeof d.turnstileToken!=='string'||!d.turnstileToken||d.turnstileToken.length>2048)return NextResponse.json({error:'Security verification required'},{status:403});
  const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
   method:'POST',signal:AbortSignal.timeout(8000),headers:{'Content-Type':'application/x-www-form-urlencoded'},
   body:new URLSearchParams({secret:turnstileSecret,response:d.turnstileToken})
  });
  if(!verification.ok)return NextResponse.json({error:'Security verification unavailable'},{status:503});
  const result=await verification.json() as {success?:boolean,hostname?:string};
  if(!result.success||result.hostname!==req.nextUrl.hostname)return NextResponse.json({error:'Security verification failed'},{status:403});
 }
 const key=process.env.FOLLOW_UP_BOSS_API_KEY;
 const systemKey=process.env.FOLLOW_UP_BOSS_SYSTEM_KEY;
 if(!key||!systemKey)return NextResponse.json({error:'Integration not configured'},{status:503});
 const parts=d.name.trim().split(/\s+/);
 const fields:[string,string][]=[['budget','Budget'],['setting','Preferred setting'],['commute','Commute'],['priority','Lifestyle priorities'],['home','Home types']];
 const readable=fields.map(([key,title])=>title+': '+(Array.isArray(d.answers[key])?d.answers[key].map((v:string)=>labels[key][v]||v).join(', '):'Not specified')).join('\n');
 const inquiry=['CONNECTICUT TOWN MATCH','',readable,'','RECOMMENDED TOWNS',...(d.matches as string[]).slice(0,4).map((town:string)=>'• '+town),'','VISITOR MESSAGE',String(d.message||'').trim().slice(0,2000)||'No additional message'].join('\n');
 const payload={source:new URL(siteUrl).hostname,system:'ExploreConnecticutLiving',type:'General Inquiry',message:inquiry,person:{firstName:parts.shift(),lastName:parts.join(' '),emails:[{value:d.email}],phones:[{value:d.phone}],tags:['Explore Connecticut Living']}};
 const r=await fetch('https://api.followupboss.com/v1/events',{method:'POST',signal:AbortSignal.timeout(8000),headers:{'Authorization':'Basic '+btoa(key+':'),'Content-Type':'application/json','X-System':'ExploreConnecticutLiving','X-System-Key':systemKey},body:JSON.stringify(payload)});
 if(r.status!==200&&r.status!==201)return NextResponse.json({error:'CRM submission failed'},{status:502});
 return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:'Submission failed'},{status:500});}
}
