import {expect, test, type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function choose(page: Page, id: string, label: string) {
  await page.locator('#' + id).click();
  await page.getByRole('option', {name: label, exact: true}).click();
}

test('the existing mortgage form opens each state with its own sale price, rate and tax', async ({page}) => {
  await page.goto('/mortgage-calculator');
  await choose(page, 'mortgage-state', 'California');
  await expect(page).toHaveURL(/\/mortgage\/california$/);
  await expect(page.locator('.calculator-panel #mortgage-price')).toHaveValue('735000');
  await expect(page.locator('#mortgage-rate')).toHaveValue('6.4');
  await expect(page.locator('#calculation-summary .primary-metric')).toContainText('Initial monthly payment');
  await choose(page, 'mortgage-state', 'Florida');
  await expect(page.locator('#mortgage-price')).toHaveValue('375000');
  await expect(page.locator('#mortgage-rate')).toHaveValue('6.5');
  await page.locator('#mortgage-price').fill('400000');
  await choose(page, 'mortgage-county', 'Miami-Dade County');
  await expect(page.locator('#mortgage-price')).toHaveValue('400000');
  await expect(page.locator('#mortgage-taxPercent')).toHaveValue((3744 / 463000 * 100).toFixed(3));
  await choose(page, 'mortgage-taxMethod', 'Known annual tax bill');
  await page.locator('#mortgage-bill').fill('2400');
  await page.locator('#mortgage-downPercent').fill('100');
  await expect(page.locator('#mortgage-pmiPercent')).toHaveCount(0);
  await page.getByRole('button', {name: 'Calculate', exact: true}).click();
  await expect(page.locator('#calculation-summary .primary-metric')).toContainText('$325');
  await page.getByRole('button', {name: 'Save calculation', exact: true}).click();
  await page.goto('/workspace');
  await page.getByRole('link', {name: 'Open calculation', exact: true}).click();
  await expect(page).toHaveURL(/\/mortgage\/florida#saved=/);
  await expect(page.locator('#mortgage-price')).toHaveValue('400000');
});

test('Texas property tax accepts millage or percent and keeps tax mode when changing state', async ({page}) => {
  await page.goto('/mortgage/texas#property-tax');
  await expect(page.locator('#calculator-inputs')).toHaveAttribute('data-mode','property-tax');
  await choose(page, 'property-tax-taxMethod', 'Taxable assessment and local rate');
  await page.locator('#property-tax-taxable').fill('120000');
  await page.locator('#property-tax-localRate').fill('25');
  await choose(page, 'property-tax-taxUnits', 'Percent of taxable value');
  await expect(page.locator('#property-tax-localRate')).toHaveValue('2.5');
  await page.getByRole('button', {name: 'Calculate', exact: true}).click();
  await expect(page.locator('#calculation-summary .primary-metric')).toContainText('$3,000');
  await expect(page.locator('#calculation-summary')).toContainText('$250');
  await choose(page, 'mortgage-state', 'Georgia');
  await expect(page).toHaveURL(/\/mortgage\/georgia#mode-property-tax$/);
  await expect(page.locator('#calculator-inputs')).toHaveAttribute('data-mode','property-tax');
  await page.goto('/mortgage');
  await page.getByRole('searchbox', {name: 'Filter states'}).fill('CA');
  await expect(page.locator('[data-state-directory] [data-calculator-card]')).toHaveCount(1);
  await expect(page.getByRole('link', {name: 'California mortgage and property tax calculator', exact: true})).toBeVisible();
});

test('the shared calculator controls work on mobile for county defaults and health unit changes', async ({page}) => {
  await page.setViewportSize({width: 375, height: 800});
  await page.goto('/mortgage/new-york');
  await choose(page, 'mortgage-county', 'Suffolk County');
  await expect(page.locator('#mortgage-taxPercent-hint')).toContainText('New York statewide');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const a11y = await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  expect(a11y.violations).toEqual([]);
  await page.goto('/bmi-calculator');
  await expect(page.locator('#calculator-inputs input[name="weight"]')).toHaveValue('154.3');
  await page.locator('#calculator-inputs input[name="weight"]').fill('140');
  await page.locator('#calculator-inputs input[name="height"]').fill('66');
  await page.getByRole('button', {name: 'Calculate', exact: true}).click();
  await expect(page.locator('#calculation-summary')).toContainText('22.6');
  await page.locator('#calculator-inputs button[id$="-units"]').click();
  await page.getByRole('option', {name: /Metric/}).click();
  expect(Number(await page.locator('input[name="height"]').inputValue())).toBeCloseTo(167.64);
});

test('state directory cards and county benchmarks are readable before hydration', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, javaScriptEnabled: false, viewport: {width: 320, height: 680}});
  try {
    const page = await context.newPage();
    await page.goto('/mortgage');
    await expect(page.locator('[data-state-directory] [data-calculator-card]')).toHaveCount(50);
    await page.getByRole('link', {name: 'Texas mortgage and property tax calculator', exact: true}).click();
    await expect(page.locator('#calculation-summary .primary-metric')).toContainText('Initial monthly payment');
    await expect(page.locator('[data-county-benchmarks]')).toContainText('Harris County');
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(data => JSON.parse(data));
    expect(schemas).toContainEqual(expect.objectContaining({'@type': 'WebApplication', url: 'https://finflo.org/mortgage/texas'}));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.goto('/search?q=Florida+mortgage+calculator+with+PMI');
    await expect(page.getByRole('link', {name: 'Florida mortgage and property tax calculator', exact: true})).toHaveAttribute('href','/mortgage/florida');
    expect((await page.goto('/mortgage/unknown-state'))?.status()).toBe(404);
  } finally {await context.close();}
});
