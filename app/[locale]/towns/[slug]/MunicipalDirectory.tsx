'use client';
import {useId,useState} from 'react';

type Entry = {url:string; label:string};

// Keep all local advice and source links in the initial HTML. Agencies often
// share a URL across several topics, so a URL alone cannot identify a card.
function normalized(text:string) {
  return text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
}

export default function MunicipalDirectory({es,entries}:{es:boolean;entries:Entry[]}) {
  const [query,setQuery]=useState('');
  const id=useId();
  const words=normalized(query).split(/\s+/);
  const matches=entries.filter(entry=>{
    const text=normalized(entry.label);
    return words.every(word=>text.includes(word));
  });
  return <>
    {entries.length>6 && <div className="municipal-filter">
      <label htmlFor={id}>{es?'Buscar en los recursos municipales':'Search municipal resources'}</label>
      <input id={id} type="search" value={query} onChange={e=>setQuery(e.currentTarget.value)}
        placeholder={es?'Ej. impuestos, parques o escuelas':'Try taxes, parks or schools'}
        aria-controls={id+'-results'} />
      <span role="status">{es?`${matches.length} de ${entries.length} recursos`:`${matches.length} of ${entries.length} resources`}</span>
      <button type="button" disabled={!query} onClick={()=>{setQuery('');document.getElementById(id)?.focus()}}>
        {es?'Borrar búsqueda':'Clear search'}
      </button>
    </div>}
    <div className="eh-resource-grid" id={id+'-results'}>
      {matches.map(({url,label})=><div className="eh-resource" key={url+'|'+label}>
        <a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>
      </div>)}
    </div>
    {!matches.length && <p>{es?'No hay coincidencias. Prueba con otra palabra o borra la búsqueda.':'No matching resources. Try another word or clear the search.'}</p>}
  </>;
}
