import {expect, test} from '@playwright/test';

test('serves consistent page headers while allowing public social images', async ({request}) => {
  for (const [path, status] of [
    ['/area-calculator', 200],
    ['/fr/mortgage-calculator', 308],
    ['/401K-calculator', 308],
    ['/calculator-response-header-404', 404],
  ] as const) {
    const response = await request.get(path, {maxRedirects: 0});
    expect(response.status(), path).toBe(status);
    const headers = response.headers();
    expect(headers['content-security-policy'], path).toContain("frame-ancestors 'none'");
    expect(headers['x-frame-options'], path).toBe('DENY');
    expect(headers['cross-origin-opener-policy'], path).toBe('same-origin');
    expect(headers['cross-origin-resource-policy'], path).toBe('same-origin');
  }
  // The proxy sends legacy redirects before it renders a document.
  const legacy = await request.get('/en/mortgage-calculator', {maxRedirects: 0});
  expect(legacy.status()).toBe(308);
  expect(new URL(legacy.headers().location, legacy.url()).pathname).toBe('/mortgage-calculator');
  const canonical = await request.get('/en/mortgage-calculator');
  expect(canonical.ok()).toBe(true);
  expect(canonical.headers()['x-frame-options']).toBe('DENY');
  for (const path of ['/og.png', '/illustrations/calculators/mortgage-calculator-social.jpg']) {
    const image = await request.get(path);
    expect(image.ok(), path).toBe(true);
    expect(image.headers()['cross-origin-resource-policy'], path).toBe('cross-origin');
  }
});

test('hydrates the mortgage schedule under the page security policy', async ({page}) => {
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', event => {
      document.documentElement.dataset.blockedDirective = event.effectiveDirective;
    });
  });
  await page.goto('/mortgage-calculator');
  const table = page.locator('#calculation-table');
  await table.getByRole('button', {name: 'Show all 360 payments'}).click();
  await expect(table.locator('tbody tr')).toHaveCount(360);
  await expect(page.locator('[data-page-hero] a[href="/about#erush"]')).toHaveText('Erush, CFO');
  await expect(page.locator('html')).not.toHaveAttribute('data-blocked-directive', /.+/);
});
