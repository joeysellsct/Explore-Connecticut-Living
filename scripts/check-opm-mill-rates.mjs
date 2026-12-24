// Statewide FY2027 tax source monitor. Read-only: a mismatch needs review, never silent publication.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { connecticutTowns as towns } from '../lib/connecticut-towns.ts';
import { fy2027MillRates } from '../lib/fy2027-mill-rates.ts';

export const sourceUrl = 'https://data.ct.gov/resource/emyx-j53e.json';
export const fiscalYear = 2027;
const expected = new Map(towns.map(t => [t.name.toLowerCase(), t.slug]));
const limit = 1000;

export function collectBaseRates(rows) {
  if (!Array.isArray(rows) || rows.length >= limit) throw new Error('Invalid or potentially truncated OPM response');
  if (expected.size !== 169) throw new Error('Town catalog must contain 169 unique names');
  const codes = new Set();
  const rates = {};
  for (const row of rows) {
    if (!row || Number(row.fiscal_year) !== fiscalYear) throw new Error('Unexpected fiscal year in OPM response');
    if (row.service_district_code == null || String(row.town_code) !== String(row.service_district_code)) continue;
    const code = Number(row.town_code);
    if (!Number.isInteger(code) || code < 1 || code > 169) continue; // other municipal/district entities
    const slug = expected.get(String(row.municipality).trim().toLowerCase());
    if (!slug || codes.has(code) || Object.hasOwn(rates, slug)) throw new Error('Unknown or duplicate municipal base row: ' + row.municipality);
    const raw = row.mill_rate_real_personal;
    const rate = Number(raw);
    if (raw == null || !['string','number'].includes(typeof raw) || String(raw).trim() === '' || !Number.isFinite(rate) || rate <= 0) {
      throw new Error('Missing or invalid municipal real/personal property rate for ' + slug);
    }
    codes.add(code);
    rates[slug] = rate;
  }
  const missing = towns.map(t => t.slug).filter(slug => !Object.hasOwn(rates, slug));
  if (missing.length || codes.size !== 169) throw new Error('Incomplete base-rate data: ' + missing.join(', '));
  return rates;
}


// District records are review-only and must never be added automatically to a parcel's bill.
export function collectDistrictRates(rows) {
  if (!Array.isArray(rows) || rows.length >= limit) throw new Error('Invalid or potentially truncated OPM response');
  const seen = new Set();
  const districts = [];
  const optionalRate = raw => {
    if (raw == null || String(raw).trim() === '') return null;
    if (!['string','number'].includes(typeof raw) || !Number.isFinite(Number(raw)) || Number(raw) < 0) throw new Error('Invalid district mill rate');
    return Number(raw);
  };
  for (const row of rows) {
    if (!row || Number(row.fiscal_year) !== fiscalYear) throw new Error('Unexpected fiscal year in OPM response');
    const townCode = Number(row.town_code);
    const districtCode = String(row.service_district_code ?? '').trim();
    if (!districtCode || districtCode === String(row.town_code)) continue;
    if (!Number.isInteger(townCode) || townCode < 1 || townCode > 169) continue;
    const name = String(row.municipality ?? '').trim();
    const key = townCode + ':' + districtCode;
    if (!name || seen.has(key)) throw new Error('Missing name or duplicate district: ' + key);
    if (Number(row.grand_list_year) !== fiscalYear - 2) throw new Error('Unexpected district grand list year: ' + key);
    seen.add(key);
    districts.push({townCode,districtCode,name,grandListYear:fiscalYear-2,realPersonalRate:optionalRate(row.mill_rate_real_personal),motorVehicleRate:optionalRate(row.mill_rate_motor_vehicle),otherFee: String(row.flat_rate_fee_other_rate ?? '').trim() || null});
  }
  return districts.sort((a,b) => a.townCode-b.townCode || a.districtCode.localeCompare(b.districtCode));
}

