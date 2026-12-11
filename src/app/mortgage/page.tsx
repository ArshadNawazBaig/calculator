import {PageHero} from '@/components/content/page-hero';
import {FilterableToolDirectory} from '@/components/content/filterable-tool-directory';
import {CategoryNavigation} from '@/components/content/category-navigation';
import {pageMetadata} from '@/lib/metadata';
import {acsPeriod, benchmarkPercent, money, mortgageRateYear, mortgageStates, salePeriod} from '@/lib/mortgage-states';
import {stateListing} from '@/lib/tool-listings';

const title = 'Mortgage and property tax calculators by state';
const description = 'Choose a US state to estimate a mortgage with PMI and county property taxes. Compare local mortgage rates, median home sale prices and property tax benchmarks.';
export const metadata = pageMetadata(title, description, '/mortgage');

export default function Page() {
  const tools = mortgageStates.map(state => {
    return {...stateListing(state), filterNames: [state.name, state.code], description: `${money(state.medianSalePrice)} median sale price · ${state.interestRate.toFixed(1)}% mortgage rate · ${benchmarkPercent(state)!.toFixed(2)}% property tax benchmark`};
  });
  return <>
    <PageHero eyebrow="Finance · FINFLO" title={title} description={description} breadcrumbs={[{label: 'Finance', href: '/calculators/finance'}, {label: 'Mortgages by state'}]}/>
    <div className="container directory-page page-content" data-state-directory>
      <CategoryNavigation currentPath="/calculators/finance"/>
      <p className="mb-6 text-sm text-muted">Sale prices are from {salePeriod}, rounded to $1,000. Mortgage rates are {mortgageRateYear} FHFA origination averages. Property tax benchmarks use {acsPeriod} Census medians. Data Provided by Zillow Group. <a className="text-link" href="https://www.zillow.com/research/data/">Zillow Research housing data</a>.</p>
      <FilterableToolDirectory category="finance" tools={tools} grouped={false} searchSubject="states"/>
    </div>
  </>;
}
