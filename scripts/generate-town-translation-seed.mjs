// Generate a non-destructive review seed from the same registries used by town pages.
// Usage: node scripts/generate-town-translation-seed.mjs [offset] [limit]
// Existing database translations are preserved. Missing descriptions remain drafts.
// This tool outputs SQL only; review before executing with authorized database access.
import { connecticutTowns as towns } from '../lib/connecticut-towns.ts';
import { townHighlights } from '../lib/town-highlights.ts';
import { shorelineGuides } from '../lib/shoreline-guides.ts';

const offset = Number(process.argv[2] ?? 0);
const limit = Number(process.argv[3] ?? towns.length);
if (!Number.isInteger(offset) || offset < 0 || offset >= towns.length || !Number.isInteger(limit) || limit < 1) throw new Error('Invalid batch parameters');
const q = value => value == null ? 'NULL' : "'" + String(value).replaceAll("'", "''") + "'";
const hasBoth = item => Boolean(item?.en?.trim() && item?.es?.trim());
const values = [];
for (const town of towns.slice(offset, offset+limit)) {
  const highlight = townHighlights[town.slug];
  const shoreline = shorelineGuides[town.slug] ?? shorelineGuides[town.slug.replace(/-/g, '')];
  const guide = hasBoth(highlight) ? highlight : hasBoth(shoreline) ? shoreline : null;
  for (const locale of ['en','es']) {
    values.push('('+[q(town.slug),q(locale),q(town.name+', Connecticut'),q(guide?.[locale] ?? null),q(guide?'review':'draft')].join(',')+')');
  }
}
console.log(`begin;
with translations(slug,locale,title,description,publication_status) as (values
${values.join(',\n')}
)
insert into public.town_translations(town_id,locale,title,description,publication_status)
select t.id,x.locale,x.title,x.description,x.publication_status from translations x join public.towns t on t.slug=x.slug
on conflict (town_id,locale) do nothing;
commit;`);
