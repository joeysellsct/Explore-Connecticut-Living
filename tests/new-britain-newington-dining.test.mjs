import test from 'node:test';
import assert from 'node:assert/strict';
import { getVerifiedTownRestaurants } from '../lib/verified-town-restaurants.ts';
import { townRestaurants, joeyTopPicks } from '../lib/town-restaurants.ts';

for (const slug of ['new-britain','newington']) {
  test(slug + ' has five distinct bilingual source-linked dining records', () => {
    const rows = getVerifiedTownRestaurants(slug);
    assert.ok(rows.length >= 5);
    for (const row of rows) {
      for (const key of ['name','address','cuisineEn','cuisineEs','descriptionEn','descriptionEs','sourceUrl','verifiedOn']) assert.ok(row[key]?.trim(), key);
      assert.equal(new URL(row.sourceUrl).protocol, 'https:');
      assert.match(row.verifiedOn, /^\d{4}-\d{2}-\d{2}$/);
      assert.notEqual(row.descriptionEn,row.descriptionEs);
    }
    const names = [...(townRestaurants[slug] ?? []), ...rows].map(r=>r.name.toLowerCase().replace(/[’']/g,'').trim());
    assert.equal(new Set(names).size,names.length);
    assert.equal(joeyTopPicks[slug],undefined);
  });
}
