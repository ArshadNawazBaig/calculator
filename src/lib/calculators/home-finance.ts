import Decimal from 'decimal.js';
import {integer, num} from './helpers';
import {loanLedger} from './loan-ledger';
import {mortgagePayment} from './mortgage';
import {metric, type Result, type Values} from './types';

const money = (label: string, value: number) => metric(label, value, 'money');
const months = (label: string, value: number) => metric(label, value, 'number', 'months');

function closingCost(v: Values): Result {
  const price = num(v, 'price');
  const down = new Decimal(price).times(num(v, 'down')).div(100);
  const charges = [
    {label: 'Lender fees and points', value: num(v, 'lender')},
    {label: 'Appraisal, title and settlement', value: num(v, 'services')},
    {label: 'Recording and transfer', value: num(v, 'taxes')},
    {label: 'Prepaids', value: num(v, 'prepaids')},
    {label: 'Initial escrow', value: num(v, 'escrow')},
  ];
  const gross = Decimal.sum(...charges.map(charge => charge.value));
  const seller = num(v, 'seller'), credit = num(v, 'credit'), deposit = num(v, 'deposit');
  const costs = gross.minus(seller).minus(credit);
  if (costs.lt(0)) throw Error('Enter only credits that can be applied to the closing costs.');
  const due = down.plus(costs).minus(deposit).toNumber();
  return {
    metrics: [
      money('Cash to close', due), money('Closing costs after credits', costs.toNumber()), money('Down payment', down.toNumber()),
      money('Closing costs before credits', gross.toNumber()), money('Loan amount', new Decimal(price).minus(down).toNumber()),
    ],
    table: {
      headers: ['Cash to close breakdown', 'Amount ($)'],
      rows: [['Down payment', down.toNumber()], ...charges.map(({label, value}) => [label, value]),
        ['Seller credit', -seller], ['Lender credit', -credit], ['Earnest money', -deposit], ['Cash to close', due]],
    },
    notes: due < 0 ? ['Your deposit exceeds the estimated cash needed. Confirm how the difference will be settled.'] : [],
  };
}

function saleProceeds(v: Values): Result {
  const price = num(v, 'price'), payoff = num(v, 'payoff'), liens = num(v, 'liens');
  const rate = num(v, 'commission') / 100, closing = num(v, 'closing'), credits = num(v, 'credits');
  const costs = price * rate + closing + credits;
  const net = price - costs - payoff - liens;
  const target = (num(v, 'target') + payoff + liens + closing + credits) / (1 - rate);
  return {
    metrics: [
      money('Net sale proceeds', net), money('Selling costs', costs), money('Total payoffs', payoff + liens),
      money('Sale price for target proceeds', target), money('Above or below cash goal', net - num(v, 'target')),
    ],
    table: {
      headers: ['Settlement item', 'Amount ($)'],
      rows: [['Sale price', price], ['Agent fees', -price * rate], ['Other closing costs', -closing],
        ['Buyer credits', -credits], ['Mortgage payoff', -payoff], ['Other liens', -liens], ['Net proceeds', net]],
    },
    notes: net < 0 ? ['The sale leaves a shortfall. The negative amount estimates the cash needed to cover it.'] : [],
  };
}

function recast(v: Values): Result {
  const balance = num(v, 'balance'), rate = num(v, 'rate'), term = integer(num(v, 'months'), 1, 600);
  const lump = num(v, 'lump'), fee = num(v, 'fee');
  if (lump > balance - 0.01) throw Error('The lump sum must leave a principal balance to recast.');
  const principal = balance - lump;
  const original = mortgagePayment(balance, rate, term);
  const revised = mortgagePayment(principal, rate, term);
  const fullInterest = original * term - balance;
  const recastInterest = revised * term - principal;
  const accelerated = loanLedger(principal, rate, term, undefined, original);
  return {
    metrics: [
      money('New monthly payment', revised), money('Monthly reduction', original - revised),
      money('Current monthly payment', original), money('Remaining principal', principal),
      money('Recast interest savings after fee', fullInterest - recastInterest - fee),
      months('Months saved by keeping the old payment', term - accelerated.months),
    ],
    table: {
      headers: ['Payment plan', 'Monthly payment ($)', 'Months', 'Interest ($)', 'Fee ($)'],
      rows: [
        ['No lump sum', original, term, fullInterest, 0],
        ['Lump sum and recast', revised, term, recastInterest, fee],
        ['Lump sum and old payment', accelerated.rows[0].regularPayment, accelerated.months, accelerated.interest, 0],
      ],
    },
    notes: ['Payments include principal and interest only. The last payment can be smaller when you keep the old payment.'],
  };
}

