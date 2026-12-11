import {test, expect} from '@playwright/test';

const cases = [
  ['closing-cost', 'buyer-deposit', '10000', '$37,500.00'],
  ['home-sale-proceeds', 'seller-price', '500000', '$207,500.00'],
  ['mortgage-recast', 'recast-lump', '100000', '$1,288.60'],
  ['mortgage-points', 'compare-quoteRate', '6.5', '-$3,200.00'],
  ['mortgage-buydown', 'temporary-loan', '160000', '$810.70'],
  ['paint', 'room-coats', '1', '2'],
  ['wallpaper', 'rolls-spares', '0', '3'],
  ['fence', 'panels-runs-0-length', '32', '7'],
  ['board-foot', 'lumber-boards-0-pieces', '7', '52.8 bf'],
  ['pool-volume', 'capacity-diameter', '18', '9,517.8 US gal'],
];

test.use({viewport: {width: 390, height: 844}});

for (const [name, field, value, result] of cases) {
  test(`${name} has an English guide and recalculates on mobile`, async ({page}) => {
    const slug = name + '-calculator';
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto('/' + slug);
    expect(response?.status()).toBe(200);
    const html = await response!.text();
    expect(html).toContain('id="quick-answer-heading"');
    expect(html).toContain('id="common-questions"');
    expect(html).toContain('"@type":"Article"');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp('/' + slug + '$'));
    await expect(page.getByText('$ (USD)', {exact: true}).first()).toBeVisible();
    if (name === 'pool-volume') {
      await page.locator('#capacity-shape').click();
      await page.getByRole('option', {name: 'Round', exact: true}).click();
      await expect(page.locator('#capacity-width')).toBeHidden();
      await expect(page.locator('#capacity-length')).toBeHidden();
    }
    await page.locator('#' + field).fill(value);
    await page.getByRole('button', {name: 'Calculate', exact: true}).click();
    await expect(page.locator('.calculator-results .eyebrow')).toHaveText('YOUR RESULT');
    await expect(page.locator('.primary-metric dd')).toHaveText(result);
    await expect(page.getByRole('button', {name: 'Save calculation', exact: true})).toBeEnabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    expect(errors).toEqual([]);
  });
}
