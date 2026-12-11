import {site} from './site';
import type {Definition} from './calculators/types';

export function websiteData(description = site.description) {
  return {
    '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`,
    name: site.websiteName, alternateName: site.name, url: site.url,
    inLanguage: 'en', description,
  };
}

export function organizationData() {
  return {
    '@type': 'Organization', '@id': `${site.url}/#organization`,
    name: site.name, url: site.url, logo: `${site.url}/icon-512.png`,
  };
}

export function calculatorApplicationData(title: string, path: string, definition: Definition) {
  const url = site.url + path;
  return {
    '@context': 'https://schema.org', '@type': 'WebApplication', '@id': url + '#calculator',
    name: title, url, description: definition.description, inLanguage: 'en',
    creator: organizationData(), featureList: definition.modes.map(mode => mode.title),
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript for interactive calculations',
    isAccessibleForFree: true, offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
  };
}

export function breadcrumbData(items: {name: string; path: string}[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(({name, path}, i) => ({
      '@type': 'ListItem', position: i + 1, name, item: site.url + path,
    })),
  };
}

export function guideData(title: string, description: string, path: string) {
  const url = site.url + path;
  return {
    '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`,
    headline: title, description, url, mainEntityOfPage: url, inLanguage: 'en',
    author: {...organizationData(), url: site.url + '/about'},
    publisher: organizationData(),
  };
}
