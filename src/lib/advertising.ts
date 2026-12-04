import {splitLocale} from './i18n/config';

export const publisherOrigin = 'https://finflo.org';
export const adChoiceCookie = '__Host-finflo-ads';
// Honor an existing explicit Adsterra choice until its original expiry.
export const displayConsent = 'allow';
export const tagOrigin = 'https://bauval.org';

export type AdPlacement = 'below-hero' | 'content' | 'in-body' | 'mid-content' | 'after-content';
export const bannerSizes = {
  '728x90': {width: 728, height: 90},
  '320x50': {width: 320, height: 50},
} as const;
export type AdFormat = keyof typeof bannerSizes;
export type BannerInventory = Partial<Record<AdPlacement, Partial<Record<AdFormat, string>>>>;

export function adFormat(width: number): AdFormat | null {
  if (width >= bannerSizes['728x90'].width) return '728x90';
  if (width >= bannerSizes['320x50'].width) return '320x50';
  return null;
}

const privatePaths = new Set(['/workspace', '/search', '/password-generator', '/base64-encode-decode',
  '/url-encode-decode', '/offline', '/maintenance', '/network-error', '/_not-found']);

export function adPagePath(pathname: string): string | undefined {
  try {
    const decoded = decodeURIComponent(pathname.split(/[?#]/, 1)[0]).toLowerCase();
    return splitLocale(decoded).path.replace(/\/+$/, '') || '/';
  } catch {
    return undefined;
  }
}

export function publicAdPath(pathname: string): boolean {
  const path = adPagePath(pathname);
  return path !== undefined && !privatePaths.has(path) && !/^\/(?:admin|api)(?:\/|$)/.test(path);
}
