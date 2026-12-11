import {test, expect} from '@playwright/test';

test('preloads the Manrope subset and displays it on the homepage', async ({page}) => {
  const variable = '--font-site';

  await page.goto('/');
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(1);
  await page.evaluate(()=>document.fonts.ready);
  // next/font/local generates its own family names. Check the configured
  // family and its loaded face, rather than the original font name.
  const font = await page.evaluate(variable => {
    const first = (value: string) => value.split(',')[0].trim().replaceAll('"', '').replaceAll("'", '');
    const expected = first(getComputedStyle(document.documentElement).getPropertyValue(variable));
    return {expected, actual: first(getComputedStyle(document.body).fontFamily), loaded: [...document.fonts].some(face => first(face.family) === expected && face.status === 'loaded')};
  }, variable);
  expect(font.expected).not.toBe('');
  expect(font.actual).toBe(font.expected);
  expect(font.loaded).toBe(true);
});

test('compound interest opens with savings growth and retains rate conversion', async ({page}) => {
  await page.goto('/compound-interest-calculator');
  await expect(page.locator('#growth-initial')).toBeVisible();
  await page.locator('#growth-initial').fill('10000');
  await page.locator('#growth-contribution').fill('0');
  await page.locator('#growth-rate').fill('0');
  await page.locator('#growth-years').fill('10');
  await page.getByRole('button',{name:'Calculate',exact:true}).click();
  await expect(page.locator('.primary-metric dd')).toHaveText('$10,000.00');
  await expect(page.locator('#related-guides a')).toHaveAttribute('href','/guides/compound-interest-and-contributions');
  await page.locator('#calculation-mode').getByRole('button',{name:'Equivalent interest rate',exact:true}).click();
  await expect(page.locator('#equivalent-rate')).toBeVisible();
  await page.getByRole('button',{name:'Calculate',exact:true}).click();
  await expect(page.locator('.primary-metric dd')).toHaveText('6.17%');
});

test('English homepage and guide expose consistent identity and authorship', async ({page}) => {
  await page.goto('/');
  const homeTitle = 'Finflo Calculator | Free Finance, Health, Math & Everyday Calculators';
  await expect(page).toHaveTitle(homeTitle);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', homeTitle);
  const schemas=await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(schemas.map(value=>JSON.parse(value)['@type'])).toEqual(['WebSite','Organization']);
  expect(JSON.parse(schemas[0])).toMatchObject({
    '@id': 'https://finflo.org/#website',
    name: 'Finflo Calculator', alternateName: 'Finflo', url: 'https://finflo.org',
  });
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Finflo Calculator');
  await expect(page.locator('[data-search-hero]').getByText('Finflo Calculator', {exact: true})).toBeVisible();
  await expect(page.locator('.footer-bottom')).toContainText('Finflo Calculator');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://finflo.org');
  await page.goto('/factor-calculator');
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Finflo Calculator');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://finflo.org/factor-calculator');
  await page.goto('/guides/understanding-mortgage-payments');
  await expect(page.locator('.editorial-note')).toContainText('Prepared by Finflo');
  const article=await page.locator('script[type="application/ld+json"]').allTextContents();
  const data=article.map(value=>JSON.parse(value)).find(value=>value['@type']==='Article');
  expect(data.author.name).toBe('Finflo');
  expect(data.headline).toBe(await page.locator('h1').innerText());
  await page.goto('/about');
  await expect(page).toHaveTitle('About Finflo');
  await page.goto('/methodology');
  await expect(page).toHaveTitle('Our methodology');
});
