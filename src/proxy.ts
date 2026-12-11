import {NextRequest, NextResponse} from 'next/server';
import {timeRoute} from '@/lib/time/catalog';
import {stripLanguagePrefix} from '@/lib/legacy-urls';

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const unprefixed = stripLanguagePrefix(path);
  const canonical = unprefixed === '/401K-calculator' ? '/401k-calculator'
    : unprefixed.toLowerCase() === '/percentage-calculator' ? '/percent-calculator'
    : unprefixed.toLowerCase() === '/terms-and-services' ? '/terms' : unprefixed;
  if (canonical !== path) {
    const target = request.nextUrl.clone();
    target.pathname = canonical;
    return NextResponse.redirect(target, 308);
  }
  if (process.env.MAINTENANCE_MODE === 'true' && !path.startsWith('/_next/') && !path.includes('.') && path !== '/api/health') {
    const options = {status: 503, headers: {'Retry-After': '300', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex'}};
    const maintenancePath = '/maintenance';
    return path === maintenancePath ? NextResponse.next(options) : NextResponse.rewrite(new URL(maintenancePath, request.url), options);
  }

  // Reject unknown clocks before the live-clock route starts streaming.
  if (path.startsWith('/time/') && !timeRoute(path)) {
    return NextResponse.rewrite(new URL('/404', request.url), {status: 404, headers: {'X-Robots-Tag': 'noindex, follow'}});
  }

  const response = NextResponse.next();
  if (path === '/admin' || path.startsWith('/admin/') || path === '/api/auth' || path.startsWith('/api/auth/')) {
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }

  const canonicalHost = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://finflo.org').hostname;
  const requestHost = (request.headers.get('host') || request.nextUrl.host).split(':')[0].toLowerCase();
  // The production build can also be served on temporary hosting addresses.
  // Only the canonical domain is eligible for search indexing.
  if (process.env.NEXT_PUBLIC_INDEXABLE !== 'true' || requestHost !== canonicalHost) {
    response.headers.set('X-Robots-Tag', 'noindex, follow');
  }
  return response;
}

export const config = {matcher: ['/((?!_next/static|_next/image|favicon.ico|favicon.svg).*)']};
