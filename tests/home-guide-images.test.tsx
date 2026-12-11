import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {renderToStaticMarkup} from 'react-dom/server';
import sharp from 'sharp';
import {describe, expect, it} from 'vitest';
import {LearningGuides} from '@/components/home/learning-guides';

import {homeGuideImages} from '@/data/home-guide-images';

const featuredSlugs = ['understanding-mortgage-payments', 'compound-interest-and-contributions', 'bmi-as-a-screening-tool'] as const;
const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

describe('original homepage guide images', () => {
  it('ships three distinct, decodable pictures with matching intrinsic dimensions', async () => {
    expect(Object.keys(homeGuideImages).sort()).toEqual([...featuredSlugs].sort());
    expect(new Set(Object.values(homeGuideImages).map(image => image.src)).size).toBe(3);
    await Promise.all(Object.values(homeGuideImages).map(async image => {
      expect(image.src).toMatch(/^\/home-images\/[^/]+\.webp$/);
      expect(image.alt.length).toBeGreaterThan(30);
      const bytes = await readFile(resolve('public', image.src.slice(1)));
      const decoded = sharp(bytes);
      const metadata = await decoded.metadata();
      expect(metadata.format, image.src).toBe('webp');
      expect(metadata.width, image.src).toBe(image.width);
      expect(metadata.height, image.src).toBe(image.height);
      expect(image.width / image.height).toBe(3 / 2);
      const stats = await decoded.stats();
      expect(stats.channels.some(channel => channel.min !== channel.max), image.src).toBe(true);
    }));
  });

  it('server-renders all three descriptive alternatives and guide links in server HTML', async () => {
    const html = renderToStaticMarkup(<LearningGuides/>);
    const cards = html.match(/<article\b[\s\S]*?<\/article>/g) || [];
    expect(cards).toHaveLength(3);
    expect(html.match(/<img\b/g)).toHaveLength(3);
    for (const slug of featuredSlugs) {
      const asset = homeGuideImages[slug];
      const href = `/guides/${slug}`;
      const card = cards.find(article => article.includes(`href="${href}"`));
      expect(card, `${slug}`).toBeDefined();
      const image = card!.match(/<img\b[^>]*>/g) || [];
      expect(image).toHaveLength(1);
      const markup = image[0]!;
      const alt = asset.alt;
      expect(alt.trim()).toBeTruthy();

      expect(markup).toContain(`alt="${escapeAttribute(alt)}"`);
      expect(markup).not.toContain('aria-hidden="true"');
      expect(markup).toContain(`width="${asset.width}"`);
      expect(markup).toContain(`height="${asset.height}"`);
      expect(markup).toContain('loading="lazy"');
      const source = new URL(markup.match(/\bsrc="([^"]+)"/)![1].replace(/&amp;/g, '&'), 'https://finflo.org');
      expect(source.pathname === '/_next/image' ? source.searchParams.get('url') : source.pathname).toBe(asset.src);
      expect(card).toMatch(new RegExp(`<h3><a[^>]+href="${href}"`));
    }
  });
});
