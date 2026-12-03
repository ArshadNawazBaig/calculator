import type {NextRequest} from 'next/server';
import {adChoiceCookie, banners, nativeBannerKey, publisherOrigin, type BannerSize} from '@/lib/advertising';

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
      request.headers.get('host') !== new URL(publisherOrigin).host ||
      request.headers.get('sec-fetch-dest') !== 'iframe' ||
      request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1' ||
      request.cookies.get(adChoiceCookie)?.value !== 'allow' || (size !== 'native' && !Object.hasOwn(banners, size))) {
    return new Response(null, {status: 404, headers});
  }
  // Adsterra's tag must run during HTML parsing. Keep it in its own opaque
  // sandbox, with no access to the calculator document, cookies or inputs.
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Advertisement</title>
<style>html,body{margin:0;padding:0}body{font:14px system-ui,sans-serif}</style></head><body>
${bannerMarkup(size as BannerSize | 'native')}
</body></html>`;
  return new Response(html, {headers: {...headers, 'Content-Type': 'text/html; charset=utf-8'}});
}
