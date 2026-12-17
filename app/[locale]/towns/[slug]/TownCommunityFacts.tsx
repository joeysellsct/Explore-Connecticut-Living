import { townEstablished } from '../../../../lib/town-established';
import sources from '../../../../lib/community-sources.json';
import census from '../../../../lib/community/census.json';
import schools from '../../../../lib/community/school.json';
import crime from '../../../../lib/community/crime.json';
import sites from '../../../../lib/community/municipal-sites.json';

type Props = { town: string; slug: string; locale: string };
const reporting: Record<string, [string,string]> = {
  police: ['Municipal police', 'Policía municipal'],
  trooper: ['Resident trooper', 'Agente estatal residente'],
  state: ['State Police jurisdiction', 'Jurisdicción de la Policía Estatal'],
};

export default function TownCommunityFacts({town,slug,locale}:Props) {
  const es = locale === 'es';
  const number = new Intl.NumberFormat(es ? 'es-US' : 'en-US');
  const key = slug as keyof typeof census;
  const counts = census[key];
  const school = schools[key];
  const rows = crime[key];
  const municipalUrl = (sites as Record<string,string>)[slug];
  const checked = (source:keyof typeof sources) => {
    const date = sources[source].checkedAt.slice(0,10);
    return <small>{es?'Fuente consultada el':'Source checked on'} <time dateTime={date}>{date}</time></small>;
  };

  return <section className="community-facts" aria-labelledby="community-title">
    <span className="towns-kicker">{es?'DATOS OFICIALES DE LA COMUNIDAD':'OFFICIAL COMMUNITY RESEARCH'}</span>
    <h2 id="community-title">{es?`Datos y estadísticas de ${town}`:`${town} community facts & statistics`}</h2>
    <p className="community-facts-lead">{es
      ? 'Cada fuente cubre un período y un área distintos. Para planificar una mudanza, confirma los servicios y la inscripción escolar con la dirección exacta.'
      : 'Each source covers a different time period and area. Before a move, use the street address to confirm services and school enrollment.'}</p>
    <div className="community-facts-grid">
      <article className="community-fact-card">
        <h3>{es?'Población y vivienda en 2020':'Population and housing in 2020'}</h3>
        <p>{es
          ? `El Censo del 1 de abril de 2020 contó ${number.format(counts.population)} habitantes y ${number.format(counts.housing)} unidades de vivienda en el municipio de ${town}. El total de viviendas incluye las desocupadas.`
          : `The April 1, 2020 Census counted ${number.format(counts.population)} residents and ${number.format(counts.housing)} housing units in the town of ${town}. The housing count includes vacant units.`}</p>
        <p>{es?'Municipio completo, código geográfico del Censo':'Whole town, Census geographic ID'} {counts.fips}</p>
        <a href={`https://data.census.gov/table/DECENNIALPL2020.P1?g=060XX00US${counts.fips}`}>{es?'Ver la población en el Censo':'View Census population data'} ↗</a>
        <a href={sources.census.url}>{es?'Archivo de Connecticut del Censo de 2020 (ZIP)':'2020 Census Connecticut file (ZIP)'} ↗</a>
        <a href="https://data.census.gov/">{es?'Estimaciones de la Encuesta sobre la Comunidad Estadounidense':'American Community Survey estimates'} ↗</a>
        {checked('census')}
      </article>
      <article className="community-fact-card">
        <h3>{es?'Escuelas públicas y distrito':'Public schools and district'}</h3>
        <p><strong>{school.district}</strong><br/>{es?'Un ejemplo del directorio estatal de octubre de 2026 es':'One school in the October 2026 state directory is'} {school.name} ({es?'código':'code'} {school.code}).</p>
        <p>{es?'Otros distritos pueden atender distintos grados. Consulta con el distrito la escuela asignada, el transporte y los documentos de inscripción.':'Other districts may serve different grades. Check placement, transportation and registration documents with the district.'}</p>
        <a href="https://data.ct.gov/Education/Education-Directory/9k2y-kqxn">{es?'Directorio de Educación de Connecticut':'Connecticut Education Directory'} ↗</a>
        <a href="https://public-edsight.ct.gov/Overview/Find-Schools">{es?'Buscar escuelas en EdSight':'Find schools on EdSight'} ↗</a>
        {checked('school')}
      </article>
      <article className="community-fact-card">
        <h3>{es?'Delitos registrados en 2025':'Reported offenses in 2025'}</h3>
        <ul>{rows.map(row=><li key={row.ori}>
          <strong>{row.area} · {number.format(row.total)}</strong>
          {' '}{es?'delitos':'offenses'}<br/>{reporting[row.reporting][es?1:0]} · {row.ori}
          {' '}<a href={`${sources.crime.url}#page=${row.page+11}`}>{es?'Informe estatal':'State report'}, p. {row.page} (PDF)</a>
        </li>)}</ul>
        <p>{es
          ? 'El informe de Connecticut cuenta delitos registrados en NIBRS. Un incidente puede incluir varios delitos. La cobertura policial y las denuncias varían. Estas cifras no predicen la seguridad individual.'
          : 'Connecticut counts offenses reported through NIBRS. One incident can involve several offenses. Agency coverage and reporting vary. These counts cannot predict individual safety.'}</p>
        {rows.some(r=>r.reporting==='police') && <p>{es
          ? 'Las cifras de la policía municipal excluyen los datos de la Policía Estatal y de las agencias universitarias y tribales.'
          : 'Municipal police counts exclude State Police, university and tribal agency reports.'}</p>}
        <a href="https://ct.beyond2020.com/">{es?'Repositorio de datos de Connecticut':'Connecticut Crime Data Repository'} ↗</a>
        <a href="https://cde.ucr.cjis.gov/">{es?'Datos nacionales del FBI':'FBI Crime Data Explorer'} ↗</a>
        {checked('crime')}
      </article>
      <article className="community-fact-card">
        <h3>{es?`Trámites en ${town}`:`Local offices in ${town}`}</h3>
        <p>{es?`Año de establecimiento de ${town}: ${townEstablished[town]}.`:`${town} was established in ${townEstablished[town]}.`} <a href="https://portal.ct.gov/csl/research/ct-towns-counties">{es?'Biblioteca Estatal de Connecticut':'Connecticut State Library'} ↗</a></p>
        <p>{es
          ? 'Pide al asesor municipal la tasación imponible de la propiedad y al recaudador la factura más reciente. El secretario municipal puede indicarte cómo consultar las escrituras.'
          : 'Ask the assessor for the taxable assessment and the tax collector for the latest bill. The town clerk can explain how to look up a deed.'}</p>
        {municipalUrl && <a href={municipalUrl}>{es?`Sitio oficial de ${town}`:`${town} municipal website`} ↗</a>}
        <a href={sources.municipality.url}>{es?'Directorio estatal de municipios':'Connecticut town directory'} ↗</a>
        {checked('municipality')}
      </article>
    </div>
    <p className="community-facts-note">{es
      ? 'Estas cifras históricas no se usan para clasificar municipios ni recomendar dónde vivir.'
      : 'These historical figures are excluded from town rankings and recommendations.'}</p>
  </section>;
}
