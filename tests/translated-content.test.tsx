vi.mock('@/lib/server/blog',()=>({getPublishedPostSitemapEntries:async()=>[]}));
import {describe, expect, it, vi, afterEach} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {getContentDictionary, calculatorMessages} from '@/lib/i18n/content';
import {messageBundle} from '@/lib/i18n/message-bundles';
import {sharedMessages, getDictionary} from '@/lib/i18n/dictionaries';
import {localizedMetadata, localizedPage} from '@/lib/i18n/pages';
import {translator, locales, isTranslatedPage, publishedLocales, localizedPath, splitLocale} from '@/lib/i18n/config';
import {CalculatorArticle} from '@/components/i18n/calculator-article';
import {blocked, definitionMap, isIndexableTool} from '@/lib/calculators/registry';
import {calculate} from '@/lib/calculators/engine';
import {defaults} from '@/lib/calculators/types';
import {site} from '@/lib/site';
import sitemap from '@/app/sitemaps/sitemap';
import {languageAlternates, pageMetadata} from '@/lib/metadata';
import translatedPages from '@/data/locales/translated-pages.json';
import vehiclePolicy from '@/data/vehicle-tax-2026.json';
import {guides} from '@/data/guides';
import {generateMetadata as englishToolMetadata} from '@/app/(en)/[slug]/page';

// Restore the imported site's mutable test setting without re-importing the registry.
const originalIndexing = site.indexable;
afterEach(() => {site.indexable = originalIndexing; vi.restoreAllMocks();});

