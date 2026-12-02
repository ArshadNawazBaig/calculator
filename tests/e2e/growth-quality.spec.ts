import {readFile} from 'node:fs/promises';
import {publishedLocales} from '../../src/lib/i18n/config';
import {test,expect} from '@playwright/test';
import review from '../../docs/research/editorial/copy-review-2026-10-11.json';
import information from '../../src/data/information-content.json';

test('shows the About introduction, social profiles and operator in every published language',async({page})=>{
  const entry=review.entries.find(row=>row.source.startsWith('Finflo is operated by Erush'))!;
  for(const locale of publishedLocales) {
    await page.goto(`${locale==='en'?'':`/${locale}`}/about`);
    const main = page.getByRole('main');
    const translations: Record<string, string> = locale === 'en' ? {} :
      JSON.parse(await readFile(`src/data/locales/content/${locale}.json`, 'utf8'));
    for (const paragraph of information.about.paragraphs) {
      await expect(main.getByText(locale === 'en' ? paragraph : translations[paragraph], {exact: true})).toBeVisible();
    }
    const footer = page.getByRole('contentinfo');
    const socialTitle = await footer.locator('#footer-social-title').innerText();
    const pageTitle = await main.getByRole('heading', {level: 1}).innerText();
    const profiles = main.getByRole('navigation', {name: `${socialTitle} ${pageTitle}`, exact: true});
    for (const platform of ['Facebook', 'Instagram', 'Pinterest', 'Quora']) {
      const name = new RegExp('^' + platform);
      const link = profiles.getByRole('link', {name});
      const footerLink = footer.getByRole('link', {name});
      await expect(link).toHaveAttribute('href', (await footerLink.getAttribute('href'))!);
      await expect(link.locator('svg[aria-hidden="true"] use')).toHaveAttribute('href', new RegExp('#' + platform.toLowerCase() + '$'));
    }
    await expect(main.locator('#erush')).toContainText(locale==='en'?entry.source:entry.translations[locale]);
  }
});

test('keeps analytics inactive and calculator values out of the address',async({page})=>{
  const vendorRequests:string[]=[];
  page.on('request',request=>{if(/cloudflareinsights\.com/.test(request.url()))vendorRequests.push(request.url());});
  await page.goto('/compound-interest-calculator');
  await page.locator('#growth-initial').fill('1234');
  await page.getByRole('button',{name:'Calculate',exact:true}).click();
  await expect(page.locator('.primary-metric dd')).toBeVisible();
  expect(new URL(page.url()).search).toBe('');
  await expect(page.locator('#finflo-web-analytics')).toHaveCount(0);
  expect(vendorRequests).toEqual([]);
  await page.goto('/privacy');
  await expect(page.locator('main')).toContainText('Finflo is hosted on Railway.');
  await expect(page.getByRole('heading',{name:'Page visits and performance',exact:true})).toHaveCount(0);
});

test('shows regional mortgage scope and keeps desktop downloads immediate',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/canadian-mortgage-calculator');
  await expect(page.getByRole('spinbutton',{name:'Amortization period years',exact:true})).toBeVisible();
  await expect(page.locator('main')).toContainText('renewal');
  const pending=page.waitForEvent('download');
  await page.getByRole('button',{name:'CSV',exact:true}).click();
  expect((await pending).suggestedFilename()).toBe('finflo-canadian-mortgage-calculator.csv');
  await expect(page.getByRole('link',{name:'Download file',exact:true})).toBeHidden();
});
