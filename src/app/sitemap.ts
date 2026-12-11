import type {MetadataRoute} from 'next';
import calculatorVisuals from '@/data/calculator-visuals.json';
import {mathSearchContent} from '@/data/math-search-content';
import {calculatorExamples, exampleImage} from '@/lib/calculator-examples';
import {getPublicPagePaths} from '@/lib/public-paths';
import {getPublishedPostSitemapEntries} from '@/lib/server/blog';
import {site} from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!site.indexable) return [];

  const pages: MetadataRoute.Sitemap = getPublicPagePaths().map(path => {
    const slug = path.slice(1);
    const images: string[] = [];
    if (slug === 'pregnancy-calculator') {
      images.push(site.url + '/illustrations/pregnancy/pregnancy-dating.webp');
    } else if (Object.hasOwn(calculatorVisuals, slug)) {
      images.push(`${site.url}/illustrations/calculators/${slug}.webp`);
    }
    if (Object.hasOwn(calculatorExamples, slug)) images.push(site.url + exampleImage(slug));
    const modifiedAt = mathSearchContent[slug]?.modifiedAt;
    return {url: site.url + path, ...(images.length ? {images} : {}), ...(modifiedAt && {lastModified: modifiedAt})};
  });

  const posts = await getPublishedPostSitemapEntries();
  if (posts.length) pages.push({url: site.url + '/blog'});
  for (const post of posts) {
    pages.push({url: site.url + '/blog/' + encodeURIComponent(post.slug), lastModified: post.updatedAt});
  }
  return pages;
}
