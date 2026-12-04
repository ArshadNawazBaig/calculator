import {expect, test, type BrowserContext, type Locator, type Page} from '@playwright/test';
import {adChoiceCookie, bannerSizes, displayConsent, publisherOrigin, tagOrigin, type AdFormat, type AdPlacement, type BannerInventory} from '../../src/lib/advertising';
import {pageBannerInventory} from '../../src/lib/advertising-inventory';
import {studentTools} from '../../src/lib/student-tools';

const calculator = publisherOrigin + '/percent-calculator';
const placements: AdPlacement[] = ['below-hero', 'content', 'in-body', 'mid-content', 'after-content'];
const settingsPath = publisherOrigin + '/cookies#advertising';

// Run the real publisher page at its approved HTTPS origin. Substitute only the
// vendor response so the suite never generates real impressions or ad clicks.
async function interceptAds(context: BrowserContext, baseURL: string) {
  const calls: {page: string; path: string; referrer: string | null}[] = [];
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === tagOrigin) {
      calls.push({page: request.frame().page().url(), path: url.pathname, referrer: await request.headerValue('referer')});
      const body = `(() => {
        const key = document.currentScript.src.split('/').pop();
        if (key !== atOptions.key || !document.currentScript.src.includes('/22/')) return;
        const host = document.currentScript.parentElement;
        const img = new Image();
        img.alt = 'Test advertiser';
        img.dataset.unit = key;
        img.width = atOptions.width;
        img.height = atOptions.height;
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + atOptions.width + '" height="' + atOptions.height + '"><rect width="100%" height="100%" fill="green"/></svg>';
        img.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
        host.append(img);
      })();`;
      return route.fulfill({contentType: 'application/javascript', body});
    }
    if (url.origin !== publisherOrigin) return route.abort();
    if (new URL(baseURL).origin === publisherOrigin) return route.continue();
    // WebKit attaches cookies after interception. Forward this test context's
    // publisher cookies when the server is reached through a localhost URL.
    const cookies = await context.cookies(url.href);
    const response = await route.fetch({
      url: new URL(url.pathname + url.search, baseURL).href,
      headers: {...await request.allHeaders(), cookie: cookies.map(c => c.name + '=' + c.value).join('; '),
        host: url.host, 'accept-encoding': 'identity'},
      maxRedirects: 0,
    });
    return route.fulfill({response});
  });
  return calls;
}

async function allow(context: BrowserContext) {
  await context.addCookies([{name: adChoiceCookie, value: displayConsent, url: publisherOrigin, secure: true, sameSite: 'Lax'}]);
}

