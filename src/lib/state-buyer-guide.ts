import type {GuidanceSection} from '@/components/content/calculator-guidance';
import {countyComparisons} from '@/data/calculator-studies/state-comparisons';
import {mortgagePayment} from '@/lib/calculators/mortgage';
import {initialStatePayment} from '@/lib/calculators/state-mortgage';
import {
  acsPeriod,
  benchmarkPercent,
  money,
  mortgageRateYear,
  salePeriod,
  taxLabel,
  type CountyBenchmark,
  type MortgageState,
} from '@/lib/mortgage-states';

const currency = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
const usd = (n: number) => currency.format(n);
const percent = (value: number) => value.toFixed(3) + '%';
const difference = (a: number, b: number) =>
  Math.abs(a - b) < 0.005 ? 'the same' : `${usd(Math.abs(a - b))} ${a > b ? 'more' : 'less'}`;
const link = (label: string, href: string) => ({label, href});

// These examples always describe the published starting assumptions, never a visitor's saved loan.
export function stateBuyerGuide(state: MortgageState, counties: CountyBenchmark[]) {
  const {name, medianSalePrice: price, interestRate: rate} = state;
  const taxRate = benchmarkPercent(state)!;
  const annualTax = (price * taxRate) / 100;
  const loan = (downPercent: number, years = 30, amount = price, interest = rate) =>
    initialStatePayment({
      price: amount,
      rate: interest,
      downPercent,
      years,
      annualTax: (amount * taxRate) / 100,
      annualInsurance: 1500,
      hoa: 0,
      pmiPercent: 0.5,
    });
  const base = loan(10),
    twenty = loan(20),
    five = loan(5),
    fifteen = loan(10, 15);
  const {principal, principalAndInterest: payment, propertyTax: tax, pmi, total} = base;
  const summary = `The ${name} mortgage calculator estimates ${usd(total)} a month for a ${money(price)} home with ${money(base.downPayment)} down and a 30-year fixed rate of ${rate}%. That includes ${usd(payment)} for principal and interest, ${usd(tax)} for property taxes, $125 for homeowners insurance and ${usd(pmi)} for private mortgage insurance. The example assumes no association dues.`;
  const local = counties.flatMap((area) => {
    const ratio = benchmarkPercent(area);
    if (ratio === null) return [];
    const monthly = (price * ratio) / 1200;
    return [{...area, ratio, monthly, payment: total - tax + monthly}];
  });
  const largest = [...local].sort((a, b) => (b.ownerHouseholds ?? 0) - (a.ownerHouseholds ?? 0)).slice(0, 8);
  const [first, second] = largest;
  const ordered = [...largest].sort((a, b) => a.ratio - b.ratio);
  const low = ordered[0],
    high = ordered.at(-1)!;
  const missing = counties.filter((c) => benchmarkPercent(c) === null);
  const closest = [...local].sort((a, b) => Math.abs(a.ratio - taxRate) - Math.abs(b.ratio - taxRate))[0];
  const firstInterest = (principal * rate) / 1200;
  const remaining = (month: number) => payment / mortgagePayment(1, rate, 360 - month);
  const paid = (month: number) => principal - remaining(month);
  const interestPaid = (month: number) => payment * month - paid(month);
  const closingAllowance = Math.round(price * 0.02);
  const increase = loan(10, 30, price, rate + 0.5);
  const offer = Math.round((price * 0.95) / 1000) * 1000;
  const lower = loan(10, 30, offer);
  const cash = base.downPayment + closingAllowance;
  const reserve = Math.ceil((total * 3) / 100) * 100;
  const assess = Math.round((price * 0.8) / 1000) * 1000;
  const duplicateTax = tax * 2;
  const monthlyCeiling = Math.ceil(total / 250) * 250;
  const dollarsPerThousand = ((total - base.insurance) / price) * 1000;
  const ceilingPrice = ((monthlyCeiling - base.insurance) * 1000) / dollarsPerThousand;
  const unit = mortgagePayment(1000, rate, 360);
  const pointsPayment = mortgagePayment(principal, rate - 0.25, 360);
  const pointsPrice = principal / 100;
  const chapters: GuidanceSection[] = [
    {
      id: 'monthly-budget',
      title: `How much of the ${name} payment goes toward the house?`,
      paragraphs: [
        `Imagine two listings at ${money(price)}. One shows a monthly payment of ${usd(payment)}. The other shows ${usd(total)}. Both can describe the same loan. The smaller number covers the financing alone. On this example, the other bills absorb ${usd(total - payment)} each month, or ${usd(12 * (total - payment))} over the first year if those costs stay level.`,
        `Start with the amount borrowed. Taking ${money(base.downPayment)} off the asking price leaves ${money(principal)} to finance. At ${rate}%, interest for the first month comes to ${usd(firstInterest)}. Subtract it from ${usd(payment)} and you have ${usd(payment - firstInterest)} going toward principal. After that first scheduled payment the loan balance is about ${usd(remaining(1))}.`,
        `For a quick check on a different listing, every $1,000 you borrow at the same rate for 30 years costs about ${usd(unit)} a month in principal and interest. A $10,000 increase in the price with the same 10% down adds $9,000 to the loan, so the financing portion rises by ${usd(unit * 9)}. The tax estimate also moves when it uses a percentage of the price.`,
        `If your lender collects taxes and homeowners insurance through escrow, look at the breakdown on the Loan Estimate. A single transfer can already cover several rows in the calculator. Counting the tax estimate again would make a monthly expense of ${usd(tax)} look like ${usd(duplicateTax)}. Dues billed directly by an association still belong in the household budget.`,
      ],
      links: [
        link(
          'Check the payment breakdown on a Loan Estimate',
          'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
        ),
      ],
    },
    {
      id: 'county-payment',
      title: `What would the same home cost in ${first.name} and ${second.name}?`,
      paragraphs: [
        `Keep the price at ${money(price)} and leave the mortgage terms alone. Apply the ${percent(first.ratio)} benchmark for ${first.name} and the tax portion comes to ${usd(first.monthly)} a month. The comparable figure in ${second.name} is ${usd(second.monthly)}. Over twelve months that puts the two estimates ${usd(Math.abs(first.monthly - second.monthly) * 12)} apart.`,
        `There is a reason to keep the price fixed for this comparison. The median owner-occupied home in ${first.name} was valued at ${money(first.homeValue!)} in the ${acsPeriod} Census figures. In ${second.name} it was ${money(second.homeValue!)}. Comparing their median tax bills directly mixes the difference in property values with the difference in tax burdens.`,
        `Take the first area as an example. Dividing ${taxLabel(first.annualTax)} by ${money(first.homeValue!)} and multiplying by 100 gives ${percent(first.ratio)} after rounding. Applying that ratio to the example listing puts annual tax at ${usd(first.monthly * 12)}. A ratio of two local medians is a starting point for comparing listings. Neither median describes the precise assessment of a particular home.`,
        countyComparisons[state.code],
        `The table uses the ${largest.length} areas with the most owner-occupied homes among those with usable figures. The difference between ${low.name} and ${high.name} reaches ${usd(high.payment - low.payment)} a month on this price. That is roughly the principal and interest on another ${money(((high.payment - low.payment) / unit) * 1000)} of borrowing at the example rate. An actual property bill could narrow or widen that gap.`,
      ],
      table: {
        caption: `Monthly estimates on a ${money(price)} purchase in ${name}, with only the tax benchmark changed`,
        headers: ['County area', 'Tax benchmark', 'Monthly tax', 'Full payment', 'Compared with statewide'],
        rows: largest.map((c) => [
          c.name,
          percent(c.ratio),
          usd(c.monthly),
          usd(c.payment),
          difference(c.payment, total),
        ]),
      },
    },
    {
      id: 'property-records',
      title: `How to check the ${name} property tax estimate against a bill`,
      paragraphs: [
        `For a first pass, the ${name} property tax calculator uses ${percent(taxRate)}. That is ${usd(annualTax)} a year at the example sale price. Of the ${local.length} county areas with usable ratios, ${closest.name} comes closest to this statewide benchmark at ${percent(closest.ratio)}. The two estimates differ by only ${usd(Math.abs(closest.monthly - tax))} per month on this home.`,
        missing.length
          ? `Why is a local figure missing? For ${missing[0].name}, the recorded annual tax is “${taxLabel(missing[0].annualTax)}” and the recorded value is ${missing[0].homeValue ? money(missing[0].homeValue) : 'unavailable'}. A missing amount or an open-ended range cannot supply an exact local percentage. The county picker keeps the ${name} benchmark for ${missing.length} such ${missing.length === 1 ? 'area' : 'areas'}. Check the hint next to the selection before comparing two payments.`
          : `All ${counties.length} county areas in the ${name} selection have a usable tax and home value pair. Picking one changes the tax percentage while keeping your price and loan terms in place. Look up the property address before choosing an area. A town name or mailing address on its own can leave the precise taxing districts unclear.`,
        `Once you have the parcel record, find the taxable value for the period you want to model. For an illustration, assume a local office confirms ${money(assess)} in taxable value and the combined levy is 12 mills. One mill represents a dollar per thousand dollars of taxable value. Multiplying ${money(assess)} by 12 and dividing by 1,000 gives ${usd(assess * 0.012)} annually or ${usd(assess * 0.001)} a month. These numbers illustrate the units, not a local assessment rule.`,
        `The same example works with 1.2 in the percent field. Entering 12 in that field would multiply the estimate by ten. If a bill lists different taxable amounts for school and municipal charges, calculate each line against its own base. Add the remaining property charges and use the annual bill option. It avoids assuming that every district taxes the same dollars.`,
        `Read the dates on the bill as carefully as the amount. Two installment notices for a single year can each show the full annual levy as a reference. Add the installment amounts actually due, excluding any previous balance. If you are buying, ask which exemptions on the seller’s record could change and when the next assessment would take effect.`,
      ],
      links: [link(`Estimate annual tax in ${name}`, '#mode-property-tax')],
    },
    {
      id: 'down-payment-options',
      title: `Putting 5%, 10% or 20% down on ${money(price)}`,
      paragraphs: [
        `A buyer who puts 5% down would bring ${money(five.downPayment)} toward the price and borrow ${money(five.principal)}. Moving to 10% uses another ${money(base.downPayment - five.downPayment)} in cash. With the same mortgage insurance assumption, that cuts the starting payment by ${usd(five.total - total)} a month. Both estimates leave the entire property tax and homeowners premium in the budget.`,
        `Moving from 10% to 20% changes two lines. The extra ${money(twenty.downPayment - base.downPayment)} paid at closing reduces monthly principal and interest by ${usd(payment - twenty.principalAndInterest)}. The example also removes ${usd(pmi)} in monthly private mortgage insurance. Together those changes lower the first payment to ${usd(twenty.total)}.`,
        `To see the effect of the insurance assumption alone, leave the down payment at 10% and enter the annual PMI quote from the lender. At 0.5%, the starting premium is based on the original ${money(principal)} loan. At an illustrative 0.8%, it would be ${usd((principal * 0.008) / 12)} per month. A difference of three tenths of a percentage point adds up to ${usd(principal * 0.003)} in the first year.`,
        `Private mortgage insurance protects the lender. Homeowners insurance covers risks to the property under the terms of the policy. You can still have a homeowners premium after the monthly PMI line disappears. If the lender quotes a single upfront mortgage insurance charge, record it in the cash calculation and check whether any separate monthly premium remains.`,
        `Use these amounts to compare the first month. Multiplying the PMI difference by 360 would assume an unchanged premium for the entire term. The date when coverage may end depends on the loan and the applicable rules. Ask the lender for a payment schedule that shows the expected change before estimating lifetime cost.`,
      ],
      table: {
        caption: `Cash and monthly costs at ${rate}% over 30 years in ${name}`,
        headers: [
          'Down',
          'Cash toward price',
          'Mortgage',
          'Monthly principal and interest',
          'Monthly PMI',
          'Initial total',
        ],
        rows: [5, 10, 15, 20, 25].map((down) => {
          const row = loan(down);
          return [
            down + '%',
            money(row.downPayment),
            money(row.principal),
            usd(row.principalAndInterest),
            usd(row.pmi),
            usd(row.total),
          ];
        }),
      },
      links: [
        link('Work backward from cash available', '/down-payment-calculator'),
        link(
          'CFPB explanation of private mortgage insurance',
          'https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/',
        ),
      ],
    },
    {
      id: 'offer-budget',
      title: `How much room is there under a ${money(monthlyCeiling)} monthly limit?`,
      paragraphs: [
        `Suppose a household has set aside ${money(monthlyCeiling)} a month for housing before utilities and upkeep. The starting ${name} estimate leaves ${usd(monthlyCeiling - total)}. A listing with $180 in monthly association dues would bring that payment to ${usd(total + 180)}, putting it ${usd(Math.abs(total + 180 - monthlyCeiling))} ${total + 180 > monthlyCeiling ? 'over' : 'under'} the limit.`,
        `Under these specific assumptions, every extra $1,000 in price adds ${usd(dollarsPerThousand)} to the initial payment. This includes financing 90% of the increase, monthly PMI and the statewide tax benchmark. Homeowners insurance stays fixed at $125. Deduct that fixed cost from the budget and divide the rest by the monthly cost per $1,000. Using unrounded amounts, the price that fits is about ${money(ceilingPrice)} before association dues.`,
        `A second way to test the budget is to make a lower offer. Try ${money(offer)} with the same 10% down. You would need ${money(lower.downPayment)} toward the price and the initial monthly estimate would be ${usd(lower.total)}. That frees up ${usd(total - lower.total)} each month, provided the insurance quote and tax method hold.`,
        `An assessment can stay unchanged even when you negotiate a lower price. In that case, use a known annual bill for both offers. The tax saving in the percentage example, ${usd(tax - lower.propertyTax)} a month, drops out. The remaining payment difference comes from the smaller loan and its mortgage insurance.`,
        `These calculations answer a household spending question. A lender also considers income, existing debt, credit history and the loan program. Leave room in your own comparison for the costs you pay outside the loan, especially recurring expenses that would change after a move.`,
      ],
      links: [link('Include other debts in a housing budget', '/house-affordability-calculator')],
    },
    {
      id: 'loan-length',
      title: `What does a 15-year term change on a ${money(principal)} mortgage?`,
      paragraphs: [
        `On the same day, ask for two quotes on the same ${name} property. One loan ends in 15 years and the other in 30. First hold the rate at ${rate}% for both so you can see what the shorter schedule does by itself. The 15-year loan requires ${usd(fifteen.principalAndInterest)} in monthly principal and interest, an increase of ${usd(fifteen.principalAndInterest - payment)}.`,
        `Both loans begin with about ${usd(firstInterest)} of interest in the first month. The first 15-year payment pays down ${usd(fifteen.principalAndInterest - firstInterest)} of principal, compared with ${usd(payment - firstInterest)} on the 30-year loan. The next month starts with a smaller balance on the shorter schedule. That is where the interest savings begin.`,
        `With every payment made as scheduled, the shorter term costs about ${money(fifteen.principalAndInterest * 180 - principal)} in interest. The longer term costs about ${money(payment * 360 - principal)}. The difference of ${money(payment * 360 - fifteen.principalAndInterest * 180)} assumes that you keep each loan until its final payment. If you expect to move sooner, compare balances and interest through the likely sale month instead.`,
        `Now replace the common rate with the actual rate on each offer. Keep the term and rate paired correctly. If the 15-year quote comes with a larger upfront charge, include that in the cash needed to start the loan. The mortgage payment alone cannot tell you whether that fee is worth paying.`,
      ],
      table: {
        caption: `Fixed-rate financing for a ${money(principal)} loan at ${rate}%, excluding other housing expenses`,
        headers: ['Term', 'Monthly principal and interest', 'First month’s principal', 'Total interest over full term'],
        rows: [15, 20, 25, 30].map((years) => {
          const amount = loan(10, years).principalAndInterest;
          return [years + ' years', usd(amount), usd(amount - firstInterest), money(amount * years * 12 - principal)];
        }),
      },
      links: [link('Build the complete payment schedule', '/mortgage-amortization-calculator')],
    },
    {
      id: 'balance-at-sale',
      title: `If you sell the ${name} home after five years`,
      paragraphs: [
        `The first 60 payments send ${money(payment * 60)} to principal and interest. Of that amount, about ${money(paid(60))} reduces the balance and ${money(interestPaid(60))} goes to interest. The amount still outstanding after payment 60 is approximately ${money(remaining(60))}. These figures use the original 30-year loan with no extra principal payments.`,
        `Imagine selling for the original ${money(price)}. Subtract the remaining balance and you have ${money(price - remaining(60))} in gross equity. You can reach the same answer by adding the original ${money(base.downPayment)} down payment to the principal repaid. This second calculation works because we held the home’s value constant.`,
        `If the home instead sells for ${money(offer)}, the loan balance on that same day is unchanged. Gross equity would be ${money(offer - remaining(60))}. The difference comes entirely from the sale price. To estimate the check at settlement, replace the balance with a dated payoff quote and account for other liens, selling expenses and any credits to the next buyer.`,
        `The schedule below gives several possible moving dates. Read across a single row. Each total already includes the months in earlier rows. Property taxes, insurance and dues affect what the household has spent during that period, but none of them pays down principal.`,
      ],
      table: {
        caption: `Remaining debt on the ${name} example after each selected payment`,
        headers: ['After', 'Principal repaid', 'Interest paid', 'Loan balance', 'Equity at unchanged price'],
        rows: [1, 3, 5, 7, 10].map((years) => {
          const m = years * 12;
          return [
            years + (years === 1 ? ' year' : ' years'),
            money(paid(m)),
            money(interestPaid(m)),
            money(remaining(m)),
            money(price - remaining(m)),
          ];
        }),
      },
      links: [link('Estimate net proceeds after selling costs', '/home-sale-proceeds-calculator')],
    },
    {
      id: 'lender-quote',
      title: `Would paying for a lower rate cover the fee?`,
      paragraphs: [
        `The ${mortgageRateYear} average for ${name} is a historical reference across loan terms. A quote half a percentage point higher would put the initial monthly payment at ${usd(increase.total)}, an increase of ${usd(increase.total - total)}. Replacing the reference rate with a current written quote is one of the quickest ways to narrow the estimate before making an offer.`,
        `Consider a lender offering a different trade. Paying one discount point on ${money(principal)} costs ${usd(pointsPrice)} at closing. Suppose the quoted rate falls from ${rate}% to ${(rate - 0.25).toFixed(2)}% for that price. Monthly principal and interest fall from ${usd(payment)} to ${usd(pointsPayment)}. At ${usd(payment - pointsPayment)} of monthly savings, the upfront fee takes about ${Math.ceil(pointsPrice / (payment - pointsPayment))} whole payments to recover through cash flow alone.`,
        `The reduction of a quarter percentage point is an illustration. A point sets the fee as a share of the loan amount. The lender sets the rate available at that price. Compare written offers with matching loan amounts, terms and rate lock periods. The interest rate goes in the payment field. APR serves a different purpose because it includes certain costs of credit.`,
        `An early sale or refinance changes the comparison. Check the principal still owed under each offer on that date. Add the difference in payoff balances to the payment savings, then subtract what you paid for the lower rate. If you would use the cash for moving expenses instead, include that constraint in the decision.`,
      ],
      links: [
        link('Compare quotes through a specific month', '/mortgage-points-calculator'),
        link(
          'CFPB guidance on points and lender credits',
          'https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/',
        ),
      ],
    },
    {
      id: 'cash-and-reserves',
      title: `How much cash would you need before moving in?`,
      paragraphs: [
        `The ${money(base.downPayment)} down payment is only one part of the cash plan. Suppose the lender and closing agent estimate another ${money(closingAllowance)} in unpaid fees, prepaids and initial escrow deposits after credits. The combined amount is ${money(cash)}. With $5,000 already delivered as earnest money, the remaining cash to bring would be ${money(cash - 5000)}. The earlier deposit still came out of savings.`,
        `For a separate planning exercise, set aside three months of the example housing payment, rounded up to the next hundred dollars. That comes to ${money(reserve)}. Covering both the purchase and that cushion would take ${money(cash + reserve)} in total resources before the deposit. Three months is simply the period in this example. Decide which expenses you want to cover and how long they could continue if income changed.`,
        `An annual premium can appear on the closing statement and inside the monthly estimate. Check the coverage dates. A prepaid premium can fund the first policy period while part of the ongoing escrow collection builds toward the next renewal. Keep a list of what is due on closing day and another for the recurring budget. That makes it easier to spot an amount you have entered twice.`,
        `Finally, bring the estimate back to the actual property. Replace the ${salePeriod} sale price with the offer, confirm the county area, enter the new owner’s expected tax bill and use the insurance premium quoted for the address. Compare the resulting principal and interest, mortgage insurance and escrow amounts with the lender’s disclosure line by line. A difference becomes much easier to explain once you know which component changed.`,
      ],
      links: [
        link('Estimate cash to close', '/closing-cost-calculator'),
        link(
          'Read the CFPB guide to the Closing Disclosure',
          'https://www.consumerfinance.gov/owning-a-home/closing-disclosure/',
        ),
      ],
    },
  ];
  return {summary, chapters};
}
