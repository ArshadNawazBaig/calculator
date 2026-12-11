import descriptions from '@/data/tool-descriptions.json';
import {mode, n, s, type Definition} from './types';

const cash = (key: string, label: string, value: number, min = 0) => n(key, label, value, '$', min, 1e12);
const rate = (key: string, label: string, value: number) => n(key, label, value, '%', 0, 100);
const term = () => n('years', 'Loan term', 30, 'years', 1, 50);

export const homeFinanceDefinitions: Definition[] = [
  {
    slug: 'closing-cost-calculator',
    description: descriptions['closing-cost-calculator'],
    modes: [mode('buyer', 'Buyer cash to close', 'closing-cost', [
      cash('price', 'Purchase price', 400000, 1),
      rate('down', 'Down payment', 10),
      cash('lender', 'Lender fees and points', 3200),
      cash('services', 'Appraisal, title and settlement fees', 2400),
      cash('taxes', 'Recording and transfer charges', 800),
      cash('prepaids', 'Prepaid interest and insurance', 1500),
      cash('escrow', 'Initial escrow deposit', 2100),
      cash('seller', 'Seller credit toward costs', 2000),
      cash('credit', 'Lender credit', 500),
      cash('deposit', 'Earnest money already paid', 5000),
    ], 'Cash to close = down payment + fees + prepaids + escrow − credits − deposit.',
    'Use charges before credits. The deposit counts toward the cash already paid. The loan amount assumes all closing costs are paid separately.',
    ['Use credits your lender will apply. Check the final amount and any prorated adjustments on your Closing Disclosure.'])],
    sources: [
      {title: 'CFPB guide to the Loan Estimate', url: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/'},
      {title: 'CFPB guide to the Closing Disclosure', url: 'https://www.consumerfinance.gov/owning-a-home/closing-disclosure/'},
    ],
  },
  {
    slug: 'home-sale-proceeds-calculator',
    description: descriptions['home-sale-proceeds-calculator'],
    modes: [mode('seller', 'Seller net proceeds', 'home-sale-proceeds', [
      cash('price', 'Sale price', 450000, 1),
      cash('payoff', 'Mortgage payoff', 265000),
      cash('liens', 'Other loans and liens', 0),
      n('commission', 'Total negotiated agent fees', 4, '%', 0, 99.99),
      cash('closing', 'Other seller closing costs', 4500),
      cash('credits', 'Buyer credits and repair allowances', 3000),
      cash('target', 'Desired net proceeds', 160000),
    ], 'Net proceeds = sale price × (1 − fee rate) − payoffs − closing costs − credits.',
    'Only percentage-based agent fees change when solving for the target price. Include flat fees and any known prorations in other seller costs.',
    ['This is the cash left at settlement before any income taxes. Capital gains depend on your tax basis and other facts.'])],
    sources: [
      {title: 'Freddie Mac on the costs of selling a home', url: 'https://myhome.freddiemac.com/selling/costs-of-selling'},
      {title: 'Freddie Mac on closing a home sale', url: 'https://myhome.freddiemac.com/selling/closing-your-loan-when-selling'},
    ],
  },
  {
    slug: 'mortgage-recast-calculator',
    description: descriptions['mortgage-recast-calculator'],
    modes: [mode('recast', 'Recast or keep paying', 'mortgage-recast', [
      cash('balance', 'Current principal balance', 300000, 1),
      rate('rate', 'Annual interest rate', 6),
      n('months', 'Remaining term', 300, 'months', 1, 600),
      cash('lump', 'Lump sum toward principal', 50000, 0.01),
      cash('fee', 'Recast fee', 250),
    ], 'Recast payment = (balance − lump sum) × r ÷ (1 − (1 + r)⁻ⁿ).',
    'The monthly rate r is the annual percentage divided by 1,200. The remaining n payments stay on the original schedule. At zero interest, divide the new balance by n.',
    ['The comparison assumes a fully amortizing fixed-rate loan with no previous extra payments. The fee is paid separately. Ask your servicer about eligibility and minimums.'])],
    sources: [
      {title: 'Fannie Mae servicing guide on re-amortizing a loan after a principal payment', url: 'https://servicing-guide.fanniemae.com/svc/f-1-09/processing-mortgage-loan-payments-and-payoffs'},
      {title: 'Fannie Mae guidance for additional principal payments', url: 'https://servicing-guide.fanniemae.com/svc/c-1.2-01/processing-additional-principal-payments'},
    ],
  },
  {
    slug: 'mortgage-points-calculator',
    description: descriptions['mortgage-points-calculator'],
    modes: [mode('compare', 'Discount points comparison', 'mortgage-points', [
      cash('loan', 'Loan amount', 320000, 1),
      term(),
      rate('baseRate', 'Rate without points', 6.5),
      rate('quoteRate', 'Rate with points', 6.25),
      n('points', 'Discount points', 1, 'points', 0, 100),
      n('horizon', 'Time before selling or refinancing', 60, 'months', 1, 600),
    ], 'Points cost = loan × points ÷ 100. Net savings = interest avoided through the selected month − points cost.',
    'Compare two fixed-rate quotes for the same loan. Simple break-even counts payment savings alone. Net savings also accounts for how much principal you still owe.',
    ['Pay points in cash for this comparison. Other fees, taxes and the return you might earn on that cash are excluded.'])],
    sources: [{title: 'CFPB guide to discount points and lender credits', url: 'https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/'}],
  },
  {
    slug: 'mortgage-buydown-calculator',
    description: descriptions['mortgage-buydown-calculator'],
    modes: [mode('temporary', 'Temporary mortgage buydown', 'mortgage-buydown', [
      cash('loan', 'Loan amount', 320000, 1),
      rate('rate', 'Full mortgage rate', 6.5),
      term(),
      s('plan', 'Buydown plan', [['2', '2-1 buydown'], ['3', '3-2-1 buydown'], ['1', '1-0 buydown']]),
    ], 'Monthly subsidy = full principal and interest payment − payment at the temporary rate.',
    'Use the original loan amount and term for each payment calculation. The discount drops by one percentage point every 12 months. Sum the monthly gaps to estimate the subsidy fund.',
    ['The loan accrues interest at the full note rate. The table excludes taxes, insurance and other housing costs. Confirm the actual schedule with your lender.'])],
    sources: [
      {title: 'Freddie Mac research on temporary mortgage rate buydowns', url: 'https://www.freddiemac.com/research/insight/20230731-temporary-mortgage-rate-buydown-activity-spiked-in'},
      {title: 'Fannie Mae guide to temporary interest rate buydowns', url: 'https://selling-guide.fanniemae.com/sel/b2-1.4-04/temporary-interest-rate-buydowns'},
    ],
  },
];
