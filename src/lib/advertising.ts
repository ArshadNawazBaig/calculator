export const publisherOrigin = 'https://finflo.org';
export const bannerOrigin = 'https://www.finflo.org';
export const adChoiceCookie = '__Host-finflo-ads';

// Public finflo.org placements with adult inventory disabled in Adsterra.
export const banners = {
  '160x300': {width: 160, height: 300, key: 'e0d9f80b7f7471495550947992ea0a95'},
  '300x250': {width: 300, height: 250, key: '07b3f9b7bdd7973413bddbbe3773e24b'},
  '320x50': {width: 320, height: 50, key: 'a5987b82a0c14ed0683bf6787c767307'},
  '728x90': {width: 728, height: 90, key: 'a5ff0b1466e6015b33be1a16a3ba63db'},
} as const;
export type BannerSize = keyof typeof banners;
export const nativeBannerKey = '3dfa5bfa72169d95585b015a2ac98379';
