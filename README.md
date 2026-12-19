# Explore Connecticut Living — Phase 1 starter

A Next.js + Supabase foundation for a Connecticut relocation research platform. **This is not a production-ready deployment.**

## Development checkpoint (December 18, 2026)

**Not launch-certified.** Continue implementation from these fresh counts rather than the historical November ledger below. Run `node scripts/town-coverage.mjs --json` on Node 24 for the machine-readable, per-town gap list. It now checks both bilingual guide registries used by the town page. Counts are record presence, not live, comprehensive, source-fresh or certified content.

| Historic county | Municipalities | Bilingual guide | Official resource directory | Five or more dining records | Attributed photo collection | FY2027 base rate |
|---|---:|---:|---:|---:|---:|---:|
| New Haven | 27 | 27 | 27 | 27 | 27 | 27 |
| Fairfield | 23 | 23 | 23 | 21 | 23 | 23 |
| Hartford | 29 | 26 | 29 | 8 | 5 | 29 |
| Litchfield | 26 | 17 | 26 | 3 | 0 | 26 |
| Middlesex | 15 | 11 | 15 | 4 | 1 | 15 |
| New London | 21 | 11 | 21 | 0 | 1 | 21 |
| Tolland | 13 | 12 | 13 | 0 | 0 | 13 |
| Windham | 15 | 10 | 15 | 0 | 0 | 15 |
| **Statewide** | **169** | **137** | **169** | **63** | **57** | **169** |

