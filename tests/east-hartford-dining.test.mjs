import test from 'node:test';
import assert from 'node:assert/strict';
import { getVerifiedTownRestaurants } from '../lib/verified-town-restaurants.ts';
import { townRestaurants, joeyTopPicks } from '../lib/town-restaurants.ts';

test('East Hartford has five source-linked bilingual dining options without duplicate names', () => {
  const verified = getVerifiedTownRestaurants('east-hartford');
  const expected = ["Pho 501", "Square Peg Pizzeria", "Mickey's Oceanic Grill", "Savvi's Pizza Restaurant", "Margaritas Mexican Restaurant"];
  for (const name of expected) {
    const matching = verified.filter(row => row.name === name);
    assert.equal(matching.length, 1, name);
    const row = matching[0];
    for (const field of ['name', 'address', 'cuisineEn', 'cuisineEs', 'descriptionEn', 'descriptionEs', 'sourceUrl', 'verifiedOn']) {
      assert.ok(row[field]?.trim(), name + ': ' + field);
    }
    assert.match(row.address, /East Hartford, CT/);
    assert.equal(new URL(row.sourceUrl).protocol, 'https:');
    assert.match(row.verifiedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.notEqual(row.descriptionEn, row.descriptionEs);
  }
  const names = [...(townRestaurants['east-hartford'] ?? []), ...verified]
    .map(({name}) => name.toLocaleLowerCase('en-US').replace(/[’']/g, '').trim());
  assert.equal(new Set(names).size, names.length);
  assert.ok(names.length >= 5);
});

test('East Hartford directory entries are not Joey’s personal recommendations', () => {
  assert.equal(joeyTopPicks['east-hartford'], undefined);
  assert.deepEqual(Object.keys(joeyTopPicks).sort(), ['branford', 'cheshire', 'west-haven']);
});
