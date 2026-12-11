import {metric, type Mode, type Values, type Result} from './types';
import {calculateMortgage} from './mortgage';

export type PropertyTaxInputs =
  | {method: 'benchmark'; homePrice: number; percent: number}
  | {method: 'assessment'; taxableValue: number; mills: number}
  | {method: 'bill'; annualBill: number};

function amount(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0) throw new Error('Enter a nonnegative number for ' + label + '.');
  return value;
}

export function annualPropertyTax(input: PropertyTaxInputs) {
  if (input.method === 'bill') return amount(input.annualBill, 'the annual tax bill');
  if (input.method === 'assessment') {
    const taxable = amount(input.taxableValue, 'the taxable value');
    return amount(taxable * (amount(input.mills, 'the local tax rate') / 1000), 'the estimated annual tax');
  }
  const price = amount(input.homePrice, 'the home price');
  return amount(price * (amount(input.percent, 'the benchmark percentage') / 100), 'the estimated annual tax');
}

export type StatePaymentInput = {
  price: number; downPercent: number; rate: number; years: number;
  annualTax: number; annualInsurance: number; hoa: number; pmiPercent: number;
};

export function initialStatePayment(input: StatePaymentInput) {
  const tax = amount(input.annualTax, 'property tax');
  const insurance = amount(input.annualInsurance, 'homeowners insurance');
  const hoa = amount(input.hoa, 'monthly HOA dues');
  const pmiPercent = input.downPercent < 20 ? amount(input.pmiPercent, 'the PMI rate') : 0;
  const loan = calculateMortgage({...input, tax, insurance, hoa});
  const pmi = loan.loan * (pmiPercent / 1200);
  if (!Number.isFinite(loan.totalMonthly + pmi)) throw new Error('The amounts exceed the supported payment range.');
  return {
    principalAndInterest: loan.payment, principal: loan.loan, downPayment: input.price * input.downPercent / 100,
    propertyTax: tax / 12, insurance: insurance / 12, hoa, pmi, total: loan.totalMonthly + pmi,
  };
}

export function calculateStateScenario(mode: Mode, values: Values): Result {
  const tax: PropertyTaxInputs = values.taxMethod === 'bill'
    ? {method: 'bill', annualBill: Number(values.bill)}
    : values.taxMethod === 'assessment'
      ? {method: 'assessment', taxableValue: Number(values.taxable), mills: Number(values.localRate) * (values.taxUnits === 'mills' ? 1 : 10)}
      : {method: 'benchmark', homePrice: Number(values.price), percent: Number(values.taxPercent)};
  const annualTax = annualPropertyTax(tax);
  const dollars = (label: string, value: number) => metric(label, value, 'money');
  if (mode.algorithm === 'state-property-tax') {
    return {metrics: [dollars('Annual property tax', annualTax), dollars('Monthly tax budget', annualTax / 12)],
      explanation: mode.explanation};
  }
  const result = initialStatePayment({price: Number(values.price), downPercent: Number(values.downPercent),
    rate: Number(values.rate), years: Number(values.years), annualTax, annualInsurance: Number(values.insurance),
    hoa: Number(values.hoa), pmiPercent: Number(values.pmiPercent)});
  return {metrics: [
    dollars('Initial monthly payment', result.total), dollars('Principal and interest', result.principalAndInterest),
    dollars('Monthly property tax', result.propertyTax), dollars('Monthly homeowners insurance', result.insurance),
    dollars('Monthly private mortgage insurance', result.pmi), dollars('Monthly HOA dues', result.hoa),
    dollars('Down payment', result.downPayment), dollars('Loan amount', result.principal),
  ], notes: ['This is the initial monthly cost. Property tax and insurance can change. Conventional PMI may end later in the loan.']};
}
