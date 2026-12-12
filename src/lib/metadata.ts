import type {Metadata} from 'next';
import {site} from './site';
import pregnancyVisuals from '@/data/pregnancy-visuals.json';
import {mathSearchContent} from '@/data/math-search-content';
import {calculatorVisual} from './calculator-visual';
export const socialImage = {
  url: site.url + '/og.png', width: 1730, height: 909,
  alt: 'Finflo — Find your answer. Free calculators for life’s big and small decisions.',
};
export const homepageTitle = site.websiteName + ' | Free Finance, Health, Math & Everyday Calculators';

/** Keep the share dialog and social crawlers on the same public page and artwork. */
export function calculatorShareData(path: string, title: string, description: string) {
  const slug = path.startsWith('/mortgage/') ? 'mortgage-calculator' : path.slice(1);
  const visual = calculatorVisual(slug, title);
  const pregnancy = path === '/pregnancy-calculator';
  const image = pregnancy
    ? {url: site.url + '/illustrations/pregnancy/pregnancy-due-date-social.jpg', width: 1200, height: 630, alt: pregnancyVisuals.alt}
    : visual ? {url: site.url + visual.socialSrc, width: visual.width, height: visual.height, alt: visual.alt} : socialImage;
  return {title, description: pregnancy ? pregnancyVisuals.seoDescription : description, url: site.url + path, image};
}

export function pageMetadata(title: string, description: string, path: string, index = true, visualTitle?: string): Metadata {
  title = title.replace(/\s*\|\s*Finflo\s*$/i, '');
  const slug = path.slice(1);
  const share = visualTitle || path === '/pregnancy-calculator'
    ? calculatorShareData(path, visualTitle || title, description) : undefined;
  const image = share?.image ?? socialImage;
  description = share?.description ?? description;
  const metadata: Metadata = {
    title: {absolute: title}, description, alternates: {canonical: path},
    robots: {index: site.indexable && index, follow: true},
    openGraph: {title, description, url: share?.url ?? site.url + path, locale: 'en_US', type: 'website', siteName: site.websiteName, images: [image]},
    twitter: {card: 'summary_large_image', title, description, images: image === socialImage ? [image.url] : [image]},
  };
  const guide = visualTitle ? mathSearchContent[slug] : undefined;
  if (!guide?.publishedAt) return metadata;
  const authorUrl = site.url + '/about';
  return {
    ...metadata,
    authors: [{name: site.name, url: authorUrl}],
    openGraph: {...metadata.openGraph, type: 'article', authors: [authorUrl], publishedTime: guide.publishedAt, modifiedTime: guide.modifiedAt},
  };
}
