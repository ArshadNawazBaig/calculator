import {expect, test} from '@playwright/test';

test('back to top stays reachable and keeps the current link', async ({page}) => {
  for (const [width, path, label] of [
    [1280, '/percent-calculator', 'Back to top'],
    [320, '/ar/percent-calculator', 'العودة إلى أعلى الصفحة'],
  ] as const) {
    await page.setViewportSize({width, height: 720});
    await page.emulateMedia({reducedMotion: width === 320 ? 'reduce' : 'no-preference'});
    await page.goto(path);
    const arrow = page.getByRole('button', {name: label, exact: true});
    await expect(arrow).toHaveCount(0);

    await page.goto(path + '#how-it-works');
    await expect(arrow).toBeInViewport({ratio: 1});
    const middle = (await arrow.boundingBox())!;
    await page.evaluate(() => window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}));
    const bottom = (await arrow.boundingBox())!;
    expect(Math.abs(bottom.y - middle.y)).toBeLessThan(1);
    expect(bottom.width).toBeGreaterThanOrEqual(44);
    expect(bottom.height).toBeGreaterThanOrEqual(44);
    const viewport = await page.evaluate(() => ({rtl: document.dir === 'rtl', width: document.documentElement.clientWidth}));
    expect(viewport.rtl ? bottom.x : viewport.width - bottom.x - bottom.width).toBeLessThanOrEqual(24);

    await arrow.focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator('.site-header .logo')).toBeFocused();
    await expect(arrow).toHaveCount(0);
    await expect(page).toHaveURL(path + '#how-it-works');
  }
});