async function checkCentered(page: Page, dialog: Locator) {
  await expect(dialog).toBeVisible();
  const box = (await dialog.boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
  expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
  expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
  expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
}

const publicBanners = pageBannerInventory(false);
const generalAudienceBanners = pageBannerInventory(true);

async function checkBanners(page: Page, format: AdFormat, inventory: BannerInventory = publicBanners) {
  await expect(page.locator('[data-ad-placement]')).toHaveCount(5);
  const {width, height} = bannerSizes[format];
  for (const placement of placements) {
    const slot = page.locator(`[data-ad-placement="${placement}"]`);
    await slot.scrollIntoViewIfNeeded();
    const img = slot.getByRole('img', {name: 'Test advertiser'});
    const key = inventory[placement]?.[format];
    if (!key) {
      await expect(slot.locator('script[src], iframe, img')).toHaveCount(0);
      await expect(slot.locator(':scope > span')).toBeHidden();
      continue;
    }
    await expect(img).toHaveAttribute('data-unit', key);
    await expect(img).toBeVisible();
    await expect(slot.locator(':scope > span')).toBeVisible();
    const bounds = await img.boundingBox();
    expect(bounds!.width).toBe(width);
    expect(bounds!.height).toBe(height);
    expect(bounds!.x).toBeGreaterThanOrEqual(-0.5);
    expect(bounds!.x + width).toBeLessThanOrEqual(page.viewportSize()!.width + 0.5);
    await expect(slot.locator('script[src]')).toHaveCount(1);
  }
  const keys = await page.locator('[data-ad-placement] img[data-unit]').evaluateAll(images => images.map(img => img.getAttribute('data-unit')));
  expect(new Set(keys).size).toBe(placements.filter(placement => inventory[placement]?.[format]).length);
}

async function checkPlacementOrder(page: Page) {
  const main = page.locator('main');
  await expect(page.locator('[data-ad-placement]')).toHaveCount(5);
  for (const placement of placements) {
    await expect(main.locator(`[data-ad-placement="${placement}"]`)).toHaveCount(1);
  }
  await expect(page.locator('header [data-ad-placement], footer [data-ad-placement]')).toHaveCount(0);
  const hero = main.locator('section').filter({has: page.getByRole('heading', {level: 1})}).first();
  const banner = main.locator('[data-ad-placement="below-hero"]');
  expect(await hero.evaluate(section => section.nextElementSibling?.getAttribute('data-ad-placement'))).toBe('below-hero');
  const heroBox = (await hero.boundingBox())!;
  expect((await banner.boundingBox())!.y).toBeGreaterThanOrEqual(heroBox.y + heroBox.height - 1);
  expect(await main.locator('[data-ad-placement]').first().getAttribute('data-ad-placement')).toBe('below-hero');

  const surroundingContent = await main.locator('[data-ad-placement="in-body"]').evaluate(slot => {
    const main = slot.closest('main')!;
    const content = [...main.querySelectorAll('h2, h3, p, nav')].filter(node => !node.closest('[data-ad-placement]'));
    return {
      before: content.some(node => node.compareDocumentPosition(slot) & Node.DOCUMENT_POSITION_FOLLOWING),
      after: content.some(node => node.compareDocumentPosition(slot) & Node.DOCUMENT_POSITION_PRECEDING),
    };
  });
  expect(surroundingContent).toEqual({before: true, after: true});
}

test.beforeEach(async ({request}) => {
  test.skip(!(await (await request.get('/robots.txt')).text()).includes('Sitemap:'), 'Ad units run on the indexable publisher build.');
});

test.afterEach(async ({context}) => {
  await Promise.all(context.pages().map(page => page.goto('about:blank')));
  await context.unrouteAll({behavior: 'wait'});
});

for (const width of [320, 1280]) {
  test(`five horizontal placements start below the hero at ${width}px`, async ({page, context, baseURL}) => {
    test.setTimeout(240_000);
    await interceptAds(context, baseURL!);
    await allow(context);
    await page.setViewportSize({width, height: 800});
    const paths = ['/', '/grade-calculator', '/real-estate-calculator', '/calculators', '/calculators/students',
      '/calculators/finance', '/calculators/finance/retirement', '/guides', '/guides/understanding-mortgage-payments',
      '/about', '/faq', '/sitemap', '/blog', '/blog?category=Updates', '/spin-wheels', '/spin-wheels/wheel-of-names',
      '/time', '/time/stopwatch', '/es', '/es/guides', '/es/calculators', '/es/sitemap', '/ar/percent-calculator'];
    for (const path of paths) {
      await test.step(path, async () => {
        expect((await page.goto(publisherOrigin + path))?.ok()).toBe(true);
        await checkPlacementOrder(page);
        const student = ['/grade-calculator', '/calculators', '/es/calculators', '/calculators/students'].includes(path);
        await checkBanners(page, width === 320 ? '320x50' : '728x90', student ? generalAudienceBanners : publicBanners);
        if (path === '/blog') {
          const article = page.locator('main article h2 a[href^="/blog/"]').first();
          if (await article.count()) {
            await page.goto(new URL((await article.getAttribute('href'))!, publisherOrigin).href);
            await checkPlacementOrder(page);
            await checkBanners(page, width === 320 ? '320x50' : '728x90');
          }
        }
      });
    }
  });
}

test('five horizontal banners resize in place without covering related tools', async ({page, context, baseURL}) => {
  await interceptAds(context, baseURL!);
  await allow(context);
  await page.goto(publisherOrigin + '/spin-wheels/wheel-of-names');
  for (const width of [1280, 320, 768, 1024, 1152]) {
    await page.setViewportSize({width, height: 800});
    await checkBanners(page, width === 320 ? '320x50' : '728x90');
    const overlap = await page.locator('[data-reading-columns]').evaluate(layout => {
      const aside = layout.querySelector('aside')!.getBoundingClientRect();
      return [...layout.querySelectorAll('[data-ad-placement] img')].some(img => {
        const ad = img.getBoundingClientRect();
        return ad.left < aside.right && aside.left < ad.right && ad.top < aside.bottom && aside.top < ad.bottom;
      });
    });
    expect(overlap).toBe(false);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('student directories and calculator deep links request only approved general-audience units', async ({page, context, baseURL}) => {
  test.setTimeout(120_000);
  const calls = await interceptAds(context, baseURL!);
  await allow(context);
  await page.goto(publisherOrigin + '/mortgage-calculator');
  await checkBanners(page, '728x90');
  const paths = ['/calculators#student-calculators', '/es/calculators/students',
    ...studentTools.map(tool => '/ar/' + tool.slug), '/student-loan-calculator', '/guides/weighted-grades-and-final-exam-targets'];
  for (const [index, path] of paths.entries()) {
    const width = index % 2 ? 320 : 1280;
    const format = width === 320 ? '320x50' : '728x90';
    await page.setViewportSize({width, height: 800});
    const url = publisherOrigin + path;
    await page.goto(url);
    await checkBanners(page, format, generalAudienceBanners);
    const requested = calls.filter(call => call.page === url).map(call => call.path);
    expect([...new Set(requested)].sort(), path).toEqual(Object.values(generalAudienceBanners).map(pair => '/22/' + pair[format]).sort());
  }
});

test('one choice enables five direct desktop banners and withdrawal reaches open pages', async ({page, context, baseURL}) => {
  const calls = await interceptAds(context, baseURL!);
  await page.goto(calculator);
  const notice = page.getByRole('dialog', {name: 'Cookies Consent', exact: true});
  const shortcut = page.getByRole('button', {name: 'Cookies settings', exact: true});
  await checkCentered(page, notice);
  await expect(page.getByTestId('cookie-consent-backdrop')).toHaveCSS('backdrop-filter', /blur\(7px\)/);
  await expect(notice.getByText('This website use cookies to ensure you get the best experience on our website.', {exact: true})).toBeVisible();
  await expect(notice).not.toContainText('Adsterra');
  await expect(notice.getByRole('button', {name: 'I understand', exact: true})).toHaveClass(/button-primary/);
  const focusInside = () => notice.evaluate(dialog => dialog.contains(document.activeElement));
  await expect.poll(focusInside).toBe(true);
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab');
    await expect.poll(focusInside).toBe(true);
  }
  await page.mouse.click(4, 4);
  await expect(notice).toBeVisible();
  expect(calls).toEqual([]);
  await notice.getByRole('button', {name: 'cancel', exact: true}).click();
  await expect(shortcut).toBeFocused();
  const percentage = page.locator('#of-percent');
  await percentage.fill('20');
  await expect(percentage).toHaveValue('20');
  await page.reload();
  await expect(notice).toHaveCount(0);
  await expect(shortcut).toBeInViewport({ratio: 1});
  await shortcut.click();
  await expect.poll(focusInside).toBe(true);
  await page.keyboard.press('Escape');
  await expect(notice).toHaveCount(0);
  await expect(shortcut).toBeFocused();
  await expect(page.getByRole('link', {name: 'View sponsored offer'})).toHaveCount(0);
  expect(calls).toEqual([]);

  const settings = await context.newPage();
  await settings.goto(settingsPath);
  await expect(settings.getByRole('dialog', {name: 'Cookies Consent'})).toHaveCount(0);
  const decline = settings.getByRole('button', {name: 'Decline advertising cookies'});
  await expect(decline).toHaveAttribute('aria-pressed', 'true');
  await settings.getByRole('button', {name: 'Allow advertising cookies'}).click();
  await page.bringToFront();
  await expect(shortcut).toHaveCount(0);
  await checkBanners(page, '728x90');
  const paths = calls.filter(call => call.page === calculator);
  expect(paths.map(call => call.path).sort()).toEqual(placements.map(placement => '/22/' + publicBanners[placement]!['728x90']).sort());
  expect(paths.every(call => call.referrer === publisherOrigin + '/')).toBe(true);
  await Promise.all([page.waitForEvent('load'), decline.click()]);
  await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
  await expect(shortcut).toBeInViewport({ratio: 1});
  await expect(decline).toHaveAttribute('aria-pressed', 'true');
});

test('a 320px student calculator uses approved banners and reuses the choice on later pages', async ({page, context, baseURL}) => {
  const calls = await interceptAds(context, baseURL!);
  await page.setViewportSize({width: 320, height: 720});
  await page.goto(publisherOrigin + '/grade-calculator');
  const notice = page.getByRole('dialog', {name: 'Cookies Consent'});
  await checkCentered(page, notice);
  const accept = notice.getByRole('button', {name: 'I understand', exact: true});
  const cancel = notice.getByRole('button', {name: 'cancel', exact: true});
  const settingsLink = notice.getByRole('link', {name: 'Settings', exact: true});
  await expect(page.locator('main')).toHaveCSS('filter', 'blur(7px)');
  await expect(cancel).toBeInViewport({ratio: 1});
  await expect(settingsLink).toBeInViewport({ratio: 1});
  await expect(settingsLink.locator('svg')).toBeVisible();
  const acceptBox = (await accept.boundingBox())!;
  const cancelBox = (await cancel.boundingBox())!;
  const settingsBox = (await settingsLink.boundingBox())!;
  const actionsWidth = await accept.evaluate(button => button.parentElement!.getBoundingClientRect().width);
  expect(acceptBox.width).toBeCloseTo(actionsWidth, 0);
  expect(cancelBox.y).toBeGreaterThanOrEqual(acceptBox.y + acceptBox.height + 8);
  const pairCenter = (cancelBox.x + settingsBox.x + settingsBox.width) / 2;
  expect(Math.abs(pairCenter - (acceptBox.x + acceptBox.width / 2))).toBeLessThan(1);
  expect(cancelBox.width).toBeLessThan(acceptBox.width);
  expect(cancelBox.height).toBeLessThan(acceptBox.height);
  expect(settingsBox.x).toBeGreaterThanOrEqual(cancelBox.x + cancelBox.width);
  expect(Math.abs(settingsBox.y - cancelBox.y)).toBeLessThan(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await settingsLink.click();
  await expect(page).toHaveURL(settingsPath);
  await expect(page.locator('main')).toHaveCSS('filter', 'none');
  await expect(page.getByRole('button', {name: 'Allow advertising cookies'})).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('button', {name: 'Decline advertising cookies'})).toHaveAttribute('aria-pressed', 'false');
  await page.goBack();
  await page.setViewportSize({width: 568, height: 245});
  await checkCentered(page, notice);
  await page.setViewportSize({width: 320, height: 720});
  await checkCentered(page, notice);
  expect(calls).toEqual([]);
  await accept.click();
  await expect(notice).toHaveCount(0);
  await expect(page.locator('main')).toHaveCSS('filter', 'none');
  await checkBanners(page, '320x50', generalAudienceBanners);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  for (const path of ['/', '/calculators/students', '/guides/understanding-mortgage-payments', '/blog',
    '/time/stopwatch', '/spin-wheels', '/es/percent-calculator']) {
    await page.goto(publisherOrigin + path);
    await expect(page.locator('[data-ad-placement]'), path).toHaveCount(5);
  }
});

test('a declined choice can be changed from the floating shortcut on a translated page', async ({page, context, baseURL}) => {
  const calls = await interceptAds(context, baseURL!);
  await context.addCookies([{name: adChoiceCookie, value: 'decline', url: publisherOrigin, secure: true, sameSite: 'Lax'}]);
  await page.goto(publisherOrigin + '/workspace');
  await expect(page.getByRole('button', {name: 'Cookies settings'})).toHaveCount(0);
  await page.goto(publisherOrigin + '/ar/percent-calculator');
  const shortcut = page.getByRole('button', {name: 'إعدادات ملفات تعريف الارتباط'});
  await expect(shortcut).toBeInViewport({ratio: 1});
  expect((await shortcut.boundingBox())!.x).toBeLessThan(45);
  await shortcut.click();
  const notice = page.getByRole('dialog', {name: 'الموافقة على ملفات تعريف الارتباط'});
  await checkCentered(page, notice);
  await expect(notice.getByRole('link', {name: 'الإعدادات', exact: true})).toHaveAttribute('href', '/ar/cookies#advertising');
  expect(calls).toEqual([]);
  await notice.getByRole('button', {name: 'فهمت', exact: true}).click();
  await expect(notice).toHaveCount(0);
  await expect(shortcut).toHaveCount(0);
  await expect(page.locator('[data-ad-placement="below-hero"] img')).toBeVisible();
});

test('cancel releases the page when the browser cannot save a choice', async ({page, context, baseURL}) => {
  const calls = await interceptAds(context, baseURL!);
  await context.addInitScript(() => {
    Object.defineProperty(document, 'cookie', {configurable: true, get: () => '', set: () => {}});
  });
  await page.goto(calculator);
  const notice = page.getByRole('dialog', {name: 'Cookies Consent'});
  await notice.getByRole('button', {name: 'I understand', exact: true}).click();
  await expect(notice.getByRole('status')).toHaveText('Your browser could not save this choice.');
  await notice.getByRole('button', {name: 'cancel', exact: true}).click();
  await expect(notice).toHaveCount(0);
  await page.locator('#of-percent').fill('20');
  await page.getByRole('button', {name: 'Cookies settings'}).click();
  await expect(notice).toBeVisible();
  await expect(notice.getByRole('status')).toHaveCount(0);
  expect(calls).toEqual([]);
});

test('back to top stays reachable beside cookie settings and keeps the current link', async ({page, context, baseURL}) => {
  const calls = await interceptAds(context, baseURL!);
  await context.addCookies([{name: adChoiceCookie, value: 'decline', url: publisherOrigin, secure: true, sameSite: 'Lax'}]);
  for (const [width, path, label, settingsLabel] of [
    [1280, '/percent-calculator', 'Back to top', 'Cookies settings'],
    [320, '/ar/percent-calculator', 'العودة إلى أعلى الصفحة', 'إعدادات ملفات تعريف الارتباط'],
  ] as const) {
    await page.setViewportSize({width, height: 720});
    await page.emulateMedia({reducedMotion: width === 320 ? 'reduce' : 'no-preference'});
    const url = publisherOrigin + path;
    await page.goto(url);
    const arrow = page.getByRole('button', {name: label, exact: true});
    const settings = page.getByRole('button', {name: settingsLabel, exact: true});
    await expect(settings).toBeVisible();
    await expect(arrow).toHaveCount(0);

    await page.goto(url + '#how-it-works');
    await expect(arrow).toBeInViewport({ratio: 1});
    const middle = (await arrow.boundingBox())!;
    await page.evaluate(() => window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}));
    const bottom = (await arrow.boundingBox())!;
    expect(Math.abs(bottom.y - middle.y)).toBeLessThan(1);
    expect(bottom.width).toBeGreaterThanOrEqual(44);
    expect(bottom.height).toBeGreaterThanOrEqual(44);
    const viewport = await page.evaluate(() => ({rtl: document.dir === 'rtl', width: document.documentElement.clientWidth}));
    expect(viewport.rtl ? bottom.x : viewport.width - bottom.x - bottom.width).toBeLessThanOrEqual(24);
    await expect(settings).toBeInViewport({ratio: 1});
    const settingsBox = (await settings.boundingBox())!;
    expect(bottom.x + bottom.width <= settingsBox.x || settingsBox.x + settingsBox.width <= bottom.x).toBe(true);

    await arrow.focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator('.site-header .logo')).toBeFocused();
    await expect(arrow).toHaveCount(0);
    await expect(page).toHaveURL(url + '#how-it-works');
  }
  expect(calls).toEqual([]);
});

