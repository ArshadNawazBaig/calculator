import {test, expect} from '@playwright/test';

test('mobile calculator shortcuts cross the full table and return keyboard focus to inputs', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/loan-calculator');
  const nav = page.getByRole('navigation', {name: 'On this page'});
  await expect(page.getByRole('navigation', {name: 'In this guide'})).toBeVisible();
  await expect(page.locator('#calculation-table tbody tr')).toHaveCount(360);
  await nav.getByRole('link', {name: 'How it works'}).click();
  await expect(page.locator('#how-it-works')).toBeFocused();
  expect((await nav.boundingBox())!.y).toBe(0);
  expect((await page.locator('#how-it-works').boundingBox())!.y).toBeGreaterThan((await nav.boundingBox())!.height);
  await nav.getByRole('link', {name: 'Your inputs'}).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#calculator-inputs')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#calculator-inputs [data-input-guide] summary')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#loan-principal')).toBeFocused();
  await page.locator('#loan-principal').fill('1200');
  await page.locator('#loan-rate').fill('0');
  await page.locator('#loan-years').fill('1');
  await nav.getByRole('link', {name: 'Results', exact: true}).click();
  await expect(page.locator('#calculation-summary')).toBeFocused();
  await expect(page.locator('#calculation-summary .stale-note')).toBeInViewport();
  await nav.getByRole('link', {name: 'Your inputs'}).click();
  await page.getByRole('button', {name: 'Calculate', exact: true}).click();
  await expect(page.locator('.primary-metric dd')).toHaveText('$100.00');
  await expect(page.locator('.primary-metric dd')).toBeInViewport();
  await expect(page.locator('#calculation-table tbody tr')).toHaveCount(12);
  await page.emulateMedia({media: 'print'});
  await expect(nav).toBeHidden();
  await expect(page.locator('#calculation-table tbody tr').last()).toBeVisible();
});

test('directory categories open their pages and remain reachable after a long scroll', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  const nav = page.getByRole('navigation', {name: 'Browse by category'});
  for (const path of ['/calculators/students', '/calculators/everyday/pet-care', '/calculators/finance', '/calculators/health', '/calculators/math', '/calculators/everyday', '/time', '/spin-wheels']) {
    await page.goto('/calculators');
    await nav.locator(`a[href="${path}"]`).click();
    await expect(page).toHaveURL(new RegExp(path + '$'));
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();
    if (path.startsWith('/calculators/')) await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', path);
  }
  await page.goto('/calculators/everyday');
  await page.evaluate(() => window.scrollTo(0, 1200));
  expect((await nav.boundingBox())!.y).toBe(0);
  await nav.getByRole('link', {name: /Finance/}).click();
  await expect(page).toHaveURL(/\/calculators\/finance$/);
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Financial calculators');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('category choices fit the page and leave no option alone on a row', async ({page}) => {
  const filters = page.getByRole('group', {name: 'Filter featured calculators'});
  const directory = page.getByRole('navigation', {name: 'Browse by category'});
  for (const [path, group] of [['/', filters], ['/calculators', directory]] as const) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({width, height: 844});
      const layout = await group.evaluate(root => {
        const rows = new Map<number, number>();
        const bounds = root.getBoundingClientRect();
        const controls = Array.from(root.querySelectorAll('button, a'));
        const fits = controls.every(control => {
          const rect = control.getBoundingClientRect();
          rows.set(rect.top, (rows.get(rect.top) ?? 0) + 1);
          return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1
            && rect.height >= 44 && control.scrollWidth <= control.clientWidth + 1;
        });
        return {fits, rows: [...rows.values()]};
      });
      expect(layout.fits, path + ' at ' + width).toBe(true);
      expect(layout.rows).toEqual(width <= 720 ? [4, 4] : [8]);
    }
  }
});

test('homepage filter counts match the results and a nested directory highlights its parent', async ({page}) => {
  await page.goto('/');
  const filters = page.getByRole('group', {name: 'Filter featured calculators'});
  for (const name of ['Finance', 'All tools']) {
    const button = filters.getByRole('button', {name, exact: true});
    await expect(button).toBeEnabled();
    await button.focus();
    await page.keyboard.press('Space');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(button).toHaveAccessibleDescription(`${await page.locator('#featured-calculators [data-calculator-card]').count()} tools`);
  }
  await page.goto('/calculators/finance/retirement');
  const selected = page.locator('[data-category-navigation] [aria-current]');
  await expect(selected).toHaveAttribute('aria-current', 'location');
  await expect(selected).toHaveAttribute('href', '/calculators/finance');
});
