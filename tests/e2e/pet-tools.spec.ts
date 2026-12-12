import {expect, test, type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const directory = '/calculators/everyday/pet-care';

async function calculate(page: Page, expected: string) {
  await page.getByRole('button', {name: 'Calculate', exact: true}).click();
  await expect(page.locator('#calculation-summary .primary-metric')).toContainText(expected);
}

test('pet care is filterable on mobile and links directly to accessible first aid', async ({page}) => {
  await page.setViewportSize({width: 375, height: 812});
  await page.goto(directory);
  const cards = page.locator('.directory-grid [data-calculator-card]');
  await expect(cards).toHaveCount(21);
  const filter = page.getByRole('searchbox', {name: 'Filter pet calculators'});
  await filter.fill('kitten age');
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText('Cat Age Calculator');
  await filter.press('Escape');
  await expect(cards).toHaveCount(21);
  await page.getByRole('link', {name: 'Pet first aid quick reference', exact: true}).click();
  await expect(page.locator('#first-aid-title')).toBeInViewport();
  const aid = page.locator('#first-aid');
  await expect(aid.getByRole('link', {name: '(888) 426-4435'})).toHaveAttribute('href', 'tel:+18884264435');
  await aid.getByText('Possible poisoning').click();
  await expect(aid.getByText(/Do not induce vomiting/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const result = await new AxeBuilder({page}).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('emergency help is searchable and readable with scripts disabled', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, javaScriptEnabled: false});
  try {
    const page = await context.newPage();
    await page.goto('/search?q=pet+first+aid');
    const help = page.getByRole('link', {name: 'Pet First Aid Quick Reference', exact: true});
    await expect(help).toHaveAttribute('href', directory + '#first-aid');
    await help.click();
    await expect(page.locator('#first-aid-title')).toBeInViewport();
    await page.locator('#first-aid').getByText('Heavy bleeding').click();
    await expect(page.getByText(/press a clean cloth/)).toBeVisible();
  } finally {
    await context.close();
  }
});

test('switching weight units preserves the age band and selecting a breed updates its range', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/dog-age-calculator');
  await page.locator('#age-years').fill('10');
  await page.locator('#age-adult').fill('50');
  await page.locator('#age-units').click();
  await page.getByRole('option', {name: 'Kilograms (kg)', exact: true}).click();
  expect(Number(await page.locator('#age-adult').inputValue())).toBeCloseTo(22.6796185);
  await calculate(page, '60 years');
  await page.locator('#age-adult').fill('28');
  await calculate(page, '66 years');
  await page.goto('/dog-breed-size-calculator');
  await page.locator('#range-breed').click();
  await page.getByRole('option', {name: 'Golden Retriever', exact: true}).click();
  await calculate(page, '55–75 lb');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test('food cost supports dry weight, cups and cases at editable US dollar prices', async ({page}) => {
  await page.goto('/pet-food-cost-calculator');
  await page.locator('#weight-daily').fill('12');
  await page.locator('#weight-bag').fill('15');
  await page.locator('#weight-price').fill('45');
  await calculate(page, '$2.25');
  await expect(page.locator('#calculation-summary')).toContainText('$821.25');
  await page.locator('[data-mode-choice="cups"]').click();
  await page.locator('#cups-cups').fill('2');
  await page.locator('#cups-grams').fill('113.3980925');
  await page.locator('#cups-bag').fill('10');
  await page.locator('#cups-price').fill('32');
  await calculate(page, '$1.60');
  await page.locator('[data-mode-choice="cans"]').click();
  await page.locator('#cans-cans').fill('1.5');
  await page.locator('#cans-pack').fill('12');
  await page.locator('#cans-price').fill('20');
  await calculate(page, '$2.50');
  await expect(page.locator('#calculation-summary')).toContainText('$75.00');
});
