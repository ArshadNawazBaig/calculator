import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import explanations from '../../src/data/explanations.json';
import demoCopy from '../../src/data/learning-demos.json';

test.beforeEach(async ({page})=>{
  await page.route('https://pagead2.googlesyndication.com/**',route=>route.abort());
});

test('compares recalculated scenarios, marks edited inputs, and clears across modes',async ({page})=>{
  await page.goto('/percent-calculator',{waitUntil:'domcontentloaded'});
  await page.locator('#of-percent').fill('20');
  await page.locator('#of-value').fill('200');
  await page.locator('[data-calculator-submit]').click();
  const panel=page.locator('[data-scenario-comparison]');
  await panel.getByRole('button',{name:explanations.pin,exact:true}).click();
  await page.locator('#of-value').fill('300');
  await expect(panel.getByRole('status')).toHaveText(explanations.recalculate);
  await expect(panel.locator('table')).toHaveCount(0);
  await page.locator('[data-calculator-submit]').click();
  await expect(panel.locator('table').first().locator('tbody tr')).toContainText(['40','60','+20'].join(''));
  const inputs=panel.locator('table').last();
  await expect(inputs).toContainText('Number');
  await expect(inputs).toContainText('200');
  await expect(inputs).toContainText('300');
  await page.goto('/percent-calculator#mode-base',{waitUntil:'domcontentloaded'});
  await expect(page.locator('#base-part')).toBeVisible();
  await expect(page.locator('[data-scenario-comparison]')).toHaveCount(0);
});

test('the homepage percentage demonstration responds to keyboard input',async ({page})=>{
  await page.goto('/',{waitUntil:'domcontentloaded'});
  const slider=page.getByRole('slider',{name:demoCopy.rate});
  await expect(page.locator('output').last()).toHaveText('96');
  await expect(slider).toBeEnabled();
  await slider.focus();
  await slider.press('End');
  await expect(slider).toHaveValue('50');
  await expect(page.locator('output').last()).toHaveText('75');
});

test('the percentage demonstration waits for its calculation handler on a slow connection',async ({page})=>{
  let releaseScripts!:()=>void;
  const scriptsReady=new Promise<void>(resolve=>{releaseScripts=resolve;});
  await page.route('**/_next/static/**/*.js',async route=>{
    await scriptsReady;
    await route.continue();
  });
  const navigation=page.goto('/',{waitUntil:'domcontentloaded'});
  const slider=page.locator('#percentage-demo-rate');
  try{
    await expect(slider).toBeVisible();
    await expect(slider).toBeDisabled();
    await expect(slider).toHaveValue('20');
    await expect(page.locator('output[for="percentage-demo-rate"]').last()).toHaveText('96');
  }finally{releaseScripts();}
  await navigation;
  await expect(slider).toBeEnabled();
  await slider.focus();
  await slider.press('End');
  await expect(slider).toHaveValue('50');
  await expect(page.locator('output[for="percentage-demo-rate"]').last()).toHaveText('75');
});

test('explains incompatible units instead of showing a misleading numerical difference',async ({page})=>{
  await page.goto('/area-calculator',{waitUntil:'domcontentloaded'});
  await page.locator('[data-calculator-submit]').click();
  const panel=page.locator('[data-scenario-comparison]');
  await panel.getByRole('button',{name:explanations.pin,exact:true}).click();
  await page.locator('#rectangle-outputUnit').scrollIntoViewIfNeeded();
  await page.locator('#rectangle-outputUnit').click();
  await page.getByRole('option',{name:'Square centimeters',exact:true}).click();
  await page.locator('[data-calculator-submit]').click();
  await expect(panel.getByRole('status')).toHaveText(explanations.incompatible);
  await expect(panel.locator('table')).toHaveCount(1);
  await expect(panel.locator('table')).toContainText('Square centimeters');
});

test('publishes guidance for the age calculator',async ({page})=>{
  await page.goto(`/age-calculator`,{waitUntil:'domcontentloaded'});
  const insight=page.locator('[data-calculator-insight]');
  await expect(insight).toContainText(explanations.insight);

});

test('new explanatory tables fit small screens, and expose accessible structure',async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  for(const path of ['/time/asia-karachi','/calculators/math/statistics','/spin-wheels/yes-or-no-wheel','/guides/understanding-mortgage-payments']){
    await page.goto(path,{waitUntil:'domcontentloaded'});
    await expect(page.locator('main table').last()).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),path).toBe(true);
  }
  const accessibility=await new AxeBuilder({page}).include('[data-guide-illustration]').analyze();
  expect(accessibility.violations).toEqual([]);
});

test('sitemap exposes policy, guide, and subcategory links',async ({page})=>{
  await page.goto('/sitemap',{waitUntil:'domcontentloaded'});
  const index=page.locator('[data-sitemap-index]');
  await expect(index.locator('a[href="/privacy"]')).toHaveCount(1);
  await expect(index.locator('a[href="/guides/understanding-mortgage-payments"]')).toHaveCount(1);
  await expect(index.locator('a[href="/calculators/math/statistics"]')).toHaveCount(1);
});
