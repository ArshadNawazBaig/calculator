import {readFile} from 'node:fs/promises';
import {localizedPath, publishedLocales} from '../../src/lib/i18n/config';
import {test,expect} from '@playwright/test';
import information from '../../src/data/information-content.json';

test('shows the About introduction, academic team, social profiles and operator in every published language',async({page})=>{
  const {about} = information;
  const operator = about.sections.find(section => section.id === 'erush')!;
  for(const locale of publishedLocales) {
    await page.goto(localizedPath('/about', locale));
    const main = page.getByRole('main');
    const translations: Record<string, string> = locale === 'en' ? {} :
      JSON.parse(await readFile(`src/data/locales/content/${locale}.json`, 'utf8'));
    const t = (source: string) => locale === 'en' ? source : translations[source];
    for (const paragraph of about.paragraphs) {
      await expect(main.getByText(t(paragraph), {exact: true})).toBeVisible();
    }
    const team = main.getByRole('region', {name: t(about.team.title), exact: true});
    await expect(team.getByText(t(about.team.description), {exact: true})).toBeVisible();
    await expect(team.getByRole('listitem')).toHaveCount(5);
    for (const member of about.team.members) {
      const profile = team.getByRole('listitem').filter({has: page.getByRole('heading', {name: t(member.heading), exact: true})});
      await expect(profile.getByText(t(member.title), {exact: true})).toBeVisible();
      await expect(profile.getByText(t(member.description), {exact: true})).toBeVisible();
      await expect(profile.getByRole('link', {name: `${t('KIU faculty profile')} (${t(member.heading)})`})).toHaveAttribute('href', member.href);
    }
    await expect(main.getByRole('link', {name: t('See the planter example')})).toHaveAttribute('href', localizedPath('/volume-calculator#tapered-planter', locale));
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
    await expect(main.locator('#erush')).toContainText(t(operator.paragraphs[0]));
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