function points(v: Values): Result {
  const loan = num(v, 'loan'), term = integer(num(v, 'years'), 1, 50) * 12;
  const horizon = integer(num(v, 'horizon'), 1, 600);
  if (horizon > term) throw Error('The comparison month must fall within the loan term.');
  const cost = loan * num(v, 'points') / 100;
  const base = loanLedger(loan, num(v, 'baseRate'), term);
  const quote = loanLedger(loan, num(v, 'quoteRate'), term);
  const reduction = base.payment - quote.payment;
  const breakEven = cost === 0 ? 0 : reduction > 0 ? Math.ceil(cost / reduction) : Infinity;
  const baseBalance = base.rows[horizon - 1].endingBalance;
  const quoteBalance = quote.rows[horizon - 1].endingBalance;
  const net = reduction * horizon + (baseBalance - quoteBalance) - cost;
  return {
    metrics: [
      money('Net savings at exit', net), money('Monthly payment savings', reduction), money('Points cost', cost),
      breakEven <= term ? months('Simple break-even', breakEven) : metric('Simple break-even', 'Not within loan term'),
      money('Payment savings at exit', reduction * horizon), money('Difference in balances', baseBalance - quoteBalance),
    ],
    table: {
      headers: ['Quote', 'Monthly payment ($)', 'Points ($)', 'Payments to exit ($)', 'Balance at exit ($)'],
      rows: [['Without points', base.payment, 0, base.payment * horizon, baseBalance],
        ['With points', quote.payment, cost, quote.payment * horizon, quoteBalance]],
    },
    notes: net < 0 ? ['At the selected month the quote without points costs less, including the payoff balance.'] : [],
  };
}

function buydown(v: Values): Result {
  const loan = num(v, 'loan'), rate = num(v, 'rate'), years = integer(num(v, 'years'), 1, 50);
  const plan = integer(num(v, 'plan'), 1, 3);
  if (years <= plan) throw Error('The loan term must be longer than the temporary buydown.');
  if (rate < plan) throw Error('The full rate must cover the first year’s discount. Choose a smaller buydown or check the rate.');
  const full = mortgagePayment(loan, rate, years * 12);
  let total = 0, previous = 0;
  const rows = Array.from({length: plan + 1}, (_, i) => {
    const temporaryRate = rate - (plan - i);
    const payment = mortgagePayment(loan, temporaryRate, years * 12);
    const subsidy = full - payment;
    total += subsidy * 12;
    const period = i === plan && years > plan + 1 ? `${i + 1}–${years}` : String(i + 1);
    const increase = i === 0 ? '—' : payment - previous;
    previous = payment;
    return {period, temporaryRate, payment, increase, subsidy};
  });
  return {
    metrics: [
      money('First-year monthly payment', rows[0].payment), money('Full monthly payment', full),
      money('Total subsidy required', total), money('First monthly increase', rows[1].payment - rows[0].payment),
    ],
    table: {
      headers: ['Loan year', 'Payment rate (%)', 'You pay monthly ($)', 'Increase ($)', 'Monthly subsidy ($)', 'Annual subsidy ($)'],
      rows: rows.map(row => [row.period, row.temporaryRate, row.payment, row.increase, row.subsidy, row.subsidy * 12]),
    },
  };
}

export const homeFinanceCalculators = new Map<string, (values: Values) => Result>([
  ['closing-cost', closingCost], ['home-sale-proceeds', saleProceeds], ['mortgage-recast', recast],
  ['mortgage-points', points], ['mortgage-buydown', buydown],
]);
