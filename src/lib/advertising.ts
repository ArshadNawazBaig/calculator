import {splitLocale} from './i18n/config';

export const publisherOrigin = 'https://finflo.org';
export const adChoiceCookie = '__Host-finflo-ads';
// Honor an existing explicit Adsterra choice until its original expiry.
export const displayConsent = 'allow';
export const tagOrigin = 'https://bauval.org';

// Each position uses its own pair of publisher-issued horizontal banner codes.
export const bannerKeys = {
  'below-hero': {'728x90': 'a5ff0b1466e6015b33be1a16a3ba63db', '320x50': 'a5987b82a0c14ed0683bf6787c767307'},
  'content': {'728x90': 'c2933b8a77876458a84d9bd89a11bf59', '320x50': '90d8a6234ab07441a9674ab68f557eed'},
  'in-body': {'728x90': 'c57d5205168f9a730b69f1796f2f256c', '320x50': '16d7f574d85b392d36736d8fde585f1a'},
  'mid-content': {'728x90': '7da5958fa9d6a8a2107c2821e6a4e023', '320x50': 'a4f9dc2833f6cf4b623b03c13fce6695'},
  'after-content': {'728x90': '49ce8bddb13a5b26208de9b7c49bb6af', '320x50': '379a130c95c6d4e7d82f8a64188eaae2'},
} as const;
export type AdPlacement = keyof typeof bannerKeys;
export const bannerSizes = {
  '728x90': {width: 728, height: 90},
  '320x50': {width: 320, height: 50},
} as const;
export type AdFormat = keyof typeof bannerSizes;

export function adFormat(width: number): AdFormat | null {
  if (width >= bannerSizes['728x90'].width) return '728x90';
  if (width >= bannerSizes['320x50'].width) return '320x50';
  return null;
}

const privatePaths = new Set(['/workspace', '/search', '/password-generator', '/base64-encode-decode',
  '/url-encode-decode', '/offline', '/maintenance', '/network-error', '/_not-found']);

export function publicAdPath(pathname: string): boolean {
  const path = splitLocale(pathname).path.replace(/\/+$/, '') || '/';
  return !privatePaths.has(path) && !/^\/(?:admin|api)(?:\/|$)/.test(path);
}
