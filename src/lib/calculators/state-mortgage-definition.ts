import {acsPeriod, benchmarkPercent, censusTable, mortgageRateYear, salePeriod, stateSlug, type CountyBenchmark, type MortgageState} from '@/lib/mortgage-states';
import {mode, n, s, type Definition, type Field} from './types';

export function stateMortgageDefinition(state: MortgageState, counties: CountyBenchmark[]): Definition {
  const statePercent = benchmarkPercent(state)!;
  const county: Field = {
    key: 'county', label: 'County or statewide tax benchmark', type: 'select',
    default: 'state',
    options: [state, ...counties].map(area => {
      const percent = benchmarkPercent(area);
      const location = 'fips' in area ? area.name : state.name + ' statewide';
      const scope = percent === null ? state.name + ' statewide' : location;
      return {value: 'fips' in area ? area.fips : 'state', label: location,
        inputs: {taxMethod: 'benchmark', taxPercent: String(percent ?? statePercent)},
        hint: (percent === null ? 'This county has a missing or open-ended Census estimate. ' : '') +
          scope + ' benchmark from ' + acsPeriod + ' Census medians. Enter a different percentage if known.'};
    }),
    hint: 'Selecting a county updates the tax estimate. Your home price and lender quote stay in place.',
  };
  const price = {...n('price', 'Home price', state.medianSalePrice, '$', 1),
    hint: salePeriod + ' median sale price in ' + state.name + ', rounded to the nearest thousand dollars. Enter your purchase price.'};
  const taxMethod = s('taxMethod', 'Property tax method', [
    ['benchmark', 'Home price and tax percentage'], ['assessment', 'Taxable assessment and local rate'], ['bill', 'Known annual tax bill'],
  ]);
  const taxes = [
    taxMethod, n('taxPercent', 'Estimated property tax rate', statePercent, '%', 0, 100),
    {...n('taxable', 'Taxable assessed value', 0, '$', 0), default: '', hint: 'Use the taxable value remaining after exemptions.'},
    s('taxUnits', 'Local tax rate units', [['mills', 'Mills (per thousand dollars)'], ['percent', 'Percent of taxable value']]),
    {...n('localRate', 'Combined local tax rate', 0, undefined, 0), default: ''},
    {...n('bill', 'Annual property tax bill', 0, '$', 0), default: '', hint: 'Enter the full annual amount across taxing districts.'},
  ];
  const loan = mode('mortgage', 'Monthly mortgage payment', 'state-mortgage', [
    county, price, n('downPercent', 'Down payment', 10, '%', 0, 100),
    {...n('rate', 'Mortgage interest rate', state.interestRate, '%', 0, 100),
      hint: mortgageRateYear + ' average for conventional home purchases in ' + state.name + ', across loan terms. Enter your current lender quote.'},
    n('years', 'Fixed loan term', 30, 'years', 1, 50), ...taxes,
    {...n('insurance', 'Annual homeowners insurance', 1500, '$', 0), hint: 'Example premium. Enter your insurance quote.'},
    {...n('pmiPercent', 'Annual PMI rate', .5, '%', 0, 100), hint: 'Illustrative rate on the original loan for down payments below 20%. Enter zero if your loan has no monthly PMI.'},
    {...n('hoa', 'Monthly HOA dues', 0, '$', 0), group: 'Other monthly costs'},
  ], 'Initial payment = principal and interest + annual tax ÷ 12 + annual insurance ÷ 12 + monthly PMI + HOA.',
  'A conventional fixed-rate estimate. Compare the first payment with the projected payments section of your Loan Estimate.');
  const property = mode('property-tax', 'Property tax estimate', 'state-property-tax', [county, price, ...taxes],
    'Annual tax = home price × percentage ÷ 100, or taxable assessed value × mills ÷ 1,000. Monthly budget = annual tax ÷ 12.',
    'Use the combined annual bill when taxing districts use different taxable bases or add fixed assessments.');
  return {
    slug: stateSlug(state.name) + '-mortgage-calculator',
    description: 'Estimate a mortgage payment and property taxes in ' + state.name + ' with local benchmarks, PMI, insurance and HOA dues.',
    modes: [loan, property],
    sources: [
      {title: 'Zillow Research monthly median sale price for single-family homes and condos. Data Provided by Zillow Group.', url: 'https://www.zillow.com/research/data/'},
      {title: 'FHFA National Mortgage Database, annual new mortgages by state', url: 'https://www.fhfa.gov/data/nmdb'},
      {title: 'Census median owner-occupied home value, B25077', url: censusTable('B25077')},
      {title: 'Census median annual real estate taxes, B25103', url: censusTable('B25103')},
      {title: 'Census owner-occupied households, B25003', url: censusTable('B25003')},
      {title: 'CFPB guide to private mortgage insurance', url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/'},
    ],
  };
}
