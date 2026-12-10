# Deployment

The November 9 blog release is live on `https://finflo.org`, using the new Finflo Neon database. Railway deployment `b1cba549-778e-4bff-a781-af1da8f3d58d` passed health checks and serves source commit `f046c4a2da34bb789d0f38017765b98a23d1fdff`. Production sign-in, protected dashboard/editor, logout, public metadata and sitemap checks passed. See the [blog release record](blog-feature-2026-11-09.md) and [deployment evidence](https://github.com/ArshadNawazBaig/calculator/blob/f7b79ba0d13dbbc6166c2d9703311faa950a0f85/docs/validation/railway-blog-deployment-2026-11-09.json). Older release notes below retain their historical scope.

Finflo is hosted on Railway at `https://finflo.org`. The October 22 release source contains 216 calculators, 572 modes, six guides and **721 English sitemap URLs** when production indexing is enabled. That release published English only. The current source enables all eight supported languages; it requires a new verified build and deployment to change the live language menu. Consult the [October 22 release record](adsense-release-2026-10-22.md) for the tested commit, deployment result and live verification. The source inventory is not evidence that the release is already deployed.

The earlier private Sites preview and its [deployment evidence](https://github.com/ArshadNawazBaig/calculator/blob/f7b79ba0d13dbbc6166c2d9703311faa950a0f85/docs/validation/deployment.json) are retained below for reference. Both custom domains were verified with valid Railway certificates. The registry delegates to Vercel DNS. The [377-URL HTTPS audit](https://github.com/ArshadNawazBaig/calculator/blob/f7b79ba0d13dbbc6166c2d9703311faa950a0f85/docs/validation/live-indexing-readiness.json), later 1,944-URL multilingual inventory and [October 11 SEO change record](seo-improvements-2026-10-11.md) describe earlier releases, not the current publication scope.

## Railway

The `finflo` service deploys the `main` branch of `ArshadNawazBaig/calculator`. Railpack builds with Node.js 22 and `npm run build`. The start command in `.railway/railway.ts` launches Next directly on `0.0.0.0` and Railway’s `PORT`. Railway sends traffic to the new deployment after `/api/health` succeeds. The service also has a [Railway domain](https://finflo-production-16af.up.railway.app).

Railway’s CDN caches public calculator pages, language bundles, and static assets. Each successful deployment purges the edge cache so HTML, React navigation responses, and public images update together. Live clocks, blog posts, health checks, and authentication responses reach the origin. The single replica can sleep between visits. A request that wakes it can take longer. The replica has a 416 MiB memory limit. Next loads routes on demand and keeps an 8 MiB page cache. The build generates reusable client translation modules from the maintained dictionaries and manifests.

The Linux release check starts the same server with a tighter 384 MiB limit and no swap. It visits the prerendered calculators and localized world clocks, then checks health after the workload.

Use `railway usage` for the billing period and `railway metrics --service finflo --environment production --memory --since 1d` for measured memory use. The workspace’s $5 compute email alert leaves the site online. Railway’s lowest automatic shutdown threshold is $10. [Railway cost controls](https://docs.railway.com/pricing/cost-control)

The original calculator deployment needed no database or volume. The blog now supports a separate Neon PostgreSQL database and private authentication configuration; follow [blog setup](blog-admin.md) before enabling administration. Its public variables are `NEXT_PUBLIC_SITE_URL=https://finflo.org`, `NEXT_PUBLIC_CONTACT_EMAIL=erushbaig@gmail.com`, and `NEXT_PUBLIC_INDEXABLE=true`. `MAINTENANCE_MODE=false` and `PORT=8080` configure the runtime. The production build generates indexable metadata and the canonical sitemap; the request proxy applies `X-Robots-Tag: noindex, follow` on every noncanonical hostname, including the temporary Railway address. Change `NEXT_PUBLIC_` values before rebuilding. Dedicated preview builds should continue to set `NEXT_PUBLIC_INDEXABLE=false`.

To link the Railway CLI to this service:

```sh
npx @railway/cli link --project d21adcb1-0b19-489d-8357-62edf17763f9 --environment production --service finflo
npx @railway/cli config plan
npx @railway/cli config apply
```

Pushes to `main` trigger application deployments. Changes to the infrastructure file also need `config plan` and `config apply`. The `finflo` partial manages only this service and leaves environment variables under Railway's control.

On October 22, the configured GitHub trigger did not create a deployment during Railway's platform outage, and a direct upload returned `Deploys have been paused temporarily`. The [October 22 release record](adsense-release-2026-10-22.md) contains the verified source commit, incident evidence and deployment commands to use after Hobby builds resume. A successful GitHub push or CI run does not establish that this release is live.

### Release verification

Run type checks, lint, unit tests, the active translation audit, a production build, browser checks and the relevant crawl audits before pushing. Railway deploys `main` independently of GitHub quality checks, so a push must contain the already verified source. Record the commit and deployment ID, then wait for Railway health checks and verify the custom domain against that release. Updating these documents or passing a local build does not establish deployment.

The language publication gate is `publishedLocales` in `src/lib/i18n/config.ts`; it is not an environment variable. All eight supported languages are enabled. English keeps unprefixed paths, and `/es`, `/fr`, `/de`, `/pt`, `/ar`, `/hi` and `/tl` serve the corresponding localized pages. Verify each homepage, calculator links, saved-workspace links, queries and fragments after deployment. Language switching must preserve browser storage and the current calculation path.

Translated content has reciprocal `hreflang` alternatives and localized sitemap entries. Search, workspace and status pages still offer language choices while remaining outside the sitemap. `npm run i18n:check` now requires all seven non-English dictionaries to pass; new or changed source messages must be translated in the same change. `npm run i18n:check -- --all-locales --write-manifests` refreshes the page and runtime message bundles after checks pass. See [internationalization](internationalization.md) for the maintenance process.

Keep the previous successful Railway deployment ID in the release record. If post-release verification finds a regression, use Railway's rollback for that verified deployment and recheck `/api/health`, canonical pages and the sitemap. Preserve the failing release evidence before a replacement deployment.

### Custom domain

The primary address is `https://finflo.org`. Next.js permanently redirects requests for `www.finflo.org` to the root domain and preserves the path and query string. Canonical URLs use the root domain. Live HTTPS requests confirmed the apex returns HTTP 200 and www returns HTTP 308; HTTP requests redirect to HTTPS.

Both `finflo.org` and `www.finflo.org` are registered on the Railway service at port `8080`. The user added the apex domain through the dashboard, and the CLI subsequently added `www`. Domain IDs are `ca513288-de34-4235-9247-8094b9461efb` (apex) and `d0fbe1b6-36b6-4799-bdc0-ba949b7659dd` (www). Railway reports both domains verified with `CERTIFICATE_STATUS_TYPE_VALID`.

The Vercel DNS zone is enabled under `arshadnawazbaigs-projects`, using the same DNS provider as `thebestfreepdf.com`. The apex ALIAS points to `0mimryym.up.railway.app`; the `www` CNAME points to `d78e491d.up.railway.app`. The exact Railway verification TXT records are installed at `_railway-verify` and `_railway-verify.www`. Both Vercel nameservers directly returned the correct records. Retrieve the full expected verification values with `railway domain status <hostname> --json`; do not reuse Folio's values.

The direct `.org` registry query confirms `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. No further registrar edit is needed. Live requests now resolve the domain and pass normal TLS verification. The live audit checked canonical pages, robots/sitemap behavior, indexing headers and redirects. Publish any Google Search Console verification TXT record in Vercel DNS, the active DNS provider. Search Console/Bing ownership and submission remain unverified without connected accounts or exports. See [measurement setup](measurement.md) for the prepared metadata settings and account steps.

## Portable native Next.js runtime

The standard build is an actual Next.js Node application:

```sh
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm exec next start -- --hostname 0.0.0.0 --port 3000
```

Use Node.js 22, persistent process supervision and a reverse proxy providing HTTPS. Pass only real environment values from `.env.example`. Public variables must be set at build time; `MAINTENANCE_MODE` is runtime configuration. A Node host should allow outbound HTTPS to the fixed currency providers. Calculators remain usable without database configuration. The blog administrator requires the private database and authentication variables plus the additive migrations described in [blog setup](blog-admin.md). Run those migrations before rolling out the blog-enabled release; no process runs them on a public HTTP request. Optional webmaster verification and analytics values must come from their actual accounts; they remain empty by default.

The production preview is available locally when `npm run start -- --port 3100` is running at http://127.0.0.1:3100. This URL is only reachable on the user's computer. To exercise the actual map service while retaining production canonical metadata, start the local process with `ROAD_PREVIEW_ORIGIN=http://127.0.0.1:3100 npm run start -- --port 3100`. This optional runtime setting permits only the explicitly configured HTTP loopback origin; leave it empty in production. Invalid settings do not alter the configured public-origin access.

The database-backed blog and administration routes target the native Node.js host. The historical Worker adapter below has not been validated for Better Auth or PostgreSQL and should not be used for this release without separate integration checks.

## Private Sites deployment

The registered project is recorded in `.openai/hosting.json`. Its audience remains owner-private. Actual Next.js is preserved; there is no Vinext substitution. The Workers adaptation and any pinned compatibility workarounds are documented with the final build scripts and validation record. Stock OpenNext 1.20.10 compiles this Next 16.4 project but has runtime compatibility gaps, so a successful compilation alone is insufficient evidence.

The source must be committed and pushed before saving an artifact-backed version. The artifact must be built from exactly that commit. Deployment uses the native Sites save/private-deploy operation; only a successful native deployment result establishes the final URL. An expected URL or local Worker test is not evidence of a live deployment.

Do not enable public indexing or attach the domain as part of a private preview. Public release additionally needs the steps in [the launch checklist](launch.md). Hosting account fees, commercial terms, custom-domain configuration and provider logging settings remain owner/account-specific.

## Reproduce the private Worker artifact

```sh
npm ci
npm run build:sites
npm run preview:worker
```

The preview command serves the staged artifact at http://localhost:3101. `build:sites` deliberately fixes indexing to false. It builds Next, adapts it with pinned OpenNext 1.20.10, bundles with Wrangler 4.149.0 in dry-run mode, and stages `dist/server/index.js`, two WASM modules and `dist/client` assets. No Wrangler publish command is run. Public release requires a separate reviewed configuration; the portable Node build remains available.

Two assertive, hash-checked adapter patches include Next16.4's new `preview-props.json` manifest and omit its development-only console-file logger from the Worker. The source framework is unchanged. `sites-entry.js` preserves the streamed maintenance response while correcting the experimental adapter's status propagation from 200 to 503 only when all expected maintenance headers and the maintenance flag are present. These workarounds are pinned to the exact versions; upgrading refuses to silently patch unfamiliar bytes.

The current local revision pins Next.js and `eslint-config-next` to 16.4.2. The adapter's exact OpenNext 1.20.10 content hashes remain unchanged, and its version allowlist explicitly includes the rechecked 16.4.2 manifest and console-logger behavior. `build:sites` passed, including Wrangler's dry run and staging both WASM modules. Sample local Worker checks verified the area, ratio and volume pages with their new server-rendered content and `noindex`; a real 404; the `/en` permanent redirect; a localized redirect preserving its query; health HTTP 200; and an empty private sitemap. A browser calculation simplified 18:24 to 3:4. The native production build with indexing enabled also passed. These are local sample checks, not a rerun of the full historical Worker suite or evidence of deployment.

Local workerd checks establish page rendering, real404s, redirects, lazy math/codecs, maintenance status and currency snapshot behavior. Hosted Sites additionally must accept the default-fetch module, WASM modules, `ASSETS` binding and Node compatibility. The native deployment result is recorded separately. Upstream cache adapters are defaults; application snapshots have explicit per-isolate cache/coalescing and immutable serialized bodies, while cross-instance/CDN caching depends on the selected host.

The scoped npm override updates the build-only minifier's `glob` to10.5.0 for [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2). It does not replace OpenNext's own glob13 library. Keep the lockfile and rerun adapter smoke checks after changing these dependencies.

## October 11 measurement and maintenance additions

`GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` render only supplied public ownership values. Rebuild after changes. Domain-property verification still requires the provider's exact DNS TXT record.

`NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` is optional and currently unset. A valid public site token enables page/performance measurement only for the canonical host in an indexable build; calculator values are excluded and DNT/GPC visitors are skipped. The privacy/cookies disclosure follows configuration automatically. Clear the variable and rebuild to disable. No DNS migration or infrastructure change is required. See [measurement](measurement.md).

The GitHub `Site quality` workflow runs release checks on main/PRs and a scheduled reference audit on Mondays. Railway still auto-deploys main independently of these checks. Run release checks before pushing and review both Railway and GitHub results. Source artifacts expire after 14 days; preserve significant findings in a dated report. See [maintenance](maintenance.md).
