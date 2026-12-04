import type {NextRequest} from 'next/server';
import {adChoiceCookie, adPagePath, displayConsent, publicAdPath, publisherOrigin} from '@/lib/advertising';
import {pageBannerInventory, studentAdPage} from '@/lib/advertising-inventory';

// HttpOnly publishing sessions are invisible to browser code. Check them on the
// first-party server before any placement can load third-party JavaScript.
export function GET(request: NextRequest) {
  const headers = {'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow'};
  const referrer = URL.parse(request.headers.get('referer') ?? '');
  const permitted = process.env.NEXT_PUBLIC_INDEXABLE === 'true' &&
    request.headers.get('host') === new URL(publisherOrigin).host &&
    referrer?.origin === publisherOrigin && publicAdPath(referrer.pathname) &&
    request.cookies.get(adChoiceCookie)?.value === displayConsent &&
    request.headers.get('dnt') !== '1' && request.headers.get('sec-gpc') !== '1' &&
    !request.cookies.getAll().some(({name}) => /^(?:__Secure-|__Host-)?finflo-admin\.session_token(?:\.|$)/.test(name));
  if (!permitted) return new Response(null, {status: 403, headers});

  const student = studentAdPage(referrer.pathname);
  if (request.nextUrl.searchParams.get('placements') === '1') {
    const page = request.headers.get('x-finflo-ad-page');
    if (!page?.startsWith('/') || adPagePath(page) !== adPagePath(referrer.pathname)) {
      return new Response(null, {status: 403, headers});
    }
    return Response.json(pageBannerInventory(student), {headers});
  }
  // Cached clients use a single hard-coded inventory after a 204. They cannot
  // enforce the student filter. An origin-only referrer can also hide a student URL.
  return new Response(null, {status: student || referrer.pathname === '/' ? 403 : 204, headers});
}
