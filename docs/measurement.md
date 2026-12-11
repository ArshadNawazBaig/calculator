# Search and visitor measurement

The November 2–29, 2026 Google Web Search export for finflo.org recorded 226 clicks and 141,164 impressions in 28 days. That is 8.1 clicks per day and a 0.16% CTR across all countries. The US country row contained 114 clicks and 53,337 impressions. The November 23–29 property total was 74 clicks. Use the dates and filters when comparing later exports.

The current goal is at least **200 Google Web Search clicks per day**. An average of 200 over 28 days requires 5,600 clicks. The daily goal also requires each day to reach 200. Run `npm run audit:search -- /path/to/export-folder` on the seven standard English Search Console CSVs. The report at `test-results/search-console.json` shows both measures, the number of reported days at the goal, seven-day trends and landing-page group totals. A missing date makes the full-window verdict unknown. Use `--daily-click-goal N` to evaluate another goal.

## Mortgage and health search coverage

| Search intent | Landing page | What to measure after publication |
| --- | --- | --- |
| California home payments and Florida mortgages with PMI | `/mortgage/california`, `/mortgage/florida` | State and county queries, clicks to the complete payment breakdown |
| Texas property tax and Georgia millage estimates | `/mortgage/texas`, `/mortgage/georgia` | Tax-specific queries reaching the property-tax estimator on each page |
| Mortgage and property tax in the other 46 states | `/mortgage` and its state links | Newly indexed states, county terms and pages receiving their first clicks |
| Adult BMI for women over 50 and BMI in pounds | `/bmi-calculator` | Queries about age, units and screening on the established URL |
| BMR for weight planning and TDEE in kg | `/bmr-calculator`, `/tdee-calculator` | Resting-energy and maintenance-energy questions on their respective pages |
| Navy body fat in inches and ideal weight by height | `/body-fat-calculator`, `/ideal-weight-calculator` | Measurement, formula and unit-specific queries |

Use the unfiltered Web date chart for the site goal. For US acquisition, export the same dates with the country set to United States. For complete group trends, filter the Performance report by page using the regular expressions below, then export its date chart. The ordinary pages export only describes the returned rows and can be truncated. Use a single page filter to see its actual queries.

- State mortgage directory and calculators: `^https://finflo\.org/mortgage(/[-a-z]+)?/?$`
- Five existing health calculators: `^https://finflo\.org/(bmi|bmr|tdee|body-fat|ideal-weight)-calculator/?$`

