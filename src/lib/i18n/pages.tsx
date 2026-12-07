import {SponsoredCardGrid} from '@/components/content/sponsored-card-grid';
import {InfoPage} from '@/components/content/info-page';
import {SponsoredBanner} from '@/components/ui/ad-slot';
import {FaqPage} from '@/components/content/faq-page';
import {getFaqContent} from '@/lib/faq';
import homeSeo from '@/data/locales/home-seo.json';
import timePageMessages from '@/data/locales/time-pages.json';
import {ToolChooser} from '@/components/content/tool-chooser';
import {SitemapIndex} from '@/components/content/sitemap-index';
import {isStudentCalculator, studentDirectory} from '@/lib/student-tools';
import {StudentDirectory} from '@/components/content/student-directory';
import {CategoryNavigation} from '@/components/content/category-navigation';
import {StudentTools} from '@/components/content/student-tools';
import {getCalculatorSeoTitle} from '@/lib/toolkit-editorial';
import {MethodologyNote} from '@/components/content/methodology-note';
import {TimePage} from '@/components/time/time-page';
import {TimeCollection} from '@/components/time/time-collection';
import {timeRoute, prerenderTimePaths} from '@/lib/time/catalog';
import {WheelCollection} from '@/components/spin-wheels/wheel-collection';
import {wheelMap} from '@/lib/spin-wheels/catalog';
import {WheelPage} from '@/components/spin-wheels/wheel-page';
import {SpinWheelsPage, wheelLibraryTitle, wheelLibraryDescription} from '@/components/spin-wheels/library-page';
import {toolListings} from '@/lib/tool-listings';
import {DirectoryGuidance, directoryContent} from '@/components/content/directory-guidance';
import {Suspense} from 'react';
import {notFound, redirect} from 'next/navigation';
import Link from '@/components/i18n/link';
import {PageHero} from '@/components/content/page-hero';
import {SystemPage} from '@/components/content/system-page';
import {RetryButton} from '@/components/content/retry-button';
import {SearchHero} from '@/components/content/search-hero';
import {SearchResults} from '@/components/content/search-results';
import {ToolDirectory} from '@/components/content/tool-directory';
import {FilterableToolDirectory} from '@/components/content/filterable-tool-directory';
import {CalculatorNavigation} from '@/components/calculators/calculator-navigation';
import {CalculatorForm} from '@/components/calculators/calculator';
import {compactDefaultExample} from '@/lib/calculators/loan-schedule';
import {CalculatorCard} from '@/components/calculators/calculator-card';
import {JsonLd} from '@/components/content/json-ld';
import {LocalizedHome} from '@/components/i18n/localized-home';
import {WorkspacePage} from '@/components/workspace/workspace';
import {CalculatorArticle} from '@/components/i18n/calculator-article';
import {CalculatorGuideArticleData, CalculatorGuideByline} from '@/components/content/math-search-content';
import {mathSearchContent} from '@/data/math-search-content';
import {CalculatorExample} from '@/components/content/calculator-example';
import {CalculatorVisual} from '@/components/content/calculator-visual';
import {TranslationMessages} from '@/components/i18n/provider';
import {getContentDictionary, calculatorMessages} from './content';
import {cardMessages, getDictionary} from './dictionaries';
import {localizeToolDefaults} from './tool-defaults';
import {breadcrumbData, guideData, organizationData, websiteData} from '@/lib/structured-data';
import translatedPages from '@/data/locales/translated-pages.json';
import {catalog, toolMap, definitionMap, relatedTools, noInitialExampleTools, sensitiveTools, blocked} from '@/lib/calculators/registry';
import {calculate} from '@/lib/calculators/engine';
import {defaults} from '@/lib/calculators/types';
import {calculatorCardData} from '@/lib/calculator-cards';
import {categorySlug} from '@/lib/catalog-paths';
import {categories, site} from '@/lib/site';
import {information} from '@/data/information';
import {guides, guideCalculators} from '@/data/guides';
import {pageMetadata} from '@/lib/metadata';
import {isPublishedLocale, isTranslatedPage, localizedPath, translator, type Locale} from './config';

