import test from 'node:test';
import assert from 'node:assert/strict';
import { connecticutTowns as towns } from '../lib/connecticut-towns.ts';
import { fy2027MillRates } from '../lib/fy2027-mill-rates.ts';
import { collectBaseRates, compareRates, collectMunicipalVehicleRates, reviewVehicleCaps } from '../scripts/check-opm-mill-rates.mjs';

const fixture = () => towns.map((town, i) => ({
  fiscal_year:'2027', town_code:String(i+1), service_district_code:String(i+1),
  municipality:town.name, mill_rate_real_personal:String(fy2027MillRates[town.slug])
}));
test('all 169 canonical town slugs have finite positive FY2027 base rates', () => {
  assert.equal(towns.length, 169);
  assert.deepEqual(Object.keys(fy2027MillRates).sort(), towns.map(t=>t.slug).sort());
  assert.ok(Object.values(fy2027MillRates).every(rate=>Number.isFinite(rate)&&rate>0));
  assert.equal(fy2027MillRates.milford, 28.67);
  assert.equal(fy2027MillRates['west-haven'], 25.58);
});
test('base row selection ignores special districts and motor vehicle rates', () => {
  const rows = fixture();
  rows[0].mill_rate_motor_vehicle = '1';
  rows.push({fiscal_year:'2027',town_code:'1',service_district_code:'301',municipality:'Special district',mill_rate_real_personal:'1'});
  assert.deepEqual(collectBaseRates(rows), fy2027MillRates);
});
test('missing, blank, duplicate and wrong-year data fail closed', () => {
  assert.throws(()=>collectBaseRates(fixture().slice(1)), /Incomplete/);
  for (const invalid of ['', null, 'abc', '0', '-2']) {
    const rows=fixture(); rows[0].mill_rate_real_personal=invalid;
    assert.throws(()=>collectBaseRates(rows), /invalid/);
  }
  const duplicate=fixture(); duplicate.push({...duplicate[0]});
  assert.throws(()=>collectBaseRates(duplicate), /duplicate/);
  const wrongYear=fixture(); wrongYear[0].fiscal_year='2026';
  assert.throws(()=>collectBaseRates(wrongYear), /fiscal year/);
  const wrongName=fixture(); wrongName[0].municipality='Not a municipality';
  assert.throws(()=>collectBaseRates(wrongName), /Unknown/);
});
test('monitor reports modifications rather than replacing existing data', () => {
  assert.deepEqual(compareRates(collectBaseRates(fixture())), []);
  const edited={...fy2027MillRates,milford:29};
  assert.deepEqual(compareRates(edited), [{slug:'milford',previous:28.67,observed:29}]);
});

test('municipal vehicle rates preserve zero, missing and independent rates', () => {
  const rows = fixture();
  rows[0].mill_rate_motor_vehicle = '0';
  rows[1].mill_rate_motor_vehicle = '12.5';
  rows[2].mill_rate_motor_vehicle = ' ';
  rows.push({fiscal_year:'2027',town_code:'1',service_district_code:'301',municipality:'District',mill_rate_motor_vehicle:'99'});
  const rates = collectMunicipalVehicleRates(rows);
  assert.equal(Object.keys(rates).length,169);
  assert.equal(rates[towns[0].slug],0);
  assert.equal(rates[towns[1].slug],12.5);
  assert.equal(rates[towns[2].slug],null);
  assert.equal(rates[towns[3].slug],null);
});
test('municipal vehicle collector rejects malformed rates and incomplete coverage', () => {
  for (const invalid of ['abc','-1',Infinity,true,[]]) {
    const rows=fixture(); rows[0].mill_rate_motor_vehicle=invalid;
    assert.throws(()=>collectMunicipalVehicleRates(rows), /Invalid municipal vehicle rate/);
  }
  assert.throws(()=>collectMunicipalVehicleRates(fixture().slice(1)), /Incomplete/);
});

test('vehicle cap review accepts exact cap and zero, flags excess and missing independently', () => {
  const rows = fixture().map(row => ({...row, mill_rate_motor_vehicle:'20'}));
  rows[0].mill_rate_motor_vehicle='32.46';
  rows[1].mill_rate_motor_vehicle='32.461';
  rows[2].mill_rate_motor_vehicle='0';
  rows[3].mill_rate_motor_vehicle=null;
  const district = (town, code, rate) => ({fiscal_year:'2027',grand_list_year:'2025',town_code:String(town),service_district_code:String(code),municipality:'Test district '+code,mill_rate_motor_vehicle:rate});
  rows.push(district(5,301,'12.46'),district(5,302,'12.47'),district(5,303,'0'),district(5,304,null),district(4,305,'1'),district(1,306,'0'));
  assert.deepEqual(reviewVehicleCaps(rows), [
    {slug:towns[1].slug,rate:32.461,reason:'municipal-cap-exceeded'},
    {slug:towns[3].slug,rate:null,reason:'missing-municipal-rate'},
    {slug:towns[3].slug,districtCode:'305',combined:null,reason:'missing-combined-rate'},
    {slug:towns[4].slug,districtCode:'302',combined:32.47,reason:'combined-cap-exceeded'},
    {slug:towns[4].slug,districtCode:'304',combined:null,reason:'missing-combined-rate'}
  ]);
});
test('vehicle cap review does not sum unrelated districts', () => {
  const rows=fixture().map(row=>({...row,mill_rate_motor_vehicle:'20'}));
  for (const code of ['301','302']) rows.push({fiscal_year:'2027',grand_list_year:'2025',town_code:'1',service_district_code:code,municipality:'District '+code,mill_rate_motor_vehicle:'10'});
  assert.deepEqual(reviewVehicleCaps(rows),[]);
});
