'use client';
import {useState} from 'react';
import Link from 'next/link';
import {connecticutTowns} from '../../../lib/connecticut-towns';
import {fy2027MillRates} from '../../../lib/fy2027-mill-rates';
import {uiElectricTowns} from '../../../lib/moving-resources';
const opm='https://data.ct.gov/Local-Government/Mill-Rates-for-FY-2014-2027/emyx-j53e';
export default function CompareTowns({locale}:{locale:string}){
 const es=locale==='es';
 const [towns,setTowns]=useState(['east-haven','milford','west-haven']);
 const baseRate=(slug:string)=>slug==='west-haven'?'':String(fy2027MillRates[slug]??'');
 const [rates,setRates]=useState(()=>towns.map(baseRate));
 function changeTown(index:number,slug:string) {
   setTowns(prev=>prev.map((town,i)=>i===index?slug:town));
   setRates(prev=>prev.map((rate,i)=>i===index?baseRate(slug):rate));
 }
 const [value,setValue]=useState('400000');
 const validValue=value.trim()!==''&&Number.isFinite(Number(value))&&Number(value)>=0;
 const money=(n:number)=>n.toLocaleString(es?'es-US':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
 return <section className="compare-tool">
  <h1>{es?'Compara municipios de Connecticut':'Compare Connecticut towns'}</h1>
  <p>{es?'Compara hasta tres municipios usando las mismas fuentes oficiales. No asignamos puntuaciones a las comunidades ni recomendamos áreas según características protegidas.':'Explore up to three towns side by side using the same official research sources. We do not score communities or recommend areas based on protected characteristics.'}</p>
  <div className="compare-value"><label>{es?'Valor de vivienda para estimar impuestos ($)':'Home value for tax illustration ($)'} <input type="number" min="0" value={value} onChange={e=>setValue(e.target.value)}/></label></div>
  <div className="compare-columns">{towns.map((slug,i)=>{
   const town=connecticutTowns.find(t=>t.slug===slug);
   const rate=Number(rates[i]);
   const validRate=rates[i].trim()!==''&&Number.isFinite(rate)&&rate>0&&!(slug==='west-haven'&&rate===fy2027MillRates[slug]);
   const tax=validValue&&validRate?Number(value)*.7*rate/1000:null;
   return <article className="compare-column" key={i}>
    <label>{es?'Municipio':'Town'} {i+1}<select value={slug} onChange={e=>changeTown(i,e.currentTarget.value)}>{connecticutTowns.map(t=><option key={t.slug} value={t.slug}>{t.name}</option>)}</select></label>
    <h2>{town?.name}</h2>
    <p>{es?'Condado histórico':'Historic county'}: {town?.county}</p>
    <label>{es?'Tasa en mills (editable)':'Property mill rate (editable)'}<input type="number" min="0" step="any" placeholder={es?'Consulta la fuente oficial':'Look up official rate'} value={rates[i]} onChange={e=>{const value=e.currentTarget.value;setRates(prev=>prev.map((v,j)=>i===j?value:v))}}/></label>
    <p>{slug==='west-haven'?(es?'Ingresa la tasa combinada de tu distrito de bomberos. La tasa base no incluye ese cargo.':'Enter your combined fire district rate. The municipal base excludes that charge.'):
      (es?'Tasa base municipal FY2027':'FY2027 municipal base rate')+' · '+fy2027MillRates[slug]+' mills'}</p>
    <p className="compare-tax" aria-live="polite">{tax===null?(es?'Introduce la tasa para estimar':'Enter the rate to estimate'):money(tax)+(es?' / año':' / year')}</p>
    <p>{es?'Servicio eléctrico':'Electric service'}: {uiElectricTowns.has(slug)?'United Illuminating':(es?'Verifica el proveedor de la dirección':'Verify provider by address')}</p>
    <div className="compare-links">
     <a href={opm} target="_blank" rel="noopener noreferrer">{es?'Tasas fiscales FY2027 (OPM)':'FY2027 tax rates (OPM)'} ↗</a>
     <a href="https://edsight.ct.gov/" target="_blank" rel="noopener noreferrer">{es?'Datos escolares (EdSight)':'School data (EdSight)'} ↗</a>
     <a href="https://cde.ucr.cjis.gov/" target="_blank" rel="noopener noreferrer">{es?'Delitos denunciados (FBI)':'Reported crime (FBI)'} ↗</a>
     <a href="https://data.census.gov/" target="_blank" rel="noopener noreferrer">{es?'Población y viviendas (Censo)':'Population and housing (Census)'} ↗</a>
     <a href="https://broadbandmap.fcc.gov/" target="_blank" rel="noopener noreferrer">{es?'Internet por dirección (FCC)':'Internet by address (FCC)'} ↗</a>
     <Link href={`/${locale}/towns/${slug}`}>{es?'Ver guía del municipio':'View town guide'} →</Link>
    </div>
   </article>
  })}</div>
  <p className="compare-caveat">{es?'Estimación ilustrativa: 70% del valor ingresado multiplicado por la tasa y dividido entre 1,000. No se autocompletan tasas no verificadas. Los distritos especiales, exenciones y tasaciones reales pueden cambiar la factura. Confirma los datos con el municipio.':'Illustrative estimate: 70% of entered home value times mill rate divided by 1,000. Unverified rates are never auto-filled. Special districts, exemptions and actual assessments can change tax bills. Confirm with the municipality.'}</p>
 </section>;
}
