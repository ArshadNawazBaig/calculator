import {splitLocale} from './i18n/config';

export type AdPlacement = 'below-hero' | 'content' | 'in-body' | 'after-content';
export const publisherOrigin = 'https://finflo.org';
export const adChoiceCookie = '__Host-finflo-ads';
// Honor an existing explicit Adsterra choice until its original expiry.
export const displayConsent = 'allow';
export const tagOrigin = 'https://bauval.org';

// General-audience units issued for finflo.org in the publisher dashboard.
export const displayUnits = {
  '160x300': {key: 'e0d9f80b7f7471495550947992ea0a95', width: 160, height: 300},
  '300x250': {key: '07b3f9b7bdd7973413bddbbe3773e24b', width: 300, height: 250},
  '320x50': {key: 'a5987b82a0c14ed0683bf6787c767307', width: 320, height: 50},
  '728x90': {key: 'a5ff0b1466e6015b33be1a16a3ba63db', width: 728, height: 90},
} as const;
export const nativeKey = '3dfa5bfa72169d95585b015a2ac98379';
export type AdFormat = keyof typeof displayUnits | 'native';

export function adFormat(placement: AdPlacement, width: number): AdFormat | null {
  switch (placement) {
    case 'below-hero': return width >= 728 ? '728x90' : width >= 320 ? '320x50' : null;
    case 'content': return width >= 300 ? '300x250' : null;
    case 'in-body': return width >= 160 ? '160x300' : null;
    case 'after-content': return width >= 160 ? 'native' : null;
  }
}

const privatePaths = new Set(['/workspace', '/search', '/password-generator', '/base64-encode-decode',
  '/url-encode-decode', '/offline', '/maintenance', '/network-error', '/_not-found']);

export function publicAdPath(pathname: string): boolean {
  const path = splitLocale(pathname).path.replace(/\/+$/, '') || '/';
  return !privatePaths.has(path) && !/^\/(?:admin|api)(?:\/|$)/.test(path);
}
