const requests = [
  ['Homes for sale','Viviendas en venta'],
  ['Rentals','Alquileres'],
  ['Land','Terrenos'],
  ['Mobile or manufactured homes','Casas móviles o prefabricadas'],
];

export default function PropertyInquiry({town,es}:{town:string;es:boolean}) {
  return <section className="eh-town-links" aria-labelledby="property-inquiry">
    <h2 id="property-inquiry">{es?`Solicita una búsqueda en ${town}`:`Request a property search in ${town}`}</h2>
    <p>{es
      ? 'Cada enlace abre tu correo para pedirle a Joey que confirme la disponibilidad actual. Incluye tu presupuesto y la fecha prevista de mudanza.'
      : 'Each link opens an email to ask Joey about current availability. Include your budget and the date you plan to move.'}</p>
    {requests.map(labels=>{
      const label=labels[es?1:0];
      const subject=label+' · '+town+', CT';
      const body=es
        ? `Hola Joey, me interesa esta búsqueda en ${town} (${label}). ¿Podrías consultar los anuncios disponibles?`
        : `Hi Joey, could you check current listings in ${town} for this search (${label})?`;
      return <a key={label} href={`mailto:JoeySellsCT@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>{label} ↗</a>;
    })}
  </section>;
}
