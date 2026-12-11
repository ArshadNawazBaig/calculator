import snapshot from '@/data/mortgage-states.json';

export type MortgageState = (typeof snapshot.states)[number];
export type CountyBenchmark = {
  fips: string;
  name: string;
  homeValue: number | null;
  annualTax: number | null;
  ownerHouseholds: number | null;
};

export const mortgageStates = snapshot.states;
export const salePeriod = new Intl.DateTimeFormat('en-US', {month: 'long', year: 'numeric', timeZone: 'UTC'})
  .format(new Date(snapshot.saleMonth + 'T00:00:00Z'));
export const acsPeriod = `${snapshot.acsYear - 4}–${snapshot.acsYear}`;
export const censusTable = (table: string) => `https://data.census.gov/table/ACSDT5Y${snapshot.acsYear}.${table}`;
export const mortgageRateYear = snapshot.rateYear;
export const stateSlug = (name: string) => name.toLowerCase().replaceAll(' ', '-');
export const stateMortgagePath = (state: MortgageState) => '/mortgage/' + stateSlug(state.name);

const dollars = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0});
export const money = (amount: number) => dollars.format(amount);

export function taxLabel(value: number | null) {
  if (value === null) return 'Unavailable';
  if (value === 199) return 'Under $200';
  if (value === 10001) return '$10,000 or more';
  return money(value);
}

export function benchmarkPercent(area: Pick<CountyBenchmark, 'homeValue' | 'annualTax'>) {
  if (!area.homeValue || area.annualTax === null || [199, 10001].includes(area.annualTax)) return null;
  return Number((area.annualTax / area.homeValue * 100).toFixed(3));
}
