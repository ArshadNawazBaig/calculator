import {afterEach, describe, expect, it, vi} from 'vitest';
import {NextRequest} from 'next/server';
import {proxy} from '@/proxy';
import {blocked, definitionMap, isIndexableTool} from '@/lib/calculators/registry';
import sitemap from '@/app/sitemap';
import {generateMetadata as englishToolMetadata} from '@/app/[slug]/page';
import {site} from '@/lib/site';

vi.mock('@/lib/server/blog', () => ({getPublishedPostSitemapEntries: async () => []}));
const originalIndexing = site.indexable;

afterEach(() => {vi.unstubAllEnvs(); site.indexable = originalIndexing;});

describe('production indexing', () => {
  it('redirects legacy 401K spelling to a published canonical URL without looping', () => {
    for (const prefix of ['', '/es', '/fr', '/de', '/pt', '/ar', '/hi', '/tl']) {
      const old = proxy(new NextRequest(`https://finflo.org${prefix}/401K-calculator?example=1`));
      expect(old.status).toBe(308);
      expect(old.headers.get('location')).toBe('https://finflo.org/401k-calculator?example=1');
      const canonical = proxy(new NextRequest('https://finflo.org/401k-calculator'));
      expect(canonical.status).toBe(200);
      expect(canonical.headers.get('location')).toBeNull();
    }
  });
  it('allows the canonical host while keeping preview addresses out of search', () => {
    vi.stubEnv('NEXT_PUBLIC_INDEXABLE', 'true');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://finflo.org');
    vi.stubEnv('MAINTENANCE_MODE', 'false');
    // A reverse proxy can send an internal URL alongside the public Host header.
    const canonical = new NextRequest('http://localhost:8080/mortgage-calculator', {headers: {host: 'finflo.org'}});
    expect(proxy(canonical).headers.get('X-Robots-Tag')).toBeNull();
    for (const host of ['finflo-production-16af.up.railway.app', 'localhost:3000', 'finflo.org.example.com']) {
      const request = new NextRequest('http://localhost:8080/mortgage-calculator', {headers: {host}});
      expect(proxy(request).headers.get('X-Robots-Tag')).toBe('noindex, follow');
    }
  });

  it('keeps indexing disabled until the production setting is enabled', () => {
    vi.stubEnv('NEXT_PUBLIC_INDEXABLE', 'false');
    expect(proxy(new NextRequest('https://finflo.org/')).headers.get('X-Robots-Tag')).toBe('noindex, follow');
  });

  it('returns a temporary unavailable response during maintenance', () => {
    vi.stubEnv('NEXT_PUBLIC_INDEXABLE', 'true');
    vi.stubEnv('MAINTENANCE_MODE', 'true');
    const response = proxy(new NextRequest('https://finflo.org/mortgage-calculator'));
    expect(response.status).toBe(503);
    expect(response.headers.get('Retry-After')).toBe('300');
    expect(response.headers.get('X-Robots-Tag')).toBe('noindex');
    expect(proxy(new NextRequest('https://finflo.org/api/health')).status).toBe(200);
  });

  it('serves the English maintenance page with retry instructions', () => {
    vi.stubEnv('MAINTENANCE_MODE', 'true');
    const maintenance = 'https://finflo.org/maintenance';
    expect(proxy(new NextRequest('https://finflo.org/grade-calculator')).headers.get('x-middleware-rewrite')).toBe(maintenance);
    const page = proxy(new NextRequest(maintenance));
    expect(page.status).toBe(503);
    expect(page.headers.get('x-middleware-rewrite')).toBeNull();
    expect(page.headers.get('Cache-Control')).toBe('no-store');
  });

  it('redirects old language URLs and preserves repeated and encoded query parameters', () => {
    for (const prefix of ['en', 'es', 'fr', 'de', 'pt', 'ar', 'hi', 'tl']) {
      for (const path of ['', '/time/asia-karachi', '/unknown-route']) {
        const query = '?mode=points&term=a%2Bb&term=c';
        const response = proxy(new NextRequest(`https://finflo.org/${prefix}${path}${query}`));
        expect(response.status).toBe(308);
        expect(response.headers.get('location')).toBe(`https://finflo.org${path || '/'}${query}`);
      }
    }
    expect(proxy(new NextRequest('https://finflo.org/french')).headers.get('location')).toBeNull();
  });

  it('indexes the rendered real-estate directory and excludes blocked or unknown tools', async () => {
    site.indexable = true;
    const slug = 'real-estate-calculator';
    expect(definitionMap.has(slug)).toBe(false);
    expect(isIndexableTool(slug)).toBe(true);
    expect(isIndexableTool('unknown-calculator')).toBe(false);
    expect(isIndexableTool('weight-watchers-points-calculator')).toBe(false);
    expect((await englishToolMetadata({params: Promise.resolve({slug})})).robots).toEqual({index: true, follow: true});
    blocked[slug] = 'Temporarily unavailable';
    try {
      expect(isIndexableTool(slug)).toBe(false);
      expect((await englishToolMetadata({params: Promise.resolve({slug})})).robots).toEqual({index: false, follow: true});
      const entries = await sitemap();
      expect(entries.some(entry => entry.url === site.url + `/${slug}`)).toBe(false);
    } finally {
      delete blocked[slug];
    }
  });
});
