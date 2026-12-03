import type {NextRequest} from 'next/server';
import {adChoiceCookie, displayConsent, publicAdPath, publisherOrigin} from '@/lib/advertising';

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
  return new Response(null, {status: permitted ? 204 : 403, headers});
}
