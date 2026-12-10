import type { NextConfig } from "next";

// The App Router prerenders inline hydration scripts. A request nonce would require
// dynamic rendering. Block inline event handlers and restrict external script origins.
const dev = process.env.NODE_ENV === 'development';
const analytics = process.env.NEXT_PUBLIC_INDEXABLE === 'true' &&
  /^[a-f0-9]{32}$/i.test(process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN?.trim() ?? '');
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (dev ? " 'unsafe-eval'" : '') +
    (analytics ? ' https://static.cloudflareinsights.com' : ''),
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  // Authors can publish HTTPS images from other hosts in blog posts.
  "img-src 'self' https: data: blob:",
  "font-src 'self'",
  "connect-src 'self'" + (analytics ? ' https://cloudflareinsights.com' : '') + (dev ? ' ws: wss:' : ''),
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  // The Railway CDN serves repeat reads. Keep a small origin cache for misses and ISR.
  ...(process.env.RAILWAY_SERVICE_ID && {cacheMaxMemorySize: 8 * 1024 * 1024}),
  turbopack: { resolveAlias: { buffer: { browser: "buffer/" } } },
  reactStrictMode: true,
  // There are separate root layouts for English and each translated site.
  // Unknown routes (including dynamicParams=false misses) need a global 404.
  experimental: {
    globalNotFound: true,
    agentUpgrade: "security",
    // Railway can serve prerendered pages from the build. A writable ISR copy
    // duplicates those files in the container's filesystem cache as traffic arrives.
    ...(process.env.RAILWAY_SERVICE_ID && {
      isrFlushToDisk: false,
      preloadEntriesOnStart: false,
    }),
    cssChunking: {type: "graph", requestCost: 12000},
    turbopackChunking: {minChunkSize: 30000, maxChunkCountPerGroup: 8},
  },
  async rewrites() {
    // Publish each language sitemap at the root so it can list every page in that language.
    return [{source: '/sitemap-:language([a-z]{2}).xml', destination: '/sitemaps/sitemap/:language.xml'}];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        {key: 'Content-Security-Policy', value: contentSecurityPolicy},
        {key: 'X-Frame-Options', value: 'DENY'},
        {key: 'Cross-Origin-Opener-Policy', value: 'same-origin'},
        {key: 'Cross-Origin-Resource-Policy', value: 'same-origin'},
        {key: 'X-Content-Type-Options', value: 'nosniff'},
        {key: 'X-DNS-Prefetch-Control', value: 'off'},
        {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
        {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()'},
      ],
    }, {
      // Public illustrations and social cards can be displayed on other sites.
      source: '/:image((?:(?:avatars|home-images|illustrations)/.*|[^/]+)\\.(?:png|jpe?g|gif|webp|avif|svg|ico))',
      headers: [
        {key: 'Cross-Origin-Resource-Policy', value: 'cross-origin'},
        {key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=86400'},
      ],
    }, {
      source: '/:path*',
      has: [{type: 'host', value: 'finflo\\.org'}],
      headers: [{key: 'Strict-Transport-Security', value: 'max-age=2592000'}],
    }];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.finflo\\.org" }],
        destination: "https://finflo.org/:path*",
        permanent: true,
      },
      { source: "/percentage-calculator", destination: "/percent-calculator", permanent: true },
      { source: "/terms-and-services", destination: "/terms", permanent: true },
      // An empty wildcard destination produces an empty Location for /en.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
      { source: "/:locale(es|fr|de|pt|ar|hi|tl)/percentage-calculator", destination: "/:locale/percent-calculator", permanent: true },
      { source: "/:locale(es|fr|de|pt|ar|hi|tl)/terms-and-services", destination: "/:locale/terms", permanent: true },
    ];
  },
};
export default config;
