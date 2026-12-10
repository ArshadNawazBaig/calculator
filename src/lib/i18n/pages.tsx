import {notFound, redirect} from 'next/navigation';
import {TimePage} from '@/components/time/time-page';
import catalog from '@/data/catalog.json';
import timePageMessages from '@/data/locales/time-pages.json';
import translatedPages from '@/data/locales/translated-pages.json';
import {categorySlug} from '@/lib/catalog-paths';
import {pageMetadata} from '@/lib/metadata';
import {categories} from '@/lib/site';
import {studentDirectory} from '@/lib/student-tools';
import {prerenderTimePaths, timeRoute} from '@/lib/time/catalog';
import {isPublishedLocale, translator, type Locale} from './config';

type PageProps = {params: Promise<{path?: string[]}>; searchParams?: Promise<Record<string, string | string[] | undefined>>};
export const localizedLandingPaths = ['/', '/calculators', studentDirectory.path, ...categories.map(c => `/calculators/${c.id}`), ...new Set(catalog.map(tool => `/calculators/${tool.category}/${categorySlug(tool.subcategory)}`))];
export function localizedStaticParams(locale: Locale) {
  if (!isPublishedLocale(locale)) return [];
  return [...new Set([...localizedLandingPaths,...translatedPages.filter(path=>!path.startsWith('/time')||prerenderTimePaths.has(path)||!timeRoute(path)),'/workspace'])].map(path => ({path: path.split('/').filter(Boolean)}));
}

// Regional clocks render on every visit. Load the calculator catalog, article
// renderers and engines only when a request actually needs a content page.
const clockMessages = (locale: Locale) => locale === 'en' ? {} : timePageMessages[locale];

export function localizedMetadata(locale: Locale) {
  return async ({params}: PageProps) => {
    const path = '/' + ((await params).path || []).join('/');
    const clock = timeRoute(path);
    if (clock) {
      const t = translator(clockMessages(locale));
      const values = {place: 'zone' in clock ? clock.zone?.place || '' : ''};
      return pageMetadata(t(clock.title, values) + ' | Finflo', t(clock.description, values), path, true, locale);
    }
    const {contentMetadata} = await import('./content-pages');
    return contentMetadata(locale, path);
  };
}

export function localizedPage(locale: Locale) {
  return async function LocalizedPage({params, searchParams}: PageProps) {
    const segments = (await params).path || [];
    const path = '/' + segments.join('/');
    // Proxy handles public requests first. Guard the renderer as well so a
    // disabled locale cannot expose content through an alternate serving path.
    if (!isPublishedLocale(locale)) {
      const query = new URLSearchParams();
      for (const [key, value] of Object.entries(await searchParams || {})) {
        if (Array.isArray(value)) value.forEach(item => query.append(key, item));
        else if (value !== undefined) query.append(key, value);
      }
      const destination = '/' + segments.map(encodeURIComponent).join('/');
      redirect(destination + (query.size ? `?${query}` : ''));
    }
    if (timeRoute(path)) return <TimePage path={path} locale={locale} messages={clockMessages(locale)}/>;
    if (path.startsWith('/time/')) notFound();
    const {renderContentPage} = await import('./content-pages');
    return renderContentPage(locale, path);
  };
}
