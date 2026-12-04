import {NextRequest} from 'next/server';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {GET} from '@/app/api/advertising/permission/route';
import {adChoiceCookie, displayConsent, publisherOrigin} from '@/lib/advertising';
import {pageBannerInventory, publisherBanners, studentAdPage, type PublisherBanner} from '@/lib/advertising-inventory';
import {localizedPath, publishedLocales} from '@/lib/i18n/config';
import {studentDirectory, studentTools} from '@/lib/student-tools';

function permission(referrer: string, page = referrer, legacy = false) {
  const path = '/api/advertising/permission' + (legacy ? '' : '?placements=1');
  return GET(new NextRequest(publisherOrigin + path, {headers: {
    host: 'finflo.org', referer: publisherOrigin + referrer, 'x-finflo-ad-page': page,
    cookie: adChoiceCookie + '=' + displayConsent,
  }}));
}

describe('Adsterra placement selection', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('selects general inventory for every localized student page and blocks outdated clients there', async () => {
    vi.stubEnv('NEXT_PUBLIC_INDEXABLE', 'true');
    const general = pageBannerInventory(true);
    const keys = Object.values(general).flatMap(pair => Object.values(pair));
    expect(keys).toHaveLength(10);
    expect(new Set(keys).size).toBe(10);
    const paths = ['/calculators', studentDirectory.path, ...studentTools.map(tool => '/' + tool.slug),
      '/student-loan-calculator', '/guides/weighted-grades-and-final-exam-targets'];
    for (const locale of publishedLocales) {
      for (const path of paths) {
        const localized = localizedPath(path, locale);
        expect(studentAdPage(localized), localized).toBe(true);
        const response = permission(localized);
        expect(response.status, localized).toBe(200);
        expect(await response.json(), localized).toEqual(general);
        expect(permission(localized, localized, true).status, localized).toBe(403);
      }
    }
    expect(await permission('/es/%67rade-calculator/?source=directory', '/es/%67rade-calculator/').json()).toEqual(general);
    expect(studentAdPage('/mortgage-calculator')).toBe(false);
    expect(await permission('/mortgage-calculator').json()).toEqual(pageBannerInventory(false));
  });

  it('prefers an available adult unit only outside protected pages regardless of the listing order', () => {
    const adult: PublisherBanner = {placement: 'content', format: '728x90', key: 'a'.repeat(32), adultAds: true};
    for (const units of [[adult, ...publisherBanners], [...publisherBanners, adult]]) {
      expect(pageBannerInventory(false, units).content?.['728x90']).toBe(adult.key);
      expect(pageBannerInventory(true, units)).toEqual(pageBannerInventory(true));
    }
    expect(pageBannerInventory(true, [adult])).toEqual({});
  });

  it('withholds a general code that is also marked adult in any position', () => {
    const original = publisherBanners.find(unit => unit.placement === 'below-hero' && unit.format === '728x90')!;
    const units: PublisherBanner[] = [...publisherBanners, {...original, placement: 'content', adultAds: true}];
    const student = pageBannerInventory(true, units);
    expect(student['below-hero']?.['728x90']).toBeUndefined();
    expect(student['below-hero']?.['320x50']).toBe(pageBannerInventory(true)['below-hero']?.['320x50']);
  });

  it('rejects mismatched documents and ambiguous legacy referrers', () => {
    vi.stubEnv('NEXT_PUBLIC_INDEXABLE', 'true');
    expect(permission('/', '/grade-calculator').status).toBe(403);
    expect(permission('/ar/gpa-calculator', '/mortgage-calculator').status).toBe(403);
    expect(permission('/workspace').status).toBe(403);
    expect(permission('/', '/', true).status).toBe(403);
    expect(permission('/mortgage-calculator', '/mortgage-calculator', true).status).toBe(204);
  });
});
