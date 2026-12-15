# Kartik Ohari — Ray White Manukau

Marketing site, live at kartik-ohari.vercel.app (deployed with the Vercel CLI). A per-agent
copy of the `aryaan-batra` redesign (branch `aryaan-redesign`, 30b0f29) — kept separate on purpose so a change for
one agent can never affect another's site.

```bash
npm install
npm run build          # → dist/   (fetches VaultRE when credentials are set)
npm run build:offline  # → dist/   (uses the data/listings.json snapshot)
```

## Where the numbers come from

Every sales figure, the current listings and the recently
settled cards come from **VaultRE**, fetched at build time by `vaultre.mjs` (same
client as the sister sites). Nothing is hand-typed. Group figures in the "power
behind your sale" band and review counts are not VaultRE data and are still
written in `src/index.template.html`.

Only sales that have actually settled are counted. `settledOnce()` in `build.mjs`
drops sales with a future settlement date and the second copy of a sale recorded by
two offices, so the total is lower than the "Sold" count on the group site.

The first snapshot (15 Dec 2026) came from Kartik's public page on
raywhiteatrealty.co.nz, which reads the same VaultRE records. Run a live build once
the credentials are set.

Testimonials and awards are from his Ray White profile, quoted word for word.

Set these in the Vercel project's **Environment Variables** (Production +
Preview):

| Variable | Needed |
|---|---|
| `VAULTRE_API_KEY` | yes |
| `VAULTRE_BEARER_TOKEN_MANUKAU` | yes |
| `VAULTRE_BEARER_TOKEN_MANUREWA` | to find a second staff record, if he has one |
| `VAULTRE_BEARER_TOKEN_AUCKLAND_CENTRAL` | as above |
| `VAULTRE_BEARER_TOKEN_MANGERE_BRIDGE` | yes |

An agent can hold staff records in more than one office, and checking one office
silently drops the rest of their history. Never move VaultRE calls client-side.

Without credentials the build uses the committed snapshot, so listings freeze at
its date.

If VaultRE is down, or returns far fewer sales than the snapshot, the build uses
the snapshot and says so in the log. Odd values (a price with no $ sign, 21 car
spaces) are logged as `Check in VaultRE`, and left as they are for someone to fix
at the source.

To take a listing off the site while VaultRE still shows it for sale, add its web
ID to `HIDDEN_LISTINGS` in `build.mjs`.

## Sale prices

Per-address sale prices aren't shown, as on Ray White's own pages and on
`casey-green`, and they are dropped before the snapshot is written because this
repo is public and the snapshot is published as `/data.json`. Only totals are kept,
in `summary`. `levani-lumon` and `tom-mccartney` do show them.

## Keeping it fresh

`.github/workflows/daily-rebuild.yml` has a step for this site, which skips until the
secret `VERCEL_DEPLOY_HOOK_KARTIK_OHARI` exists. The hook needs a Vercel project
connected to this repo (root directory `kartik-ohari`, production branch `main`). The
first deploy was from the CLI to a personal Vercel account, which isn't connected.

`VAULTRE_BEARER_TOKEN_MANGERE_BRIDGE` is required for Kartik, not optional: some of
his listings are held by the Māngere Bridge office.

## Appraisal form

The page embeds Kartik's own form, `sales-appraisal-kartik-ohari`, managed in the A T
Realty app.

## Market news

`blog.html` is a static page at the folder root, copied from Aryaan's site. Check
that the `market-news-refresh` scheduled task covers this folder, or it will go stale.

## Files

```
src/index.template.html   markup, with {{PLACEHOLDER}} slots
src/styles.css            the styles
src/script.js             nav, reveals, reviews, FAQ
build.mjs                 fetch → optimise images → render → dist/
vaultre.mjs               VaultRE client (build-time only)
data/listings.json        last good snapshot; the offline fallback
blog.html                 Market news (static)
```