Record the first production release and recrawl dates. Compare the first complete 28-day post-release period with the preceding period under the same filters, and reference the sitewide chart for progress toward 200. Starting home prices use Zillow Research state median sale prices for single-family homes and condos, rounded to $1,000. Data Provided by Zillow Group. Mortgage rates come from the FHFA annual state file. To refresh the sale prices, rates and Census benchmarks, review the source periods in `scripts/import-mortgage-benchmarks.py`, run the importer, and verify all 50 states and the county boundary vintage before publication. [Zillow Research housing data](https://www.zillow.com/research/data/) · [FHFA National Mortgage Database](https://www.fhfa.gov/data/nmdb) · [Census ACS summary files](https://www.census.gov/programs-surveys/acs/data/summary-file.html).

## Search ownership and reporting

1. Add a Domain property for `finflo.org` in Google Search Console. Publish Google's exact TXT value in the active Vercel DNS zone. A Domain property does not use an HTML verification tag.
2. Alternatively, verify a URL-prefix property for `https://finflo.org/` using `GOOGLE_SITE_VERIFICATION`. Add the actual Bing verification value as `BING_SITE_VERIFICATION`. Both values affect generated HTML and require a rebuild. Never use account passwords or API tokens as these public values.
3. Submit `https://finflo.org/sitemap.xml` in each verified account. Check submission status and inspect a representative English finance, health, math, everyday and regional page. A successful sitemap fetch is not evidence that a search engine indexed it.
4. Export Search Console Search results by date, page, query, country and device, with clicks, impressions, CTR and position; also export Page indexing and Core Web Vitals reports. Preserve the property, date range, search type and filters. Keep account exports outside the public repository.
5. Once data exists, compare equivalent 28-day windows, preferably also year over year when seasonality matters. Start with English pages, then US/Canada/UK and device segments. Treat impressions as opportunity evidence and compare CTR at similar positions. Do not average row CTRs or interpret average position as a fixed rank.

The 203-page keyword inventory and 46 researched query candidates are in [the search map](https://github.com/ArshadNawazBaig/calculator/blob/f7b79ba0d13dbbc6166c2d9703311faa950a0f85/docs/research/search/english-page-map.csv) and [query assignments](https://github.com/ArshadNawazBaig/calculator/blob/f7b79ba0d13dbbc6166c2d9703311faa950a0f85/docs/research/search/english-query-map.csv). The three Australian queries have no approved regional landing page. Prioritize actual demand before developing one.

The supplied performance export establishes its own dated observations; it does not prove current sitemap submission, current indexing coverage, account ownership or the effect of an undeployed change. Live account access is still needed for URL Inspection and submission actions. [Google setup guidance](https://developers.google.com/search/docs/monitor-debug/search-console-start).

## Earlier organic-search work

The earlier group covers the existing canonical pages for area, ratio, volume, salary and time duration. They have observed search exposure in the supplied export. Start with the questions those tools actually answer; do not infer a page/query relationship from separate CSV tables or assume that low CTR proves a title defect.

The area, ratio and volume pages received substantive improvements on November 15–17. Keep their current titles stable while gathering data after Google recrawls them. The next discovery changes give salary and time duration persistent homepage links, and consolidate repeated salary guidance. Confirm the exact deployed revision before attributing any traffic change to this work.

For each deployment:

1. Record the revision, deployment date and verified canonical URLs in an ignored `docs/validation/` report. Check the initial HTML for correct titles, descriptions, indexability, working tool links and redirects from former language URLs.
2. Inspect the changed URLs in Search Console and request indexing where needed. Record Google's last-crawl date; publication alone does not establish that Google has processed the changes.
3. Review complete seven-day windows for crawl or usability regressions, then compare matching 28-day periods for the same pages, devices, countries and search type. Read clicks, impressions, CTR and position together. Record when a comparison still overlaps the old version.
4. Export page-filtered queries for the priority pages before choosing the next content task. Improve a missing explanation, measurement example or tool workflow when the query and page reveal a real gap. Keep existing useful URLs and fragment links working.
5. Use a working calculator and its relevant guide as the material for an original demonstration or resource submission. Share only where it is relevant and permitted; outreach or social posts require the owner's instruction. Do not buy ranking links or manufacture visits, reviews or engagement.

Organic search and referral traffic are separate measurements. Search Console measures Google search activity; visitor analytics is needed for total pageviews and referral sources. No rank, viral distribution or traffic deadline is promised by these changes.

## Optional visitor statistics

The prepared option is Cloudflare Web Analytics: page visits and loading performance. It is disabled until the operator adds the actual public site token to `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` and rebuilds the site. Setting up this measurement does not require moving DNS. Create the Finflo site in Cloudflare, choose manual beacon installation, and copy only the site's 32-character token. Do not paste an account API token.

When enabled, the application only loads the beacon on the canonical hostname in an indexable build, and skips visitors who send Do Not Track or Global Privacy Control. The privacy/cookies pages automatically disclose the provider. The component passes no form values, calculation results, selected files or custom calculator events. Cloudflare describes this service as not using cookies or local storage to identify visitors; this is a provider statement, not a general legal-compliance certification. [Setup](https://developers.cloudflare.com/web-analytics/get-started/), [privacy information](https://developers.cloudflare.com/web-analytics/about/), [query-string handling](https://developers.cloudflare.com/web-analytics/faq/).

Before enabling, check the actual provider settings and applicable notice requirements. After deployment verify requests, disclosures, preview-host exclusion and privacy signals in a browser. Clear the variable and rebuild to disable it. There is no paid subscription, advertising service or custom engagement collection configured by this work.

Calculator engagement remains unmeasured. A future engagement specification may count only a fixed calculator identifier and action such as `calculate` or `export`, with no values, results, free text, filenames, coordinates, query strings, user identifiers or persisted tracking identifier. It needs a chosen service and an explicit data/notice review before implementation. Page visits alone cannot establish calculator completion or satisfaction.

## Field Core Web Vitals

Run `npm run audit:field` with a Google Cloud API key for the Chrome UX Report API in the local `CRUX_API_KEY` environment variable. It requests origin-level PHONE and DESKTOP LCP, INP and CLS records and writes `test-results/field-performance.json`. The script does not log the key. Keep API keys out of public environment variables and source control.

Without a key, the script records `requires_api_key`. A 404 response means no matching record from that request; a permission, quota or network error does not establish insufficient traffic. The anonymous PageSpeed request on October 11 returned HTTP 429, so field performance remains unknown. CrUX records contain collection dates and percentiles; interpret those periods instead of substituting lab samples. [CrUX API documentation](https://developer.chrome.com/docs/crux/api).

Lab results remain useful for release regressions. They do not establish real-user p75 values or an SEO outcome.
