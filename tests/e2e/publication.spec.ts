import {test, expect} from '@playwright/test';

test.use({locale: 'fr-FR'});

test('old prefixes redirect to English even when the browser requests another language', async ({request}) => {
  for (const prefix of ['en','es','fr','de','pt','ar','hi','tl']) {
    for (const path of ['', '/math-calculator?q=a%2Bb&q=c']) {
      const response = await request.get('/' + prefix + path, {maxRedirects: 0, headers: {'Accept-Language': 'fr'}});
      expect(response.status()).toBe(308);
      expect(new URL(response.headers().location, response.url()).pathname + new URL(response.headers().location, response.url()).search).toBe(path || '/');
    }
  }
  for (const path of ['/sitemap-en.xml', '/sitemap-hi.xml', '/sitemaps/sitemap/fr.xml']) {
    const response = await request.get(path, {maxRedirects: 0});
    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location, response.url()).pathname).toBe('/sitemap.xml');
  }
  const home = await request.get('/', {headers: {'Accept-Language': 'ar'}});
  expect(await home.text()).toContain('lang="en"');
  expect((await request.get('/tl/this-calculator-does-not-exist')).status()).toBe(404);
});

test('translated bookmarks preserve queries, mode fragments, and browser preferences',async({page})=>{
  await page.goto('/loan-calculator');
  await page.evaluate(()=>localStorage.setItem('finflo.preferences.v1',JSON.stringify({country:'CA',currency:'CAD'})));
  await page.goto('/tl/loan-calculator?source=bookmark#mode-deferred');
  const url=new URL(page.url());
  expect(url.pathname+url.search+url.hash).toBe('/loan-calculator?source=bookmark#mode-deferred');
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await expect(page.locator('#deferred-principal')).toBeVisible();
  await expect(page.locator('#calculator-currency')).toContainText('CAD');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('finflo.preferences.v1')!))).toEqual({country:'CA',currency:'CAD'});
});

test('saved calculations reopen from old translated bookmarks',async({page})=>{
  await page.goto('/loan-calculator');
  await page.locator('#loan-principal').fill('1200');
  await page.locator('#loan-rate').fill('0');
  await page.locator('#loan-years').fill('1');
  await page.getByRole('button',{name:'Calculate',exact:true}).click();
  await page.getByLabel('Calculation name',{exact:true}).fill('Existing saved loan');
  await page.getByRole('button',{name:'Save calculation',exact:true}).click();
  await expect(page.getByText('Calculation saved on this device.',{exact:true})).toBeVisible();
  await page.goto('/tl/workspace');
  await expect(page.getByRole('heading',{name:'Existing saved loan',exact:true})).toBeVisible();
  const href=await page.getByRole('link',{name:'Open calculation',exact:true}).getAttribute('href');
  expect(href).toMatch(/^\/loan-calculator#saved=/);
  await page.goto('/hi' + href!);
  await expect(page.locator('#loan-principal')).toHaveValue('1200');
  await expect(page.getByText('Saved inputs restored. Select Calculate for an updated result.',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Calculate',exact:true}).click();
  await expect(page.locator('.primary-metric dd')).toContainText('100.00');
});

test('publishes English links and one canonical sitemap',async({page,request})=>{
  await page.goto('/');
  const header=page.getByRole('banner');
  await expect(header.getByRole('button',{name:'Appearance'})).toBeVisible();
  await expect(header.getByRole('button',{name:/country|region|currency/i})).toHaveCount(0);
  await expect(page.locator('link[hreflang], a[hreflang]')).toHaveCount(0);
  await page.goto('/age-calculator');
  await page.getByRole('button', {name: 'Open calendar Date of birth', exact: true}).click();
  await expect(page.getByRole('grid', {name: 'June 1995'})).toBeVisible();
  const response=await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const xml=await response.text();
  expect(xml).toContain('<loc>https://finflo.org/mortgage-calculator</loc>');
  expect(xml).toContain('<loc>https://finflo.org/guides/comparing-discounts-and-percentage-changes</loc>');
  expect(xml).not.toMatch(/hreflang|<sitemap>|<loc>https:\/\/finflo\.org\/(?:en|es|fr|de|pt|ar|hi|tl)(?:\/|<)/);
});

test('privacy and cookie notices match the ad-free pages', async ({page, baseURL}) => {
  const origin = new URL(baseURL!).origin;
  const externalLoads: string[] = [];
  page.on('request', request => {
    if (!['script', 'document'].includes(request.resourceType())) return;
    const url = new URL(request.url());
    if (url.origin !== origin && url.href !== 'https://static.cloudflareinsights.com/beacon.min.js') {
      externalLoads.push(url.href);
    }
  });
  for (const path of ['/privacy', '/cookies', '/credit-card-calculator', '/search?q=loan', '/this-calculator-does-not-exist']) {
    await page.goto(path);
    if (path === '/privacy' || path === '/cookies') {
      await expect(page.locator('main')).toContainText('Finflo is ad-free and uses no advertising cookies.');
    }
  }
  expect(externalLoads).toEqual([]);
});