describe('complete localized content', () => {
  it('ships the matching shared and calculator dictionaries for each language', async () => {
    for (const locale of locales.filter(locale => locale !== 'en')) {
      expect(await messageBundle(locale, 'shared')).toEqual(sharedMessages(await getDictionary(locale)));
      const dictionary = await getContentDictionary(locale);
      for (const category of ['finance', 'health', 'math', 'everyday'] as const) {
        expect(await messageBundle(locale, category)).toEqual(calculatorMessages(dictionary, {category}));
      }
    }
  });

  it('renders a regional clock and its metadata without loading calculator translations', async () => {
    const fullDictionary = vi.spyOn(await import('@/lib/i18n/content'), 'getContentDictionary');
    const props = {params: Promise.resolve({path: ['time', 'asia-karachi']})};
    const metadata = await localizedMetadata('es')(props);
    const page = await localizedPage('es')(props);
    expect(metadata.title).toEqual({absolute: 'Hora actual en Karachi'});
    expect(page.props.messages['About the {place} clock']).toBe('Acerca del reloj {place}');
    expect(fullDictionary).not.toHaveBeenCalled();
  });

  it('translates interpolated messages while retaining values and contact addresses', () => {
    const t = translator({
      '{value0} must be at least {value1}.': '{value0} debe ser al menos {value1}.',
      'Loan amount': 'Importe del préstamo',
      'Taxable income': 'Renta imponible',
      'Contact {contactEmail}.': 'Escribe a {contactEmail}.',
      '{value0} {value1}': 'Never match arbitrary text',
      'Source: ECB. {value0}Reference only.': 'Fuente: BCE. {value0}Solo como referencia.',
    });
    expect(t('Loan amount must be at least 1000.')).toBe('Importe del préstamo debe ser al menos 1000.');
    expect(t('loan amount must be at least 1000.')).toBe('Importe del préstamo debe ser al menos 1000.');
    expect(t('Taxable Income')).toBe('Renta imponible');
    expect(t('Contact support@example.org.')).toBe('Escribe a support@example.org.');
    expect(t('Unrecognized text')).toBe('Unrecognized text');
    expect(t('Source: ECB. Reference only.')).toBe('Fuente: BCE. Solo como referencia.');
  });

  it('ships the relevant calculator labels and engine messages to each form', async () => {
    for (const locale of locales.filter(locale => locale !== 'en')) {
      const messages = await getContentDictionary(locale);
      const mortgage = calculatorMessages(messages, {slug: 'mortgage-calculator', category: 'finance'});
      const t = translator(mortgage);
      const definition = definitionMap.get('mortgage-calculator')!;
      for (const mode of definition.modes) for (const field of mode.fields) {
        expect(mortgage[field.label], `${locale}: ${field.label}`).toBeTruthy();
      }
      expect(t('Loan amount must be at least 1000.')).not.toBe('Loan amount must be at least 1000.');
      expect(mortgage[vehiclePolicy.states[0].notes[0]]).toBeTruthy();
      const files = translator(calculatorMessages(messages, {slug: 'base64-encode-decode', category: 'everyday'}));
      expect(files('The input file must contain ASCII Base64 text.')).not.toBe('The input file must contain ASCII Base64 text.');
      expect(Object.keys(mortgage).length).toBeLessThan(Object.keys(messages).length / 2);
    }
  }, 20_000);

  it('renders translated explanations and FAQ content in server HTML', async () => {
    const definition = definitionMap.get('percent-calculator')!;
    const initial = await calculate('math', definition.modes[0], defaults(definition.modes[0]));
    const messages = await getContentDictionary('es');
    const html = renderToStaticMarkup(<CalculatorArticle definition={definition} initial={initial} currency="USD" locale="es" messages={messages}/>);
    expect(html).not.toContain('English reference content');
    expect(html).not.toContain('How to use this calculator');
    expect(html).not.toContain('Reference example currency');
    expect(html).not.toContain(definition.modes[0].explanation);
  });

  it('publishes every translated locale with reciprocal alternates and excludes system pages', async () => {
    site.indexable = true;
    const entries = await sitemap();
    expect(translatedPages).toContain('/spin-wheels');
    expect(translatedPages).toContain('/invoice-generator');
    const englishOnlyGuides = Object.keys(guides).map(slug=>`/guides/${slug}`).filter(path=>!isTranslatedPage(path));
    expect(entries).toHaveLength(translatedPages.length * publishedLocales.length + englishOnlyGuides.length);
    for (const path of englishOnlyGuides) {
      expect(entries.find(entry=>entry.url===site.url+path)).toEqual({url:site.url+path});
      expect(languageAlternates(path)).toBeUndefined();
      for (const locale of locales.filter(locale=>locale!=='en')) expect(entries.some(entry=>entry.url===`${site.url}/${locale}${path}`)).toBe(false);
    }
    expect(new Set(entries.map(entry => entry.url)).size).toBe(entries.length);
    for (const path of ['/mortgage-calculator', '/real-estate-calculator', '/mileage-calculator', '/guides/compound-interest-and-contributions', '/privacy', '/invoice-generator', '/net-worth-tracker', '/spin-wheels/yes-or-no-wheel']) {
      expect(translatedPages).toContain(path);
      const alternates = languageAlternates(path);
      expect(Object.keys(alternates!)).toEqual([...publishedLocales, 'x-default']);
      for (const locale of publishedLocales) expect(entries.some(entry => entry.url === site.url + localizedPath(path, locale))).toBe(true);
    }
    for (const entry of entries) {
      const {path} = splitLocale(new URL(entry.url).pathname);
      expect(entry.alternates?.languages).toEqual(languageAlternates(path));
    }
    for (const path of ['/search', '/offline', '/maintenance', '/network-error', '/weight-watchers-points-calculator']) {
      expect(isTranslatedPage(path)).toBe(false);
      expect(entries.some(entry => entry.url === site.url + path)).toBe(false);
    }
    expect(pageMetadata('Mortgage calculator', 'Description', '/mortgage-calculator', true, 'en').robots).toEqual({index: true, follow: true});
    for (const locale of locales.filter(locale => locale !== 'en')) {
      expect(pageMetadata('Calculator', 'Description', '/mortgage-calculator', true, locale).robots).toEqual({index: true, follow: true});
    }
    site.indexable = false;
    expect(await sitemap()).toEqual([]);
    expect(pageMetadata('Hipoteca', 'Descripción', '/mortgage-calculator', true, 'es').robots).toEqual({index: false, follow: true});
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
      for (const locale of publishedLocales) expect(entries.some(entry => entry.url === site.url + localizedPath(`/${slug}`, locale))).toBe(false);
    } finally {
      delete blocked[slug];
    }
  });
});
