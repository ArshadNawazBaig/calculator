import {expect, test} from '@playwright/test';
import {sponsoredOfferUrl, type AdPlacement} from '../../src/lib/advertising';

const placements: AdPlacement[] = ['masthead', 'content', 'after-content', 'footer'];
const sponsor = new URL(sponsoredOfferUrl('content')).origin;
const adHosts = new Set([new URL(sponsor).hostname, 'bauval.org']);

test('public page templates include four separate sponsored links in the initial HTML', async ({request}) => {
  test.setTimeout(90_000);
  const indexable = (await (await request.get('/robots.txt')).text()).includes('Sitemap:');
  for (const path of ['/', '/percent-calculator', '/calculators', '/calculators/students', '/guides',
    '/guides/understanding-mortgage-payments', '/blog', '/time', '/time/stopwatch', '/spin-wheels',
    '/cookies', '/privacy', '/workspace', '/password-generator', '/search?q=loan', '/es/percent-calculator']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect([...html.matchAll(/data-ad-placement="([a-z-]+)"/g)].map(match => match[1]), path)
      .toEqual(indexable ? placements : []);
    expect(html).not.toContain('src="https://bauval.org/');
    expect(html).not.toContain('src="/api/advertising/');
  }
});

test('mobile visitors see four banners without JavaScript or an advertising cookie', async ({browser, baseURL, request}) => {
  test.skip(!(await (await request.get('/robots.txt')).text()).includes('Sitemap:'), 'Sponsored links are published on the indexable build.');
  const context = await browser.newContext({baseURL, javaScriptEnabled: false, viewport: {width: 320, height: 720}});
  try {
    const requests: string[] = [];
    await context.route(url => adHosts.has(url.hostname), route => {
      requests.push(route.request().url());
      return route.abort();
    });
    const page = await context.newPage();
    await page.goto('/percent-calculator');
    const banners = page.locator('[data-ad-placement]');
    await expect(banners).toHaveCount(4);
    for (const [i, placement] of placements.entries()) {
      const link = banners.nth(i).getByRole('link', {name: 'View sponsored offer'});
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', sponsoredOfferUrl(placement));
      await expect(link).toHaveAttribute('rel', /sponsored/);
      const rect = await link.boundingBox();
      expect(rect!.x).toBeGreaterThanOrEqual(0);
      expect(rect!.x + rect!.width).toBeLessThanOrEqual(320);
    }
    await expect(page.getByRole('button', {name: /allow ads|decline ads/i})).toHaveCount(0);
    expect(requests).toEqual([]);
    expect((await context.cookies()).some(cookie => cookie.name === '__Host-finflo-ads')).toBe(false);
  } finally {
    await context.close();
  }
});

test('only a deliberate click opens the sponsored link and no calculator data accompanies it', async ({page, context, request}) => {
  test.skip(!(await (await request.get('/robots.txt')).text()).includes('Sitemap:'), 'Sponsored links are published on the indexable build.');
  const clicks: string[] = [];
  // Fulfill locally so automation never sends an impression or a click to the network.
  await context.route(url => adHosts.has(url.hostname), route => {
    clicks.push(route.request().url());
    return route.fulfill({contentType: 'text/html', body: '<title>Test offer</title>'});
  });
  await context.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', {value: true}));
  await page.goto('/es/percent-calculator?amount=12345#private-result');
  const banners = page.locator('[data-ad-placement]');
  await expect(banners).toHaveCount(4);
  await expect(banners.first().getByRole('link')).toHaveText('Ver oferta patrocinada');
  expect(clicks).toEqual([]);
  const link = banners.nth(1).getByRole('link');
  await expect(link).toHaveAttribute('referrerpolicy', 'strict-origin');
  const popupPromise = page.waitForEvent('popup');
  await link.click();
  const popup = await popupPromise;
  await expect(popup).toHaveTitle('Test offer');
  expect(clicks).toEqual([sponsoredOfferUrl('content')]);
  await popup.close();
});
