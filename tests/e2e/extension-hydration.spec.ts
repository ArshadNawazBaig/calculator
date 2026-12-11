import {test,expect} from '@playwright/test';

// Run against `next dev` to exercise React's attribute mismatch diagnostics.
test("extension body attributes do not interrupt hydration",async({page})=>{
  const hydrationErrors:string[]=[];
  const pageErrors:string[]=[];
  page.on('console',message=>{
    if(message.type()==='error'&&/hydrated|hydration|didn't match/i.test(message.text()))hydrationErrors.push(message.text());
  });
  page.on('pageerror',error=>pageErrors.push(error.message));
  await page.addInitScript(()=>{
    const install=()=>{
      if(!document.body)return false;
      document.body.setAttribute('data-new-gr-c-s-check-loaded','14.1336.0');
      document.body.setAttribute('data-gr-ext-installed','');
      return true;
    };
    if(!install()){
      const observer=new MutationObserver(()=>{if(install())observer.disconnect();});
      observer.observe(document,{childList:true,subtree:true});
    }
  });
  await page.goto(`/calculators`);
  await expect(page.locator('body')).toHaveAttribute('data-new-gr-c-s-check-loaded','14.1336.0');
  await expect(page.locator('body')).toHaveAttribute('data-gr-ext-installed','');
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  const preferences=page.getByRole('button',{name:'Country and currency'});
  await preferences.click();
  const dialog=page.getByRole('dialog');
  await expect(dialog.locator('#preferred-country')).toBeVisible();
  await expect(dialog.locator('#preferred-currency')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(preferences).toBeFocused();
  expect(hydrationErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
