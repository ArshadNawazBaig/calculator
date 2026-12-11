import {expect, test} from '@playwright/test';

for (const path of ['/', '/ar/about']) {
  test(`logo scrolling loops and pauses for keyboard navigation on ${path}`, async ({page}) => {
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await page.goto(`${path}#publisher-listings-title`);
    const section = page.locator('section[aria-labelledby="publisher-listings-title"]');
    const viewport = section.locator('#publisher-logos');
    const control = section.getByRole('button');
    const links = section.getByRole('link');
    const offset = () => viewport.evaluate(el => Math.abs(el.scrollLeft));

    await expect(links).toHaveCount(7);
    await viewport.scrollIntoViewIfNeeded();
    await expect.poll(offset).toBeGreaterThan(5);
    await control.click();
    const pausedLabel = await control.getAttribute('aria-label');
    const pausedOffset = await offset();
    await page.waitForTimeout(150);
    expect(await offset()).toBe(pausedOffset);

    // Start just before the end of the first copy so the loop crosses the seam.
    await viewport.evaluate(el => {
      const direction = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
      el.scrollLeft = direction * (el.scrollWidth / 2 - 4);
    });
    await control.click();
    await expect(control).not.toHaveAttribute('aria-label', pausedLabel!);
    await expect.poll(offset).toBeLessThan(100);
    await page.keyboard.press('Tab');
    await expect(links.first()).toBeFocused();
    await expect(control).toHaveAttribute('aria-label', pausedLabel!);
    for (const link of (await links.all()).slice(1)) {
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport();
    }
    await page.keyboard.press('Tab');
    await expect(section.locator(':focus')).toHaveCount(0);
  });
}

test('a reduced-motion preference shows every listing in a static mobile layout', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/about#publisher-listings-title');
  const section = page.getByRole('region', {name: 'Finflo is listed on'});
  await expect(section.getByRole('button')).toHaveCount(0);
  await expect(section.getByRole('link')).toHaveCount(7);
  const viewport = section.locator('#publisher-logos');
  expect(await viewport.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await expect(section.getByRole('button', {name: 'Pause logo scrolling'})).toBeVisible();
  await page.emulateMedia({reducedMotion: 'reduce'});
  await expect(section.getByRole('button')).toHaveCount(0);
  await expect(viewport.locator('ul')).toHaveCount(1);
});