- **Tax:** all 169 FY2027 municipal real/personal base rates independently retrieved from CT OPM; 119 additions, 50 existing unchanged; excludes district and borough rates and motor vehicles. [Tax commit](https://github.com/joeysellsct/Explore-Connecticut-Living/commit/13f5c9d1a2780f14819b92ec71c80c2a139ba834). `scripts/check-opm-mill-rates.mjs` validates complete official API data and reports changes without overwriting published data; weekly workflow added. Four local tests passed; real network scheduled-run verification still needed.
- **Fairfield:** 11 new Commons photographs checked for town identity, creator and reuse license (one per previously missing town); 6 new source-linked bilingual food options in Sherman and Easton, including accurately labeled seasonal market, deli, winery picnic food and coffee retail options. Easton (4 entries) and Weston (2 entries) require further research; do not pad the count with out-of-town, closed or non-dining businesses. Five dining records is not five full-service restaurants. One photo is not a completed gallery. Actual photo loading still needs QA.
- **Supabase:** active project; seeded 8 historic counties, 169 municipality rows and 169 FY2027 pending source records using `supabase/seeds/statewide-reference-data.sql`. Separately populated 338 localized draft/review records with 274 existing guide descriptions (137 towns × two locales) and 64 title-only drafts (32 towns × two locales), generated with `scripts/generate-town-translation-seed.mjs`. Verified database counts with read-only SQL. No admin roles, permissions, private lead data, published status, or credentials changed. Current Census geography/planning region and authentication integration remain open.
- **CI:** [run 50430840165](https://github.com/joeysellsct/Explore-Connecticut-Living/actions/runs/50430840165) for dining commit c15adbae completed successfully: content tests, production Worker build, staging smoke and automated Milford/West Haven browser audit. Later seed/doc commits require separate checks.
- **Staging:** independently opened runtime endpoint and observed Worker version 3e1beebb-da2b-4692-ac0b-5a235c279e87; EN Hartford showed newly added 69.95 base rate; ES Sherman displayed new attributed photo caption and 17.41 base rate; both had noindex/nofollow. Administrator sign-in required to reconcile Worker version with source commit and production domain; latest dining records and full live site not yet checked.
- **Next:** finish statewide coverage by research batches (32 guides, 112 missing photo collections, 106 towns below five dining records subject to availability); verify actual town-specific school, crime, demographics, tax district, utilities and municipal data. Then complete authorized MLS, OAuth, privacy-preserving forms, monitoring of remaining sources, statewide bilingual QA and human visual/accessibility sign-off. New Haven and Fairfield maintain priority. Preserve three approved personal picks, affiliate disclosures and legal/Equal Housing safeguards.

## Local development
1. Install Node.js 22 and Python 3.11+.
2. Run `npm install` and commit the generated package-lock.json.
3. Copy `.env.example` to `.env.local` and add Supabase project URL and public anon/publishable key. Never commit secrets.
4. Apply `supabase/migrations/0001_foundation.sql` in Supabase.
5. Run `npm run import:towns` to produce a REVIEW CSV. Verify all 169 municipalities before importing.
6. Run `npm run dev` and visit `http://localhost:3000`.
7. Configure Google OAuth in Supabase and Google Cloud; whitelist appropriate callback URLs.
8. Bootstrap the first owner securely through SQL, not public signup.

## Scope
Basic bilingual homepage and town directory, Google OAuth foundation, database migration, source review importer and basic tests. Lead capture, full town data, analytics, backup guarantees and production deployment are not yet implemented.

## Safety
Do not submit real buyer data until consent, validation, rate limiting, retention and deletion are implemented. Google login does not automatically grant admin access. Free Supabase does not guarantee managed backups. Use a Next.js-compatible Cloudflare Workers adapter for eventual staging deployment.

## Historical town-data coverage ledger (2026-11-28; superseded by checkpoint above)

The target is all **169 Connecticut municipalities**. A directory entry or a link to a data portal does **not** establish that town-specific data is complete. No town is certified by this ledger.

| Dataset | Source-code coverage currently evidenced | Outstanding work |
| --- | --- | --- |
| Official research-resource town keys | 169 of 169 municipality keys in `lib/town-official-links.ts` as independently read after commit [`0abb742`](https://github.com/joeysellsct/Explore-Connecticut-Living/commit/0abb74227b2d7f0b1907dbb982b851badb413033) on 2026-11-22. These are bilingual links/guidance, **not** 169 fully populated town profiles. | Verify each resource renders, check links for freshness, and fill actual town-specific datasets rather than treating research portals as populated statistics. |
| FY2027 municipal base mill rates | 50 entries: all 27 New Haven County and 23 Fairfield County towns in `lib/fy2027-mill-rates.ts`, attributed to [CT OPM](https://data.ct.gov/Local-Government/Mill-Rates-for-FY-2014-2027/emyx-j53e) | 119 towns; verify against OPM; distinguish district taxes and actual parcel assessments |
| Demographics | Census research links exist for many New Haven County towns; links are not demographic figures | Dated town-specific figures, geographic definitions and ACS margins of error |
| Schools and crime | Research guidance does not establish numerical coverage | Dated, sourced local facts and reporting caveats |
| Restaurants | `lib/verified-town-restaurants.ts` currently contains **83 source-linked bilingual restaurant records across 15 explicit town keys** (source-code inventory checked 2026-11-22; counts are not an operating-status or source-link audit). Some other restaurant directories may contain additional entries. | Expand coverage across all towns; independently reconfirm operation, address and source links; target roughly five per town where available | 
| Photos | Existing image assets have not been comprehensively audited for town identity or reuse rights | Town-specific images with documented license, creator, source and attribution; do not publish unverified images |
| Spanish and SEO | Existing bilingual content and metadata need per-town checks | Original localized content, canonical/hreflang, internal links, schema and sitemap |
| Bilingual attraction/moving guides | `lib/shoreline-guides.ts` contains 99 distinct source-code keys with English and Spanish text (inventory checked 2026-11-28), including Mansfield, Hebron, Marlborough and Colchester. Normalizing hyphens and underscores yields 91 distinct identifiers; this is not a verified municipality or rendered-page count. Some keys are aliases (for example `northbranford` and `north-branford`). | Normalize aliases, audit official-source freshness and check that each guide renders on the intended town page; expand missing towns without duplicate keys |

**Priority:** Milford, West Haven, other New Haven County towns; Fairfield County; remaining counties. Advance multiple towns rather than repeatedly polishing one. Preserve only the three approved personal Top Picks, referral and storefront tracking links and disclosures, Equal Housing Opportunity materials, and staging noindex/robots rules. For each new factual claim record the official source and verification date. Essential automated checks continue during development; final human visual, screen-reader and launch certification remain deferred. This is a source-code inventory, not evidence of a passing build or live deployment.

## Historical automated verification (2026-11-19; later CI results above)

[GitHub Actions run 44550037554](https://github.com/joeysellsct/Explore-Connecticut-Living/actions/runs/44550037554) for commit `4f78d94` finished **failure**. Its `production-build` and `new-haven-browser-audit` jobs succeeded. `content-tests` failed at **Run content regression tests** and `staging-smoke` failed at **Audit rendered Milford bilingual metadata, disclosures and deployment freshness**. These job results do not identify the individual assertions or establish the root cause. Investigate logs and update implementation or tests only after identifying which expectations are wrong. Do not treat successful build as launch readiness. A Cloudflare deployment or live staging `robots.txt` response was not independently verified by this audit.
