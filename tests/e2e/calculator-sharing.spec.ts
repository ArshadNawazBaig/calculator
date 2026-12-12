import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {test, expect, type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const publicUrl = 'https://finflo.org';
const dogImage = '/illustrations/calculators/dog-age-calculator-social.jpg';

async function openShare(page: Page, image: string) {
  const hero = page.locator('[data-page-hero]');
  await expect(hero.locator('[data-platform]')).toHaveCount(0);
  await hero.getByRole('button', {name: 'Share calculator'}).click();
  const dialog = page.getByRole('dialog', {name: 'Share calculator'});
  await expect(dialog).toBeVisible();
  const description = await page.locator('head meta[property="og:description"]').getAttribute('content');
  expect(description).toBeTruthy();
  await expect(dialog.locator('figcaption strong')).toHaveText(await hero.locator('h1').innerText());
  await expect(dialog.locator('figcaption p')).toHaveText(description!);
  const icons = dialog.locator('[data-platform] svg use');
  await expect(icons).toHaveCount(6);
  await expect.poll(() => icons.evaluateAll(nodes => nodes.every(node => (node as SVGUseElement).getBBox().width > 0))).toBe(true);
  const src = await dialog.getByRole('img').evaluate(async (element: HTMLImageElement) => {
    await element.decode();
    return element.currentSrc;
  });
  expect(src).toBe(new URL(image, page.url()).href);
  await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute('content', publicUrl + image);
  await expect(page.locator('head meta[name="twitter:image"]')).toHaveAttribute('content', publicUrl + image);
  return dialog;
}

test('sharing uses the public page and its cover, omitting inputs, query strings and fragments', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {value: {
      writeText: async (value: string) => {document.body.dataset.copied = value;},
    }});
  });
  await page.goto('/dog-age-calculator?private=do-not-share#saved-personal');
  await page.locator('#age-adult').fill('72.65');
  const dialog = await openShare(page, dogImage);
  const url = publicUrl + '/dog-age-calculator';
  const description = await page.locator('[data-page-hero] p').first().innerText();
  const caption = 'Dog Age Calculator\n' + description;
  await expect(dialog.getByRole('textbox', {name: 'Calculator link'})).toHaveValue(url);
  for (const [name, endpoint, params] of [
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php', {u: url}],
    ['WhatsApp', 'https://wa.me/', {text: caption + '\n' + url}],
    ['Pinterest', 'https://www.pinterest.com/pin/create/button/', {url, media: publicUrl + dogImage, description: caption}],
    ['X (Twitter)', 'https://x.com/intent/tweet', {url, text: caption}],
    ['Telegram', 'https://t.me/share/url', {url, text: caption}],
  ] as const) {
    const link = dialog.getByRole('link', {name, exact: true});
    const destination = new URL((await link.getAttribute('href'))!);
    expect(destination.origin + destination.pathname).toBe(endpoint);
    expect(Object.fromEntries(destination.searchParams)).toEqual(params);
    await expect(link).toHaveAttribute('rel', /noreferrer/);
  }
  await dialog.getByRole('button', {name: 'Copy link'}).click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', url);
  await expect(dialog.getByRole('button', {name: 'Copied'})).toBeVisible();
  const audit = await new AxeBuilder({page}).include('[role="dialog"]').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(audit.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', {name: 'Share calculator'})).toBeFocused();
  await expect(page.locator('#age-adult')).toHaveValue('72.65');
});

test('Instagram offers the full cover download and manual link copy without device sharing', async ({page}) => {
  await page.setViewportSize({width: 320, height: 610});
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', {value: undefined});
    Object.defineProperty(navigator, 'clipboard', {value: undefined});
  });
  await page.goto('/mortgage/texas');
  const image = '/illustrations/calculators/mortgage-calculator-social.jpg';
  const dialog = await openShare(page, image);
  await expect(dialog.getByRole('img')).toHaveAttribute('alt', /Texas Mortgage Calculator/);
  await dialog.getByRole('button', {name: 'Instagram'}).click();
  await expect(dialog.getByRole('status')).toContainText('upload it to Instagram');
  expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth && el.clientWidth <= innerWidth)).toBe(true);
  const download = page.waitForEvent('download');
  await dialog.getByRole('link', {name: 'Download image'}).click();
  expect(await readFile(await (await download).path())).toEqual(await readFile('public' + image));
  await dialog.getByRole('button', {name: 'Copy link'}).click();
  const link = dialog.getByRole('textbox');
  await expect(link).toBeFocused();
  expect(await link.evaluate((input: HTMLInputElement) =>
    input.value.slice(input.selectionStart!, input.selectionEnd!))).toBe(publicUrl + '/mortgage/texas');
  await dialog.getByRole('button', {name: 'Close share dialog'}).click();
  await expect(dialog).toBeHidden();
});

test('Instagram hands the exact JPEG to the device on a fresh tap and handles cancellation', async ({page}) => {
  await page.emulateMedia({colorScheme: 'dark'});
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'canShare', {value: (data: ShareData) => data.files?.length === 1});
    Object.defineProperty(navigator, 'share', {value: async (data: ShareData) => {
      const active = navigator.userActivation.isActive;
      const file = data.files![0];
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()));
      Object.assign(document.body.dataset, {
        active, keys: Object.keys(data).join(','), type: file.type, hash: btoa(String.fromCharCode(...digest)),
      });
      throw new DOMException('Canceled', 'AbortError');
    }});
  });
  await page.goto('/pregnancy-calculator');
  const image = '/illustrations/pregnancy/pregnancy-due-date-social.jpg';
  const dialog = await openShare(page, image);
  await dialog.getByRole('button', {name: 'Instagram'}).click();
  await expect(page.locator('body')).toHaveAttribute('data-active', 'true');
  await expect(page.locator('body')).toHaveAttribute('data-keys', 'files');
  await expect(page.locator('body')).toHaveAttribute('data-type', 'image/jpeg');
  const hash = createHash('sha256').update(await readFile('public' + image)).digest('base64');
  await expect(page.locator('body')).toHaveAttribute('data-hash', hash);
  await expect(dialog.getByRole('link', {name: 'Download image'})).toBeVisible();
});
