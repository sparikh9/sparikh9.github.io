# Deployment & maintenance

How this site is hosted, published, and updated. Read this before changing
anything about hosting or the build config.

## Where it lives

- **Live URL:** https://sparikh9.github.io/ (GitHub Pages, root **user site**)
- **Repo:** `sparikh9/sparikh9.github.io` — the repo name must stay exactly
  `<username>.github.io` for it to serve at the root.
- **Public entry point:** https://web.iitd.ac.in/~sarthak → redirects here
  (see "University redirect" below).

## How the URL / base path is decided

- Site origin and base path are **hardcoded** in `astro.config.mjs`:
  - `site: 'https://sparikh9.github.io'`
  - `base: ''` (empty = served at the domain root)
- These are **not** driven by GitHub repository variables anymore. The old
  template read `ASTRO_SITE` / `ASTRO_BASE` env vars with an `/as-folio`
  fallback; that fallback produced an unstyled site (assets requested from
  `/as-folio/…` at the root). Any `ASTRO_SITE` / `ASTRO_BASE` repo variables
  are now ignored — do not reintroduce a base path unless the site ever moves
  to a project page (`<username>.github.io/<repo>/`), which it should not.

## Publishing (automatic)

Every push to `main` triggers **`.github/workflows/deploy.yml`**, which builds
with `yarn build` and publishes `dist/` to GitHub Pages. Live in ~2–3 min.

- Pages source: repo **Settings → Pages → Source: GitHub Actions**.
- Watch the **Actions** tab; the run for your latest commit must go green.
- The Node 20 deprecation warnings on `upload-pages-artifact` / `deploy-pages`
  are GitHub's own actions and are harmless — ignore them.

## The update loop

```bash
git pull                 # if editing from more than one machine
# …edit files…
yarn dev                 # preview locally
yarn build               # confirm it builds
git add -A
git commit -m "…"
git push                 # → live in a couple of minutes
```

Common edits:

- **New teaching offering page:** add
  `src/content/teaching-instances/<course>/<instance>.md`, then set that
  offering's `url` in `src/content/teaching/<course>.md` to
  `/teaching/<course>/<instance>/`.
- **New paper:** add to `src/data/papers.bib`.
- **Site-wide settings** (name, links, social, footer): `src/config/site.ts`.

## CI must stay green

**`.github/workflows/ci.yml`** runs on every push/PR:
`type-check → lint → tests → build`. It does **not** block deploys, but a red
CI means something is broken and will likely break the next build. Before
pushing, run the same checks locally:

```bash
yarn test:types
yarn lint          # eslint --fix (auto-fixes formatting)
yarn test
yarn build
```

`yarn format` (Prettier) fixes most style errors; `yarn lint` fixes the rest.

## University redirect (web.iitd.ac.in/~sarthak)

In `~/public_html` on the IITD server:

- **`index.html`** — meta-refresh redirect to https://sparikh9.github.io/
  (works even if `.htaccess` overrides are disabled). This is the reliable one.
- **`.htaccess`** — `Redirect 301 /~sarthak/ https://sparikh9.github.io/`
  (a proper permanent redirect for search engines; harmlessly ignored if
  overrides are off).

If people link to files under the old URL (e.g. a CV PDF), make sure the same
paths exist on the new site (drop them in `public/`), since the 301 forwards
`~sarthak/x` → `sparikh9.github.io/x`.

## Other workflows

- **`update-citations.yml`** — weekly cron; refreshes paper citation counts in
  `src/data/citations.yml` and commits them. Runs on its own.
- `release-please` was removed (it was template release-automation, irrelevant
  to a personal site).

## Troubleshooting

Issues we actually hit, and their real causes:

- **Site loads as unstyled plain text** (assets 404 from `/as-folio/…`): a base-path
  mismatch. `astro.config.mjs` must have `site: 'https://sparikh9.github.io'` and
  `base: ''`. Do not reintroduce `ASTRO_BASE` / `/as-folio`. See "How the URL / base
  path is decided" above.

- **Publications (or any React island) vanish in `yarn dev`**, with the browser
  console showing `504 (Outdated Optimize Dep)` and `TypeError: jsxDEV is not a
  function`: a **stale Vite dev cache**, dev-only. The server-rendered list is wiped
  when hydration throws. Fix — stop `astro dev`, clear the cache, restart:

  ```bash
  rm -rf node_modules/.vite
  yarn dev
  ```

  This never affects the production build (`jsxDEV` only exists in dev). To confirm
  the real output, use `yarn build && yarn preview` instead of `yarn dev`.

- **"Rate limit exceeded — please wait a few minutes"** while browsing the live
  site: GitHub Pages throttling your IP after many rapid requests (heavy testing,
  hard-refresh loops, Astro's hover-prefetch). Not a bug — wait a few minutes, or
  test from another network / incognito. Normal visitors won't hit it.

- **CI is red**: run the same checks locally (`yarn test:types`, `yarn lint`,
  `yarn test`, `yarn build`). `yarn lint` (eslint `--fix`) and `yarn format`
  (Prettier) auto-fix nearly all lint/formatting errors.

## Other remotes

- `origin` → `sparikh9/sparikh9.github.io` (your site).
- `upstream` → the original template (`dadangnh/as-folio`); optional, only for
  pulling template improvements. Never push there.