test('private pages, saved calculations and browser privacy signals keep the tags off', async ({page, context, baseURL}) => {
  const calls = await interceptAds(context, baseURL!);
  await allow(context);
  for (const path of ['/workspace', '/password-generator', '/search?q=loan', '/es/url-encode-decode', '/percent-calculator#saved=local']) {
    await page.goto(publisherOrigin + path);
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();
    await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
  }
  await context.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', {value: true}));
  await page.goto(settingsPath);
  await expect(page.getByText('Your browser’s privacy settings keep advertising cookies off.')).toBeVisible();
  expect(calls).toEqual([]);
});

test('the server requires a consented public document and an anonymous session', async ({request, baseURL}) => {
  const url = new URL('/api/advertising/permission', baseURL).href;
  const headers = {host: 'finflo.org', referer: calculator, cookie: adChoiceCookie + '=' + displayConsent};
  expect((await request.get(url, {headers})).status()).toBe(204);
  const denied: Record<string, string>[] = [{cookie: ''}, {cookie: adChoiceCookie + '=decline'}, {referer: publisherOrigin + '/es/workspace'},
    {referer: 'https://example.com/'}, {dnt: '1'}, {'sec-gpc': '1'},
    {cookie: headers.cookie + '; __Secure-finflo-admin.session_token=test'}];
  for (const change of denied) {
    const response = await request.get(url, {headers: {...headers, ...change}});
    expect(response.status()).toBe(403);
    expect(response.headers()['cache-control']).toContain('no-store');
  }
  for (const path of ['/percent-calculator', '/es/percent-calculator', '/es/workspace', '/password-generator', '/search']) {
    const response = await request.get(new URL(path, baseURL).href, {headers: {host: 'finflo.org'}});
    expect(response.headers()['content-security-policy'].includes(tagOrigin), path).toBe(path.endsWith('/percent-calculator'));
  }
});
