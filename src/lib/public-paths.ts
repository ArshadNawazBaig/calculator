import {mortgageStates, stateMortgagePath} from '@/lib/mortgage-states';
import {studentDirectory} from '@/lib/student-tools';
import {timePaths} from '@/lib/time/catalog';
import {categorySlug} from '@/lib/catalog-paths';
import {categories} from '@/lib/site';
import {catalog, isIndexableTool} from '@/lib/calculators/registry';
import {information} from '@/data/information';
import {guides} from '@/data/guides';
import {spinWheels, wheelHref} from '@/lib/spin-wheels/catalog';

export function getPublicPagePaths() {
  const subcategories = catalog.map(tool => `/calculators/${tool.category}/${categorySlug(tool.subcategory)}`);
  return [
    '/', '/calculators', studentDirectory.path, '/guides', '/sitemap', '/faq', '/spin-wheels',
    '/mortgage', ...mortgageStates.map(stateMortgagePath),
    ...timePaths,
    ...spinWheels.map(wheel => wheelHref(wheel.slug)),
    ...categories.map(category => `/calculators/${category.id}`),
    ...new Set(subcategories),
    ...Object.keys(information).map(slug => '/' + slug),
    ...Object.keys(guides).map(slug => '/guides/' + slug),
    ...catalog.filter(tool => isIndexableTool(tool.slug)).map(tool => '/' + tool.slug),
  ];
}
