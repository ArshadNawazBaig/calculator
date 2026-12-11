import type {Lesson} from './types';

export const financeLessons: Lesson[] = [
  {
    tools: ["finance-calculator", "present-value-calculator", "future-value-calculator", "interest-rate-calculator", "bond-calculator"],
    id: "discounting", title: "What is a payment two years away worth today?",
    paragraphs: [
      "Suppose a client offers $1,210 at the end of two years. For this exercise use a hypothetical rate of 10% per year with annual compounding. The question is what amount today would become $1,210 after exactly two annual increases. There are no extra deposits, fees or withdrawals along the way.",
      "Start with the last year. Divide $1,210 by 1.10 to get $1,100. That is the amount needed one year from today. Divide by 1.10 again and the starting amount is $1,000. Each step removes one year of growth. In one calculation the denominator is 1.10 squared, or 1.21.",
      "It is easy to subtract 10% of the final payment twice and expect the same answer. That would remove $121 in each step. Look at the actual growth in the forward direction. The first year adds $100 to the original $1,000. The second adds $110 to the larger balance. Adding those two gains recovers $1,210 exactly.",
      "Now split the promised amount into two payments of $605. The first arrives one year from today and the second at the end of year two. Discount the first payment once to get $550. Discount the second twice to get $500. The combined present value is $1,050. Moving half the money forward one year adds $50 to its value at the chosen rate even though the undiscounted totals match.",
      "This comparison assumes the payments occur as described. Choosing a discount rate involves judgment about the alternatives, uncertainty and timing of the cash flows. Ten percent was chosen to make the divisions easy to check by hand. It says nothing about the return available on a particular account.",
    ],
    table: {
      caption: "Three ways to receive the same $1,210 at a hypothetical 10% annual rate",
      headers: ["At the end of year one","At the end of year two","Present value of both payments"],
      rows: [
        ["$0","$1,210","$1,000"],
        ["$605","$605","$1,050"],
        ["$1,210","$0","$1,100"],
      ],
    },
  },
  {
    tools: ["annuity-calculator", "annuity-payout-calculator", "pension-calculator", "retirement-calculator", "present-value-calculator"],
    id: "payment-time", title: "Does the first payment arrive today or one period from today?",
    paragraphs: [
      "Imagine three payments of $100. In the first offer the payments arrive at the end of years one, two and three. In the second offer they arrive today and at the end of years one and two. Both offers total $300. Only two dates differ, so you can compare the schedules by canceling the two payments they have in common.",
      "You are left with $100 today versus $100 in three years. At an illustrative annual discount rate of 5%, the later payment is worth about $86.38 today. The earlier schedule therefore has about $13.62 more present value. You can check this by discounting all three payments in each schedule and subtracting the two totals.",
      "An ordinary annuity uses the end of each period. An annuity due starts at the beginning. Read the actual first payment date before choosing a setting. If the first payment is deferred beyond the next period, show the waiting time separately. A monthly benefit beginning several years from now cannot be valued as though the first check arrives next month.",
    ],
  },
  {
    tools: ["payback-period-calculator", "roi-calculator", "irr-calculator", "business-loan-calculator", "depreciation-calculator"],
    id: "equipment-budget", title: "A machine that pays for itself in the third year",
    paragraphs: [
      "A small studio is considering a machine that costs $6,000 today. After allowing for supplies and upkeep, the owner estimates net cash savings of $2,500 in year one, $2,000 in year two and $2,500 in year three. Assume no resale proceeds. What can the owner learn from these four numbers?",
      "After two years the savings total $4,500, leaving $1,500 to recover. If the third year’s savings arrive evenly, the remaining amount takes 1,500 divided by 2,500 of a year. That puts simple payback at 2.6 years. If the entire saving arrives in one annual check, the actual cash balance stays negative until the end of year three.",
      "For a simple return calculation over the whole project, total savings reach $7,000 against a $6,000 purchase. The $1,000 net gain is about 16.67% of the initial outlay over three years. That percentage describes the entire interval. It cannot go straight into a field labeled annual rate.",
      "For an internal rate of return calculation with year-end savings, write the purchase as a negative cash flow at time zero. Follow it with the three positive amounts in order. The rate you are solving for makes the discounted savings equal the original $6,000. This calculation gives more weight to savings received sooner. Record any actual resale cash in the period when the machine is sold, separate from its accounting book value.",
    ],
    table: {
      caption: "End-of-year cash flow record for the studio",
      headers: ["Date","Net cash flow","Running balance"],
      rows: [
        ["Purchase date","Negative $6,000","Negative $6,000"],
        ["End of year one","Positive $2,500","Negative $3,500"],
        ["End of year two","Positive $2,000","Negative $1,500"],
        ["End of year three","Positive $2,500","Positive $1,000"],
      ],
    },
  },
  {
    tools: ["average-return-calculator", "investment-calculator", "mutual-fund-calculator", "roth-ira-calculator"],
    id: "sequence", title: "Why the order of returns can matter when money moves",
    paragraphs: [
      "Start with $1,000. A gain of 20% followed by a loss of 10% leaves $1,080. Reverse the two returns and you still have $1,080. Both calculations multiply the original balance by 1.20 and 0.90, and the order of those multiplications makes no difference.",
      "Now add $500 between the two periods. In the gain-first case the account rises to $1,200. After the deposit it holds $1,700, then falls to $1,530. In the loss-first case the account falls to $900, the deposit takes it to $1,400 and the subsequent gain leaves $1,680.",
      "The difference is $150. All of it comes from what happened to the new $500 while it was in the account. It lost $50 in one sequence and earned $100 in the other. Keep dated contributions and withdrawals beside the return history when reconciling a statement. An average of the two published return percentages alone cannot explain the two ending balances.",
    ],
  },
  {
    tools: ["gdp-calculator", "inflation-calculator"],
    id: "shop-output", title: "How much of an increase came from prices?",
    paragraphs: [
      "Consider a simplified local economy that sells 100 newly made tables to households at $200 each. All the work and materials come from within the economy. There are no other products in this example. Household spending totals $20,000. The following year the same workshop sells 110 tables at $220 each. The current-dollar total rises to $24,200, an increase of 21%.",
      "The workshop made ten percent more tables. Where did the rest of that increase come from? Price the second year’s 110 tables at the original $200. That gives $22,000. The additional $2,200 between this value and the new total reflects the higher price applied to all 110 tables. The price and quantity increases multiply because the new price applies to the extra tables too.",
      "Now imagine the households also buy a finished table made abroad for $300. Assume the full $300 represents the import and there are no domestic selling services in the example. Household spending goes up by $300. Imports go up by the same amount. Subtracting imports keeps the foreign production out of domestic output. Looking only at the negative sign on the import line can obscure the matching entry in spending.",
      "This small exercise holds the product identical across years. An economy with many goods, changing quality and shifting spending patterns requires more elaborate price and volume measures. The example illustrates why a nominal spending total alone cannot identify the change in production.",
    ],
    table: {
      caption: "A single-product comparison",
      headers: ["Period and prices","Tables produced locally","Price per table","Value"],
      rows: [
        ["First year","100","$200","$20,000"],
        ["Second year at first-year prices","110","$200","$22,000"],
        ["Second year at current prices","110","$220","$24,200"],
      ],
    },
    links: [{"label":"How the Bureau of Economic Analysis accounts for imports","href":"https://www.bea.gov/news/blog/2025-06-03/expenditures-approach-measuring-gdp"}],
  },
  {
    tools: ["commission-calculator", "margin-calculator", "discount-calculator", "percent-off-calculator"],
    id: "sales-record", title: "Does the percentage apply before or after the discount?",
    paragraphs: [
      "A sales order lists a cabinet at $1,200. The customer gets a 15% discount and pays $1,020 before tax. A commission agreement specifies 5% of the discounted merchandise price. Five percent of $1,020 is $51. Calculating it on the original list price instead gives $60. The entire $9 gap comes from the $180 discount.",
      "Now suppose half the order is credited back. Under a hypothetical agreement that reverses commission in proportion to credited sales, the credited $510 would reverse $25.50. A plan that pays only on collected invoices could record the adjustment at a different time.",
      "When reconciling a statement, match the sale date, invoice number, eligible amount and payment date. If the percentage looks correct but the dollars differ, divide the commission by its rate expressed as a decimal. Dividing $51 by 0.05 points straight back to the $1,020 sales base.",
    ],
  },
  {
    tools: ["rent-calculator", "lease-calculator", "budget-calculator"],
    id: "rental-offer", title: "What a free month does to a twelve-month budget",
    paragraphs: [
      "One offer charges $1,800 a month for twelve months and waives the first month. The other charges $1,675 every month. On the first offer, eleven payments of $1,800 total $19,800. Spread across the year that is $1,650 a month. The second offer costs $20,100 over the same dates.",
      "The first offer saves $300 over the year. In each month after the free month it still requires $125 more cash than the second offer. An average helps compare the entire contract. A list of actual due dates shows whether the regular payments fit the budget.",
      "Check for required fees, a refundable deposit and conditions on the concession before treating that difference as final. A refundable deposit changes the cash needed on day one, even when you expect to recover it at the end.",
    ],
  },
  {
    tools: ["down-payment-calculator", "home-equity-loan-calculator", "mortgage-recast-calculator", "closing-cost-calculator", "home-sale-proceeds-calculator", "mortgage-calculator", "debt-ratio-calculator", "boat-loan-calculator", "debt-payoff-calculator"],
    id: "payment-worksheet", title: "Separate the closing balance from the next monthly bill",
    paragraphs: [
      "A statement lists a balance of $24,000 and a scheduled monthly payment of $600. If a household makes a separate $4,000 payment that the lender credits entirely to principal, the new balance is $20,000 before any other activity. That arithmetic alone tells you very little about the amount due next month.",
      "One schedule might keep the usual payment and finish earlier. Another might recalculate payments over the remaining months. For a payoff on a particular date, accrued interest or fees can also change the amount needed to close the account. Ask for the figure that matches the decision and the date. Record a one-time transfer with the other cash movements and enter the scheduled payment only where a monthly obligation is requested.",
    ],
  },
];
