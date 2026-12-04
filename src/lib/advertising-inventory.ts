import {adPagePath, type AdFormat, type AdPlacement, type BannerInventory} from './advertising';
import {isStudentCalculator, studentDirectory} from './student-tools';

export type PublisherBanner = {placement: AdPlacement; format: AdFormat; key: string; adultAds: boolean};

// Adult ads settings and public banner codes from the FinFlo publisher dashboard.
// Adsterra's placement IDs are included for reviewing the corresponding units.
export const publisherBanners: readonly PublisherBanner[] = [
  {placement: 'below-hero', format: '728x90', key: 'a5ff0b1466e6015b33be1a16a3ba63db', adultAds: false}, // 32640109
  {placement: 'below-hero', format: '320x50', key: 'a5987b82a0c14ed0683bf6787c767307', adultAds: false}, // 32640108
  {placement: 'content', format: '728x90', key: 'c2933b8a77876458a84d9bd89a11bf59', adultAds: false}, // 32643156
  {placement: 'content', format: '320x50', key: '90d8a6234ab07441a9674ab68f557eed', adultAds: false}, // 32643160
  {placement: 'in-body', format: '728x90', key: 'c57d5205168f9a730b69f1796f2f256c', adultAds: false}, // 32643157
  {placement: 'in-body', format: '320x50', key: '16d7f574d85b392d36736d8fde585f1a', adultAds: false}, // 32643161
  {placement: 'mid-content', format: '728x90', key: '7da5958fa9d6a8a2107c2821e6a4e023', adultAds: false}, // 32643158
  {placement: 'mid-content', format: '320x50', key: 'a4f9dc2833f6cf4b623b03c13fce6695', adultAds: false}, // 32643162
  {placement: 'after-content', format: '728x90', key: '49ce8bddb13a5b26208de9b7c49bb6af', adultAds: false}, // 32643159
  {placement: 'after-content', format: '320x50', key: '379a130c95c6d4e7d82f8a64188eaae2', adultAds: false}, // 32643163
];

export function studentAdPage(pathname: string): boolean {
  const path = adPagePath(pathname);
  if (!path) return true;
  // The general directory includes the student section at #student-calculators.
  // Browsers omit fragments from the Referer header.
  return path === '/calculators' || path === studentDirectory.path || path.startsWith(studentDirectory.path + '/') ||
    isStudentCalculator(path.slice(1)) || path === '/student-loan-calculator' ||
    path === '/guides/weighted-grades-and-final-exam-targets';
}

export function pageBannerInventory(generalOnly: boolean, units: readonly PublisherBanner[] = publisherBanners): BannerInventory {
  const adultKeys = new Set(units.filter(unit => unit.adultAds).map(unit => unit.key));
  const inventory: BannerInventory = {};
  for (const {placement, format, key, adultAds} of units) {
    // An ID marked adult in any position cannot also qualify as general-audience.
    if (generalOnly && (adultAds !== false || adultKeys.has(key))) continue;
    const pair = inventory[placement] ??= {};
    if (!pair[format] || adultAds) pair[format] = key;
  }
  return inventory;
}
