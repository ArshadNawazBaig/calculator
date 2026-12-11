import {describe, expect, it} from 'vitest';
import counties from '@/data/mortgage-counties.json';
import {stateMortgageDefinition} from '@/lib/calculators/state-mortgage-definition';
import {calculate} from '@/lib/calculators/engine';
import {defaults, type Values} from '@/lib/calculators/types';
import {displayField, updateInputs} from '@/lib/calculators/input-display';
import {annualPropertyTax, initialStatePayment} from '@/lib/calculators/state-mortgage';
import {benchmarkPercent, mortgageStates, stateMortgagePath, taxLabel} from '@/lib/mortgage-states';
import {getPublicPagePaths} from '@/lib/public-paths';
import {searchCalculators} from '@/lib/calculator-search';

const base = {price: 300000, downPercent: 10, rate: 0, years: 30, annualTax: 3000, annualInsurance: 1200, hoa: 20, pmiPercent: .5};

describe('state mortgage and property tax estimates', () => {
  it('computes benchmark, millage and annual bill independently of financing', () => {
    expect(annualPropertyTax({method: 'benchmark', homePrice: 300000, percent: 1.25})).toBe(3750);
    expect(annualPropertyTax({method: 'assessment', taxableValue: 120000, mills: 25})).toBe(3000);
    expect(annualPropertyTax({method: 'bill', annualBill: 0})).toBe(0);
    expect(() => annualPropertyTax({method: 'assessment', taxableValue: NaN, mills: 10})).toThrow();
    expect(() => annualPropertyTax({method: 'bill', annualBill: -1})).toThrow();
  });

  it('includes initial PMI below 20% down, drops it at 20%, and retains ongoing costs for a cash buyer', () => {
    const payment = initialStatePayment(base);
    expect(payment).toMatchObject({principal: 270000, principalAndInterest: 750, total: 1232.5});
    expect(payment.pmi).toBeCloseTo(112.5, 8);
    expect(initialStatePayment({...base, rate: 6, downPercent: 19.99}).pmi).toBeGreaterThan(0);
    expect(initialStatePayment({...base, downPercent: 20, pmiPercent: NaN}).pmi).toBe(0);
    expect(initialStatePayment({...base, downPercent: 100})).toMatchObject({principalAndInterest: 0, total: 370});
    expect(() => initialStatePayment({...base, annualInsurance: -50})).toThrow();
  });

  it('enumerates each sourced state and county once with distinct state and search URLs', () => {
    const paths = getPublicPagePaths();
    expect(mortgageStates).toHaveLength(50);
    expect(new Set(Object.values(counties).flat().map(row => row.fips)).size).toBe(3143);
    for (const state of mortgageStates) {
      const entries = counties[state.code as keyof typeof counties];
      expect(entries.length).toBeGreaterThan(0);
      expect(paths.filter(path => path === stateMortgagePath(state))).toHaveLength(1);
      expect(searchCalculators(state.name + ' property tax estimator')[0].href).toBe(stateMortgagePath(state));
      expect(benchmarkPercent(state)).toBeGreaterThan(0);
    }
    expect(counties.NM.some(county => county.name === 'Doña Ana County')).toBe(true);
    expect(counties.FL.find(row => row.fips === '12086')).toMatchObject({homeValue: 463000, annualTax: 3744});
    expect(mortgageStates.find(row => row.code === 'CA')).toMatchObject({interestRate: 6.4, homeValue: 734700});
  });

  it('loads state sale prices, origination rates and Census taxes through the regular calculator engine', async () => {
    for (const state of mortgageStates) {
      const [loan, tax] = stateMortgageDefinition(state, counties[state.code as keyof typeof counties]).modes;
      const inputs = defaults(loan);
      expect(Number(inputs.price)).toBe(state.medianSalePrice);
      expect(Number(inputs.rate)).toBe(state.interestRate);
      const payment = await calculate('finance', loan, inputs);
      const taxes = await calculate('finance', tax, defaults(tax));
      const taxRate = Number((100 * state.annualTax / state.homeValue).toFixed(3));
      expect(taxes.metrics[0].value).toBeCloseTo(state.medianSalePrice * taxRate / 100, 6);
      expect(payment.metrics[0].value).toBeGreaterThan(Number(taxes.metrics[1].value));
    }
    const ny = mortgageStates.find(s => s.code === 'NY')!;
    const mode = stateMortgageDefinition(ny, counties.NY).modes[0];
    const custom: Values = {...defaults(mode), price: '700000', rate: '5.5'};
    const county = updateInputs(mode, custom, 'county', '36103');
    expect(county).toMatchObject({price: '700000', rate: '5.5', taxPercent: custom.taxPercent});
    expect(displayField(mode, mode.fields.find(f => f.key === 'taxPercent')!, county).hint).toContain('New York statewide');
    expect(mortgageStates.find(s => s.code === 'TX')!.medianSalePrice).toBe(328000);
  });

  it('keeps open-ended and suppressed Census estimates out of numerical rates', () => {
    for (const tax of [199, 10001, null]) expect(benchmarkPercent({annualTax: tax, homeValue: 200000})).toBeNull();
    expect(benchmarkPercent({annualTax: 1200, homeValue: null})).toBeNull();
    expect(taxLabel(199)).toBe('Under $200');
    expect(taxLabel(10001)).toBe('$10,000 or more');
  });
});
