import {expect, test, type BrowserContext} from '@playwright/test';

const origin = 'https://finflo.org';

// Exercise the approved HTTPS origin against the selected test server. Replace
// the publisher tag at the network boundary so the suite generates no ad traffic.
async function interceptBanners(context: BrowserContext, baseURL: string) {
  const calls: string[] = [];
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname === 'bauval.org') {
      calls.push(url.pathname);
      const body = url.pathname.startsWith('/21/') ? `
        const widget = document.getElementById('container-' + document.currentScript.src.split('/').pop());
        widget.style.height = '225px';
        widget.textContent = 'Native banner';
      ` : "document.body.append('Banner ' + atOptions.width + 'x' + atOptions.height);";
      return route.fulfill({contentType: 'application/javascript', body});
    }
    if (url.origin !== origin) return route.abort();
    if (new URL(baseURL).origin === origin) return route.continue();
    const headers = {...await request.allHeaders(), host: 'finflo.org', 'accept-encoding': 'identity'};
    // Browser interception happens before Chromium attaches Fetch Metadata.
    if (request.isNavigationRequest()) {
      Object.assign(headers, {'sec-fetch-dest': request.frame().parentFrame() ? 'iframe' : 'document'});
    }
    const response = await route.fetch({
      url: new URL(url.pathname + url.search, baseURL).href,
      headers,
    });
    await route.fulfill({response});
  });
  return calls;
}

test('loads one consented banner that fits, and withdraws it across tabs', async ({page, context, baseURL}) => {
  const calls = await interceptBanners(context, baseURL!);
  await page.goto(origin + '/percent-calculator');
  const placement = page.getByRole('complementary', {name: 'Advertisement', exact: true});
  await placement.getByRole('button', {name: 'Decline ads'}).click();
  await expect(placement).toHaveCount(0);
  await page.reload();
  await expect(placement).toHaveCount(0);
  expect(calls).toHaveLength(0);

  const settings = await context.newPage();
  await settings.goto(origin + '/cookies#advertising');
  await expect(settings.getByRole('button', {name: 'Decline ads'})).toHaveAttribute('aria-pressed', 'true');
  await settings.getByRole('button', {name: 'Allow ads'}).click();
  await page.bringToFront();
  const frame = placement.locator('iframe');
  await placement.scrollIntoViewIfNeeded();
  await expect(frame.contentFrame().locator('body')).toContainText('Banner 728x90');
  await expect(frame).toHaveAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox');

  await page.setViewportSize({width: 360, height: 780});
  await placement.scrollIntoViewIfNeeded();
  await expect(frame.contentFrame().locator('body')).toContainText('Banner 320x50');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  expect(calls).toHaveLength(2);
  await settings.getByRole('button', {name: 'Decline ads'}).click();
  await expect(frame).toHaveCount(0);
  expect(calls).toHaveLength(2);
});

test('fits the approved native, rectangle and vertical banners to article space', async ({page, context, baseURL}) => {
  const calls = await interceptBanners(context, baseURL!);
  await context.addCookies([{name: '__Host-finflo-ads', value: 'allow', url: origin, secure: true, sameSite: 'Lax'}]);
  await page.goto(origin + '/guides/understanding-mortgage-payments');
  const placement = page.getByRole('complementary', {name: 'Advertisement', exact: true});
  const frame = placement.locator('iframe');
  await placement.scrollIntoViewIfNeeded();
  await expect(frame.contentFrame().locator('body')).toContainText('Native banner');
  await expect(frame).toHaveAttribute('height', '225');
  for (const [width, label] of [[390, 'Banner 300x250'], [280, 'Banner 160x300']] as const) {
    await page.setViewportSize({width, height: 800});
    await placement.scrollIntoViewIfNeeded();
    await expect(frame.contentFrame().locator('body')).toContainText(label);
  }
  expect(calls).toHaveLength(3);
});

test('honors privacy signals and keeps ads off private tools and utility pages', async ({page, context, baseURL}) => {
  const calls = await interceptBanners(context, baseURL!);
  await context.addCookies([{name: '__Host-finflo-ads', value: 'allow', url: origin, secure: true, sameSite: 'Lax'}]);
  for (const path of ['/workspace', '/password-generator', '/search?q=loan']) {
    await page.goto(origin + path);
    await expect(page.locator('iframe[src*="/api/advertising/"]')).toHaveCount(0);
  }
  await context.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', {value: true}));
  await page.goto(origin + '/es/percent-calculator');
  await expect(page.getByRole('heading', {level: 1})).toBeVisible();
  await expect(page.locator('iframe[src*="/api/advertising/"]')).toHaveCount(0);
  await page.goto(origin + '/cookies#advertising');
  await expect(page.getByText('Your browser’s privacy settings keep ads off.')).toBeVisible();
  expect(calls).toEqual([]);
});
