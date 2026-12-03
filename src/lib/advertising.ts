export type AdPlacement = 'masthead' | 'content' | 'after-content' | 'footer';

// Adsterra unit 32639945 for finflo.org. Each sub-ID identifies only a page position.
const smartlink = 'https://araplhn.org/4/8fb2485f4996607488feee2f7dff27d6';
const placementIds: Record<AdPlacement, string> = {
  masthead: 'masthead',
  content: 'content',
  'after-content': 'aftercontent',
  footer: 'footer',
};

export function sponsoredOfferUrl(placement: AdPlacement): string {
  const url = new URL(smartlink);
  url.searchParams.set('psid', placementIds[placement]);
  return url.href;
}
