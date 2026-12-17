# Explore Connecticut Living

Joey McVety’s Connecticut real estate and relocation guides cover all 169 municipalities in English and Spanish. The project uses Next.js 16, React, OpenNext on Cloudflare Workers and a Supabase admin integration. Public guides are built from reviewed files in this repository.

Start with the [current work and blockers](docs/PROJECT-PROGRESS.md), [per-town inventory](docs/statewide-coverage.json) and [deployment checklist](docs/CLOUDFLARE-STAGING.md). The inventory distinguishes published records, missing categories and required human review. Statewide certification remains open.

## Development

Use Node 24, npm 11, Python 3.12 and Poppler’s `pdftotext` for the state report extractor. Public development works without credentials.

```sh
npm ci
npm test
npm run lint
npm audit
node scripts/town-coverage.mjs --check
npm run dev
```

For a production-equivalent build, use a clean checkout of the intended revision.

```sh
npm run build:worker
npx --no-install wrangler deploy --dry-run --outdir artifacts/worker-dry
npx --no-install wrangler dev --local --ip 127.0.0.1 --port 8787
```

Run these in another shell with that local Worker running. Set `CHROMIUM_PATH` to an existing Chromium executable or install the pinned browser with `npx --no-install playwright install chromium`.

```sh
export TEST_ORIGIN=http://127.0.0.1:8787
REQUIRE_WORKER=1 EXPECTED_BUILD_COMMIT=$(git rev-parse HEAD) node scripts/audit-routes.mjs
node scripts/local-boundaries.mjs
node scripts/browser-qa.mjs
```

Next.js alone can be checked with `npm run start -- -H 127.0.0.1 -p 3100` and the default test origin. The deployment endpoint requires Worker bindings. Local browser checks block external connections. Inspect images, affiliate destinations, live forms, keyboard behavior and screen readers separately.

## Updating town information

Run `python scripts/statewide-data.py` and review the reports in `artifacts/statewide`. Use `python scripts/watch-sources.py --limit 8` for a short sample of the rotating public URL watch. Follow the [source review process](docs/PROJECT-PROGRESS.md#source-review-process) before changing published data. Regenerate the inventory with `node scripts/town-coverage.mjs --write`.

Keep credentials out of Git, reports, logs and screenshots. Configure provider secrets in the appropriate environment. Review the existing Supabase migration and use `supabase/verification/verify_phase1.sql` for read-only checks on an authorized project. Have an approved owner review role grants and retention settings before using live lead or account data.

The [town reference CSV](supabase/review/towns.csv) is a review candidate. Verify its Census source hashes and geography matches with `python scripts/town-reference.py --check`. This command does not connect to a database.

## Release safeguards

Keep production indexing disabled until domain routing, compliance and visual approval are confirmed. Protect Equal Housing branding, licensing language, legal pages, sponsored links and compensation disclosures. The three personal selections are Zuppardi’s Apizza in West Haven, Rosso Vino in Branford and Fuoco Pizza in Cheshire. Other restaurant listings are research resources. Do not use demographics or crime counts to rank towns or steer buyers.
