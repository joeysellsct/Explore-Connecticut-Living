import test from 'node:test';
import assert from 'node:assert/strict';
import {collectDistrictRates} from '../scripts/check-opm-mill-rates.mjs';
const row = {fiscal_year:'2027',grand_list_year:'2025',town_code:'1',service_district_code:'1A',municipality:'Fixture district',mill_rate_real_personal:'0',mill_rate_motor_vehicle:'',flat_rate_fee_other_rate:'Annual fee'};
test('district rates preserve zero, missing and separate fees',()=>{
  assert.deepEqual(collectDistrictRates([row,{...row,service_district_code:'1'}]),[{townCode:1,districtCode:'1A',name:'Fixture district',grandListYear:2025,realPersonalRate:0,motorVehicleRate:null,otherFee:'Annual fee'}]);
});
test('district duplicates fail closed',()=>assert.throws(()=>collectDistrictRates([row,row]),/duplicate/));
test('district invalid rates fail closed',()=>assert.throws(()=>collectDistrictRates([{...row,mill_rate_motor_vehicle:'-1'}]),/Invalid district/));
test('district grand list mismatch fails closed',()=>assert.throws(()=>collectDistrictRates([{...row,grand_list_year:'2024'}]),/grand list/));
