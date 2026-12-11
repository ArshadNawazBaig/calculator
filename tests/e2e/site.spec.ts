import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import catalog from '../../src/data/catalog.json';
import {spinWheels} from '../../src/lib/spin-wheels/catalog';
import {timeTools} from '../../src/lib/time/tools';
test('homepage links and search',async({page})=>{await page.goto('/');await expect(page.getByRole('heading',{level:1})).toHaveText('Find your answer.');await page.getByRole('combobox',{name:'Search calculators'}).fill('mortgage');await page.getByRole('button',{name:'Search',exact:true}).click();await expect(page).toHaveURL(/search\?q=mortgage/);await expect(page.getByRole('link',{name:'Mortgage Calculator',exact:true})).toBeVisible();await page.goto('/search?q=zzzz-no-match');await expect(page.getByRole('heading',{name:'No matching calculators'})).toBeVisible();});
test('homepage category filters and keyboard search',async({page})=>{
  await page.goto('/');const input=page.getByRole('combobox',{name:'Search calculators'});
  const filters=page.getByRole('group',{name:'Filter featured calculators'});
  await expect(filters.getByRole('button',{name:'All tools',exact:true})).toBeEnabled();
  await expect(page.locator('#featured-calculators [data-calculator-card]')).toHaveCount(catalog.length+spinWheels.length+timeTools.length);
  const section=page.locator('section[aria-labelledby="featured-title"]');
  await expect(section.getByRole('link',{name:'View all calculators',exact:true})).toHaveAttribute('href','/calculators');
  await page.keyboard.press('/');await expect(input).toBeFocused();await input.fill('bmi');await page.keyboard.press('/');await expect(input).toHaveValue('bmi/');
  const categories=[['Finance','finance','/calculators/finance'],['Health','health','/calculators/health'],['Math','math','/calculators/math'],['Everyday','everyday','/calculators/everyday'],['Spin wheels','spin-wheels','/spin-wheels'],['Time & clocks','time','/time']] as const;
  for(const [label,category] of categories){
    const expected=category==='spin-wheels'?spinWheels.map(tool=>tool.slug):category==='time'?timeTools.map(tool=>tool.slug):catalog.filter(tool=>tool.category===category).map(tool=>tool.slug);
    const group=page.locator(`[data-featured-group="${category}"]`);
    await expect(group).toHaveAttribute('aria-label',label);
    await expect(group.locator('[data-calculator-card]')).toHaveCount(expected.length);
    const subcategories=category==='spin-wheels'?['Random pickers']:category==='time'?['Time & clocks']:[...new Set(catalog.filter(tool=>tool.category===category).map(tool=>tool.subcategory))];
    await expect(group.locator('[data-featured-subcategory]')).toHaveCount(subcategories.length);
    for(const subcategory of subcategories){
      const subgroup=group.locator(`[data-featured-subcategory="${subcategory}"]`);
      await expect(subgroup.getByRole('heading',{name:subcategory,level:3,exact:true})).toBeVisible();
      const slugs=category==='spin-wheels'?spinWheels.map(tool=>tool.slug):category==='time'?timeTools.map(tool=>tool.slug):catalog.filter(tool=>tool.category===category&&tool.subcategory===subcategory).map(tool=>tool.slug);
      const cards=subgroup.locator('[data-calculator-card]');await expect(cards).toHaveCount(slugs.length);
      expect((await cards.evaluateAll(elements=>elements.map(element=>element.getAttribute('data-calculator-card')))).sort()).toEqual([...slugs].sort());
    }
  }
  for(const [label,category,href] of categories){
    await filters.getByRole('button',{name:label,exact:true}).click();await expect(filters.getByRole('button',{name:label,exact:true})).toHaveAttribute('aria-pressed','true');
    const expected=category==='spin-wheels'?spinWheels.map(tool=>tool.slug):category==='time'?timeTools.map(tool=>tool.slug):catalog.filter(tool=>tool.category===category).map(tool=>tool.slug);
    const cards=page.locator('#featured-calculators [data-calculator-card]');
    await expect(cards).toHaveCount(expected.length);await expect(page.locator(`#featured-calculators article:not([data-category="${category}"])`)).toHaveCount(0);
    expect((await cards.evaluateAll(elements=>elements.map(element=>element.getAttribute('data-calculator-card')))).sort()).toEqual([...expected].sort());
    await expect(section.getByRole('link',{name:category==='spin-wheels'?'Explore spin wheels':category==='time'?'Explore time tools':'View all calculators',exact:true})).toHaveAttribute('href',href);
  }
  await filters.getByRole('button',{name:'Health',exact:true}).click();await input.fill('mortgage');await page.getByRole('button',{name:'Search',exact:true}).click();await expect(page).toHaveURL(/category=health/);await expect(page.getByRole('heading',{name:'No matching calculators'})).toBeVisible();
  await page.getByRole('link',{name:'Search all categories'}).click();await expect(page.getByRole('link',{name:'Mortgage Calculator',exact:true})).toBeVisible();
  await page.goto('/');await page.locator('#featured-calculators').getByRole('link',{name:'Mortgage calculator',exact:true}).click();await expect(page).toHaveURL(/mortgage-calculator/);await expect(page.getByRole('region',{name:'Interactive calculator'})).toBeVisible();
});
test('tool calculation, reset, CSV export, and ignored unknown',async({page})=>{await page.goto('/investment-calculator');await expect(page.getByRole('spinbutton',{name:'Future value $',exact:true})).toHaveCount(0);await page.getByRole('spinbutton',{name:'Present value $',exact:true}).fill('1000');await page.getByRole('spinbutton',{name:'Periodic contribution $',exact:true}).fill('100');await page.getByRole('spinbutton',{name:'Annual effective return %',exact:true}).fill('10');await page.locator('#tvm-years').fill('3');await page.getByRole('button',{name:/Periods per year/}).click();await page.getByRole('option',{name:'Annually',exact:true}).click();await page.getByRole('button',{name:'Calculate',exact:true}).click();await expect(page.locator('.primary-metric dd')).toHaveText('$1,662.00');const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'CSV',exact:true}).click();expect((await downloadPromise).suggestedFilename()).toBe('finflo-investment-calculator.csv');await page.getByRole('button',{name:'Reset',exact:true}).click();await expect(page.getByRole('heading',{name:'Your answer starts here'})).toBeVisible();});
test('GFR alternate units and local calculation offline',async({page,context})=>{await page.goto('/gfr-calculator');await page.getByRole('button',{name:/Creatinine unit/}).click();await page.getByRole('option',{name:'µmol/L',exact:true}).click();await page.locator('#adult-creatinine').fill('88.4');await page.getByRole('button',{name:'Calculate',exact:true}).click();await expect(page.locator('.primary-metric dd')).toHaveText('91.69 mL/min/1.73 m²');await context.setOffline(true);await expect(page.getByRole('status').filter({hasText:'You’re offline'})).toBeVisible();await page.locator('#adult-creatinine').fill('176.8');await page.getByRole('button',{name:'Calculate',exact:true}).click();await expect(page.locator('.primary-metric dd')).toContainText('39.9');await context.setOffline(false);});
test('accessible mobile navigation',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/');await page.getByRole('button',{name:'Open navigation'}).click();await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toBeVisible();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Time & clocks',exact:true}).click();await expect(page).toHaveURL(/\/time$/);await expect(page.getByRole('button',{name:'Open navigation'})).toBeVisible();});
for(const width of [390,768,1366,1920])test(`no horizontal overflow at ${width}px`,async({page})=>{await page.setViewportSize({width,height:900});for(const path of ['/','/mortgage-calculator','/calculators','/ip-subnet-calculator']){await page.goto(path);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),path).toBe(true);}});
for(const path of ['/','/mortgage-calculator','/bmi-calculator','/calculators','/contact'])test(`accessibility ${path}`,async({page})=>{await page.goto(path);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(result.violations).toEqual([]);});
test('404, canonical, indexing, and structured data',async({page,request})=>{expect((await request.get('/this-tool-does-not-exist')).status()).toBe(404);const response=await page.goto('/mortgage-calculator');expect(response?.status()).toBe(200);await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://finflo.org/mortgage-calculator');await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',process.env.TEST_INDEXABLE==='true'?'index, follow':'noindex, follow');const schemas=await page.locator('script[type="application/ld+json"]').allTextContents();expect(schemas.map(s=>JSON.parse(s)['@type'])).toEqual(['Article','WebApplication','BreadcrumbList']);expect(JSON.parse(schemas[0]).about['@id']).toBe('https://finflo.org/mortgage-calculator#calculator');expect((await request.get('/favicon.ico')).status()).toBe(200);const redirect=await request.get('/percentage-calculator',{maxRedirects:0});expect(redirect.status()).toBe(308);});

test('new logo and sharing assets load across page templates',async({page,request})=>{
  for(const [path,asset] of [['/','/og.png'],['/mortgage-calculator','/illustrations/calculators/mortgage-calculator-social.jpg'],['/bmi-calculator','/illustrations/calculators/bmi-calculator-social.jpg']]){
    await page.goto(path);
    const logo = page.locator('header .logo img:visible');
    await expect(logo).toHaveAttribute('loading', 'eager');
    await expect(page.locator('footer .logo img')).toHaveAttribute('loading', 'lazy');
    await expect.poll(() => logo.evaluate(img => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0)).toBe(true);
    const source = new URL(await logo.evaluate(img => (img as HTMLImageElement).currentSrc));
    expect(source.pathname).toBe('/_next/image');
    expect(source.searchParams.get('url')).toBe('/finflo-logo-dark.webp');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content','https://finflo.org'+asset);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content','https://finflo.org'+asset);
    expect((await request.get(asset)).ok()).toBe(true);
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href','/apple-touch-icon.png');
  }
  for(const asset of ['/finflo-logo-light.webp','/finflo-logo-dark.webp','/favicon.ico','/favicon-16x16.png','/favicon-32x32.png','/apple-touch-icon.png','/icon-192.png','/icon-512.png','/site.webmanifest','/og.png'])expect((await request.get(asset)).status(),asset).toBe(200);
});
