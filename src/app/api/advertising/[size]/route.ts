import type {NextRequest} from 'next/server';
import {adChoiceCookie, bannerOrigin, banners, nativeBannerKey, publisherOrigin, type BannerSize} from '@/lib/advertising';

function bannerMarkup(size: BannerSize | 'native') {
  if (size === 'native') return `<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/${nativeBannerKey}"></script>
<div id="container-${nativeBannerKey}"></div>
<script>new ResizeObserver(([entry]) => parent.postMessage({type:'finflo-native-height', height:entry.contentRect.height}, '${publisherOrigin}')).observe(document.body);</script>`;
  const {width, height, key} = banners[size];
  return `<script>var atOptions=${JSON.stringify({key, format: 'iframe', height, width, params: {}})};</script>
<script data-cfasync="false" src="https://bauval.org/22/${key}"></script>`;
}

export async function GET(request: NextRequest, {params}: {params: Promise<{size: string}>}) {
  const {size} = await params;
  const headers = {'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow'};
  if (process.env.NEXT_PUBLIC_INDEXABLE !== 'true' ||
      request.headers.get('sec-fetch-dest') !== 'iframe' ||
      request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1' ||
      (size !== 'native' && !Object.hasOwn(banners, size))) {
    return new Response(null, {status: 404, headers});
  }
  // Check the host-only preference on the calculator origin. The vendor runs
  // exclusively on the www alias so its tag has a referrer and cannot read the
  // calculator document, host-only cookies or local storage.
  const host = request.headers.get('host');
  if (host === new URL(publisherOrigin).host && request.cookies.get(adChoiceCookie)?.value === 'allow') {
    return new Response(null, {status: 307, headers: {...headers, Location: `${bannerOrigin}/api/advertising/${size}`}});
  }
  if (host !== new URL(bannerOrigin).host || request.headers.get('referer') !== publisherOrigin + '/') {
    return new Response(null, {status: 404, headers});
  }
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Advertisement</title>
<style>html{color-scheme:light}html,body{margin:0;padding:0}body{font:14px system-ui,sans-serif}iframe{display:block;border:0}</style></head><body>
${bannerMarkup(size as BannerSize | 'native')}
</body></html>`;
  return new Response(html, {headers: {...headers, 'Content-Type': 'text/html; charset=utf-8'}});
}