type PageProps = {params: Promise<{path?: string[]}>; searchParams?: Promise<Record<string, string | string[] | undefined>>};
export const localizedLandingPaths = ['/', '/calculators', studentDirectory.path, ...categories.map(c => `/calculators/${c.id}`), ...new Set(catalog.map(tool => `/calculators/${tool.category}/${categorySlug(tool.subcategory)}`))];
export function localizedStaticParams(locale: Locale) {
  if (!isPublishedLocale(locale)) return [];
  return [...new Set([...localizedLandingPaths,...translatedPages.filter(path=>!path.startsWith('/time')||prerenderTimePaths.has(path)||!timeRoute(path)),'/workspace'])].map(path => ({path: path.split('/').filter(Boolean)}));
}
function routeInfo(path: string) {
  const time = timeRoute(path);
  if (time) return {...time, time: true};
  if (path === '/spin-wheels') return {title: wheelLibraryTitle, description: wheelLibraryDescription};
  if (path.startsWith('/spin-wheels/')) {
    const wheel = wheelMap.get(path.slice('/spin-wheels/'.length));
    return wheel ? {title: wheel.seoTitle, description: wheel.description, wheel} : null;
  }
  if (path === '/faq') return {title: 'FAQs', description: ''};
  if (path === '/workspace') return {title: 'My workspace', description: 'Your favorite tools, saved calculations, and scenarios in one place.'};
  if (path === '/') return {title: 'Find your answer.', description: 'Free calculators for money, health, math, and everyday life.'};
  if (path === '/sitemap') return {title:'Sitemap', description:'Browse Finflo’s calculators, categories, guides, and website information.'};
  if (path === studentDirectory.path) return {title: studentDirectory.title, description: studentDirectory.description};
  if (path === '/calculators') return {title:'All calculators', description:directoryContent[path].description};
  const parts = path.split('/').filter(Boolean);
  const category = categories.find(c => c.id === parts[1]);
  if (parts[0] === 'calculators' && category && parts.length <= 3) {
    const subcategory = parts[2] && catalog.find(tool => tool.category === category.id && categorySlug(tool.subcategory) === parts[2])?.subcategory;
    if (parts[2] && !subcategory) return null;
    return {title: subcategory || category.label, description: directoryContent[path]?.description || category.description, category, subcategory};
  }
  if (path === '/search') return {title: 'Search calculators', description: 'Find the right tool for your next question.'};
  if (path === '/guides') return {title: 'Guides', description: 'Practical guides to the formulas, assumptions, and limits behind your calculations.'};
  if (parts[0] === 'guides' && parts.length === 2 && guides[parts[1]] && isTranslatedPage(path)) return {title: guides[parts[1]].title, description: guides[parts[1]].description, info: guides[parts[1]]};
  if (parts.length !== 1) return null;
  const slug = parts[0];
  if (information[slug]) return {title: ({about:'About Finflo',contact:'Contact',privacy:'Privacy',terms:'Terms','editorial-policy':'Editorial policy',accessibility:'Accessibility',disclaimer:'Disclaimer',cookies:'Cookies'} as Record<string,string>)[slug] || information[slug].title, description: information[slug].description, info: information[slug]};
  const tool = toolMap.get(slug);
  if (tool) return {title: `tool.${slug}`, description: definitionMap.get(slug)?.description || blocked[slug] || calculatorCardData(tool).description, tool};
  if(slug==='maintenance')return {title:'We’ll be back shortly.',description:'Finflo is temporarily unavailable for maintenance. Please try again later.'};
  if (['offline','network-error'].includes(slug)) return {title: 'You’re offline.', description: 'You’re offline. Loaded calculators can keep working; new pages may need a connection.'};
  return null;
}
function routeDictionary(locale: Locale, route: NonNullable<ReturnType<typeof routeInfo>>) {
  // Clocks render on each request. Their metadata and controls share the
  // clock-specific dictionary generated by the translation audit.
  if ('time' in route && locale !== 'en') return timePageMessages[locale];
  return getContentDictionary(locale);
}
export function localizedMetadata(locale: Locale) {
  return async ({params}: PageProps) => {
    const path = '/' + ((await params).path || []).join('/'), route = routeInfo(path);
    if (!route) {
      const t = translator(await getDictionary(locale));
      return {title: [t('Page not found.'), site.name].join(' | '), description: t('This page may have moved. Browse the directory to find a calculator.'), robots: {index: false, follow: true}};
    }
    if (path === '/faq') {
      const copy = await getFaqContent(locale);
      return pageMetadata(copy.seoTitle, copy.description, path, true, locale);
    }
    const t = translator(await routeDictionary(locale, route));
    if ('time' in route) {const values = {place: 'zone' in route ? route.zone?.place || '' : ''}; return pageMetadata(t(route.title, values) + ' | Finflo', t(route.description, values), path, true, locale);}
    const searchTitle = 'tool' in route && route.tool ? getCalculatorSeoTitle(route.tool.slug) || route.title : path === '/methodology' ? 'Our methodology' : route.title;
    const title=path==='/'?homeSeo[locale]:'category' in route&&route.subcategory?`${t(route.subcategory)} · ${t(route.category.name)}`:t(searchTitle);
    const visualTitle='tool' in route&&route.tool?t(route.title):undefined;
    return pageMetadata(title, t(route.description), path, isTranslatedPage(path), locale, visualTitle);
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
    const route = routeInfo(path);
    if (!route) notFound();
    if (path === '/faq') return <FaqPage locale={locale}/>;
    const messages = await routeDictionary(locale, route), t = translator(messages);
    if (path === '/maintenance') return <SystemPage code="503" title={t(route.title)} description={t(route.description)}/>;
    if (path === '/offline' || path === '/network-error') return <SystemPage code={path === '/offline' ? t('You’re offline.') : '↻'} title={t(route.title)} description={t(route.description)}><RetryButton label={t('Try again')}/></SystemPage>;
    if ('time' in route) return <TimePage path={path} locale={locale} messages={messages}/>;
    if (path === '/spin-wheels') return <SpinWheelsPage locale={locale} messages={messages}/>;
    if ('wheel' in route && route.wheel) return <WheelPage slug={route.wheel.slug} locale={locale} messages={messages}/>;
    if (path === '/workspace') return <TranslationMessages messages={cardMessages(messages,catalog)}><WorkspacePage tools={catalog.map(calculatorCardData)}/></TranslationMessages>;
    if (path === '/') return <><JsonLd data={websiteData(locale,t(route.description))}/><JsonLd data={{'@context':'https://schema.org',...organizationData()}}/><LocalizedHome messages={messages}/></>;
    if (path === studentDirectory.path) return <StudentDirectory locale={locale} messages={messages}/>;
    if (path === '/calculators' || path === '/sitemap') return <>
      <SearchHero compact id="directory-title" eyebrow={t('The calculator library')} title={t(route.title)} highlight={t(route.title)} description={t(route.description)}/>
      <div className="container directory-page page-content">
        {path==='/sitemap'&&<SitemapIndex locale={locale} messages={messages}/>}
        <CategoryNavigation currentPath={path} locale={locale} messages={messages}/>
        {path==='/calculators'&&<StudentTools locale={locale} messages={messages}/>}
        <SponsoredBanner/>
        <TranslationMessages messages={cardMessages(messages,catalog)}>{categories.map(c => <section className="category-directory" key={c.id} id={c.id}><div className="section-heading"><h2>{t(c.name)}</h2><Link className="text-link" href={`/calculators/${c.id}`}>{t(c.label)}</Link></div><ToolDirectory tools={catalog.filter(tool => tool.category === c.id)}/></section>)}</TranslationMessages>
        <SponsoredBanner placement="in-body"/>
        <WheelCollection messages={messages}/>{path === '/sitemap' && <SponsoredBanner placement="mid-content"/>}<TimeCollection messages={messages}/><DirectoryGuidance path={path} messages={messages} locale={locale}/>
      </div>
    </>;
    if ('category' in route && route.category) {
      const category = route.category;
      const tools = catalog.filter(tool => tool.category === category.id && (!route.subcategory || tool.subcategory === route.subcategory));
      return <><PageHero eyebrow={t('The calculator library')} title={route.subcategory?`${t(route.subcategory)} · ${t(category.name)}`:t(route.title)} description={t(route.description)} breadcrumbs={[{label:t('All calculators'),href:'/calculators'},{label:t(category.name),...(route.subcategory?{href:`/calculators/${category.id}`}:{})},...(route.subcategory?[{label:t(route.subcategory)}]:[])]}/><div className="container directory-page page-content"><CategoryNavigation currentPath={path} locale={locale} messages={messages}/><TranslationMessages messages={cardMessages(messages,tools)}><FilterableToolDirectory category={category.id} tools={tools} grouped={!route.subcategory}/></TranslationMessages><DirectoryGuidance path={path} messages={messages} locale={locale}/></div></>;
    }
    if (path === '/search') return <><PageHero eyebrow="FINFLO" title={t(route.title)} description={t(route.description)}/><div className="container directory-page page-content"><TranslationMessages messages={cardMessages(messages,toolListings)}><Suspense fallback={null}><SearchResults/></Suspense></TranslationMessages></div></>;
    if ('tool' in route && route.tool) {
      const tool = route.tool, sourceDefinition = definitionMap.get(tool.slug), def = sourceDefinition && localizeToolDefaults(sourceDefinition,messages), category = categories.find(c => c.id === tool.category)!;
      const guide = mathSearchContent[tool.slug];
      const currency = tool.slug === 'mortgage-calculator-uk' ? 'GBP' : tool.slug === 'canadian-mortgage-calculator' ? 'CAD' : 'USD';
      const initial = def && !noInitialExampleTools.has(tool.slug) ? await calculate(tool.category, def.modes[0], defaults(def.modes[0])) : null;
      return <>
        <PageHero eyebrow={`${t(category.name)} · ${t('Free online tool')}`} title={t(route.title)} description={t(route.description)} breadcrumbs={[{label:t(category.name),href:`/calculators/${tool.category}`},{label:t(route.title)}]}>
          {def && <CalculatorGuideByline publishedAt={guide?.publishedAt} modifiedAt={guide?.modifiedAt} showOperator={tool.category === 'finance'} locale={locale} messages={messages}/>}
        </PageHero>
        <TranslationMessages messages={cardMessages(messages,relatedTools(tool))}><div className="container tool-page page-content">
          {def&&isStudentCalculator(tool.slug)&&<StudentTools compact locale={locale} messages={messages}/>}
          {def&&<CalculatorNavigation messages={messages}/>}
          {def ? <TranslationMessages messages={calculatorMessages(messages,tool.slug,tool.category)}><CalculatorForm key={`${locale}-${tool.slug}`} definition={def} title={t(`tool.${tool.slug}`)} category={tool.category} initial={compactDefaultExample(def.modes[0], initial)} currency={currency} privateInput={sensitiveTools.has(tool.slug)}/></TranslationMessages> : blocked[tool.slug] ? <div className="availability-panel"><h2>{t('Not available yet')}</h2><p>{t(blocked[tool.slug])}</p></div> : <ToolDirectory tools={relatedTools(tool)} grouped={false}/>}
          <SponsoredBanner/>
          {!def&&tool.slug==='real-estate-calculator'&&<>
            <CalculatorVisual slug={tool.slug} title={t(route.title)} locale={locale}/>
            <CalculatorExample slug={tool.slug} locale={locale} messages={messages}/>
          </>}
          {tool.slug === 'real-estate-calculator' && <SponsoredBanner placement="in-body"/>}
          {tool.slug === 'real-estate-calculator' && <DirectoryGuidance path="/calculators/finance/mortgage-and-real-estate" messages={messages} locale={locale}/>}
          <div className="tool-reading">{def&&<CalculatorArticle definition={def} initial={initial} currency={currency} messages={messages} locale={locale} title={t(route.title)}/>}<aside className="related-tools"><h2>{t('Related calculators')}</h2><div className="related-card-grid">{relatedTools(tool).map(item => <CalculatorCard key={item.slug} tool={calculatorCardData(item)} size="compact"/>)}</div>{def&&<MethodologyNote messages={messages}/>}</aside></div>
          {def&&<CalculatorGuideArticleData slug={tool.slug} title={t(getCalculatorSeoTitle(tool.slug) || route.title)} description={t(route.description)} locale={locale}/>}
          {def&&<JsonLd data={{'@context':'https://schema.org','@type':'WebApplication','@id':site.url+localizedPath(path,locale)+'#calculator',name:t(route.title),url:site.url+localizedPath(path,locale),description:t(route.description),inLanguage:locale,creator:organizationData(),applicationCategory:'UtilitiesApplication',operatingSystem:'Any',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}}/>}
          {def&&<JsonLd data={breadcrumbData([{name:t('Home'),path:'/'},{name:t(category.name),path:`/calculators/${tool.category}`},{name:t(route.title),path}],locale)}/>}
        </div></TranslationMessages>
      </>;
    }
    if ('info' in route && route.info) {
      const guide = path.startsWith('/guides/');
      const slug = guide ? path.slice('/guides/'.length) : path.slice(1);
      const tools = (guideCalculators[slug] || []).slice(0,3).flatMap(toolSlug => {
        const tool = toolMap.get(toolSlug);
        return tool ? [{label: t(`tool.${toolSlug}`), href: `/${toolSlug}`}] : [];
      });
      return <><InfoPage page={route.info} guide={guide} slug={slug} tools={tools} messages={messages} locale={locale}/>{guide&&<><JsonLd data={guideData(t(route.title),t(route.description),path,locale)}/><JsonLd data={breadcrumbData([{name:t('Home'),path:'/'},{name:t('Guides'),path:'/guides'},{name:t(route.title),path}],locale)}/></>}</>;
    }
    if (path === '/guides') return <><PageHero eyebrow="FINFLO" title={t('Guides')} description={t('Practical guides to the formulas, assumptions, and limits behind your calculations.')}/><div className="container directory-page page-content"><SponsoredCardGrid className="guide-grid">{Object.entries(guides).filter(([slug])=>isTranslatedPage(`/guides/${slug}`)).map(([slug,guide]) => <article className="guide-card" key={slug}><h2><Link href={`/guides/${slug}`}>{t(guide.title)}</Link></h2><p>{t(guide.description)}</p></article>)}</SponsoredCardGrid><SponsoredBanner/><ToolChooser slugs={['mortgage-calculator','compound-interest-calculator','bmi-calculator']} locale={locale} messages={messages}/></div></>;
    return <PageHero eyebrow="FINFLO" title={t(route.title)} description={t(route.description)}><Link className="button button-primary" href="/">{t('Go home')}</Link></PageHero>;
  };
}