// Keep vehicle rates separate; null means the source did not report a rate.
export function collectMunicipalVehicleRates(rows) {
  const base = collectBaseRates(rows);
  const rates = {};
  for (const row of rows) {
    if (row.service_district_code == null || String(row.town_code) !== String(row.service_district_code)) continue;
    const code = Number(row.town_code);
    if (!Number.isInteger(code) || code < 1 || code > 169) continue;
    const slug = expected.get(String(row.municipality).trim().toLowerCase());
    if (!Object.hasOwn(base, slug)) throw new Error('Unknown vehicle municipality');
    const raw = row.mill_rate_motor_vehicle;
    const missing = raw == null || (typeof raw === 'string' && raw.trim() === '');
    if (!missing && (!['string','number'].includes(typeof raw) || !Number.isFinite(Number(raw)) || Number(raw) < 0)) throw new Error('Invalid municipal vehicle rate: ' + slug);
    rates[slug] = missing ? null : Number(raw);
  }
  return rates;
}

// CGS 12-71e: FY2027 (2025 grand list) cap is 32.46 mills.
 // Compare each district independently; overlapping applicability is not inferred.
export function reviewVehicleCaps(rows) {
  const municipal = collectMunicipalVehicleRates(rows);
  const districts = collectDistrictRates(rows);
  const byCode = new Map(rows.filter(row => String(row.town_code) === String(row.service_district_code)).map(row => [Number(row.town_code), expected.get(String(row.municipality).trim().toLowerCase())]));
  const cap = 32.46;
  const exceeds = rate => rate - cap > 1e-9;
  const findings = [];
  for (const [slug, rate] of Object.entries(municipal)) {
    if (rate === null || exceeds(rate)) findings.push({slug, rate, reason:rate === null ? 'missing-municipal-rate' : 'municipal-cap-exceeded'});
  }
  for (const district of districts) {
    const slug = byCode.get(district.townCode);
    const base = municipal[slug];
    const rate = district.motorVehicleRate;
    const combined = base == null || rate == null ? null : base + rate;
    if (combined === null || exceeds(combined)) findings.push({slug,districtCode:district.districtCode,combined,reason:combined === null ? 'missing-combined-rate' : 'combined-cap-exceeded'});
  }
  return findings;
}

export function compareRates(observed, existing = fy2027MillRates) {
  return [...new Set([...Object.keys(existing), ...Object.keys(observed)])].sort()
    .filter(slug => existing[slug] !== observed[slug])
    .map(slug => ({slug, previous: existing[slug] ?? null, observed: observed[slug] ?? null}));
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.length && (argv.length !== 2 || argv[0] !== '--input')) throw new Error('Usage: node scripts/check-opm-mill-rates.mjs [--input response.json]');
  let rows;
  if (argv.length) {
    rows = JSON.parse(await readFile(argv[1], 'utf8'));
  } else {
    const u = new URL(sourceUrl);
    u.searchParams.set('$select', 'fiscal_year,grand_list_year,town_code,service_district_code,municipality,mill_rate_real_personal,mill_rate_motor_vehicle,flat_rate_fee_other_rate');
    u.searchParams.set('$where', 'fiscal_year=' + fiscalYear);
    u.searchParams.set('$limit', String(limit));
    u.searchParams.set('$order', 'town_code,municipality');
    const response = await fetch(u, {signal: AbortSignal.timeout(30000), redirect: 'error', headers: {accept:'application/json'}});
    if (!response.ok) throw new Error('OPM API HTTP ' + response.status);
    rows = await response.json();
  }
  const observed = collectBaseRates(rows);
  const changes = compareRates(observed);
  console.log(JSON.stringify({source:sourceUrl,fiscalYear,checkedAt:new Date().toISOString(),input:argv.length?'local fixture':'live official API',municipalities:Object.keys(observed).length,changes,municipalVehicleRates:collectMunicipalVehicleRates(rows),districts:collectDistrictRates(rows),vehicleCapFindings:reviewVehicleCaps(rows)}, null, 2));
  if (changes.length) {
    console.error('OPM revisions need review; published rates were not changed. Reconcile against the official source before committing.');
    process.exitCode = 2;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
