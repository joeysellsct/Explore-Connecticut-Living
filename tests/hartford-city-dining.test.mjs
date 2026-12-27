import test from 'node:test';
import assert from 'node:assert/strict';
import { getVerifiedTownRestaurants } from '../lib/verified-town-restaurants.ts';
import { townRestaurants, joeyTopPicks } from '../lib/town-restaurants.ts';

test('Hartford city directory lists five distinct source-linked bilingual restaurants', () => {
  const entries = getVerifiedTownRestaurants('hartford');
  const expected = ['Salute', 'Max Downtown', 'Trumbull Kitchen', 'Sorella', 'Sunberry Restaurant & Bar'];
  for (const name of expected) {
    const matches = entries.filter(row => row.name === name);
    assert.equal(matches.length, 1, name);
    const row = matches[0];
    assert.match(row.address, /, Hartford, CT 06103$/);
    assert.equal(new URL(row.sourceUrl).protocol, 'https:');
    assert.match(row.verifiedOn, /^\d{4}-\d{2}-\d{2}$/);
    for (const key of ['cuisineEn', 'cuisineEs', 'descriptionEn', 'descriptionEs']) assert.ok(row[key]?.trim(), name + ': ' + key);
    assert.notEqual(row.descriptionEn, row.descriptionEs);
  }
  const names = [...(townRestaurants.hartford ?? []), ...entries].map(({name}) => name.toLocaleLowerCase('en-US').replace(/[’']/g, '').trim());
  assert.equal(new Set(names).size, names.length);
  assert.ok(names.length >= 5);
  assert.equal(joeyTopPicks.hartford, undefined);
});
