import type {Study} from './types';

export const financeStudies: Record<string, Study> = {
  "401k-calculator": {
    question: "How much of a workplace balance came from the employer?",
    answer: "Use the dollars the plan actually deposits. A promise to match half of contributions up to a limit has two moving parts. On $60,000 of eligible pay, a match of half the first 6% tops out at $1,800. Raising your contribution beyond $3,600 would still add savings, even after the match stops growing.",
    context: "A pay stub shows how much went into the plan this month. A retirement budget needs a different number, the income that balance could provide later. Keep contributions, investment growth and eventual withdrawals on separate lines so a transfer between accounts never appears as new savings.",
    experiments: [
      {key: "contribution", values: ["2000", "4000", "6500", "9000", "12000"]},
      {key: "employer", values: ["0", "1000", "2000", "3000", "4500"]},
    ],
    connections: ["ira-calculator", "roth-ira-calculator", "retirement-calculator", "annuity-payout-calculator", "rmd-calculator"],
  },
  "amortization-calculator": {
    question: "Where does an extra principal payment show up first?",
    answer: "Look one line below the payment. Interest on the original opening balance has already accrued for the current period. The smaller closing balance becomes next month’s opening balance. That is why a principal payment made early can save interest many times before the last installment arrives.",
    context: "Two schedules can have identical first payments and very different last payments. Mark the month when an extra payment begins, then compare the balance just after that payment and the total interest remaining. A schedule that ends early should also have fewer regular payments to count.",
    experiments: [
      {key: "extra", values: ["0", "50", "100", "200", "400"]},
      {key: "rate", values: ["4.5", "5.25", "6", "6.75", "7.5"]},
    ],
    connections: ["loan-calculator", "payment-calculator", "mortgage-payoff-calculator", "mortgage-amortization-calculator", "repayment-calculator"],
  },
  "annuity-calculator": {
    question: "Does the last deposit earn a full year of interest?",
    answer: "Draw a mark for each deposit on a timeline. A payment made at the end of the final period has no time left to grow. The earliest deposits have the most earning periods. That timing difference explains why multiplying all contributions by the growth factor on the starting balance overstates the result.",
    context: "There are two useful views of a stream of deposits. A saver looks ahead to the balance on the last day. A buyer considering an income stream looks back to what the payments are worth today. The distance from each payment to the chosen date determines the arithmetic.",
    experiments: [
      {key: "payment", values: ["100", "250", "400", "550", "700"]},
      {key: "years", values: ["5", "10", "15", "20", "25"]},
    ],
    connections: ["annuity-payout-calculator", "future-value-calculator", "finance-calculator", "compound-interest-calculator", "present-value-calculator"],
  },
  "annuity-payout-calculator": {
    question: "Why can the payment exceed the interest earned?",
    answer: "A fixed series of withdrawals can return part of the starting capital along with interest. Stretching the same balance over more payments leaves less capital to distribute each time. Before comparing a contract quote with this example, check its payment dates, guarantees and any amount promised to a survivor.",
    context: "Suppose a pension covers part of the monthly grocery and housing bills. Subtract that income from the spending estimate before asking what a separate account would need to pay. Record the start month of each benefit. An income gap before a pension begins can be quite different from the gap afterward.",
    experiments: [
      {key: "years", values: ["10", "15", "20", "25", "30"]},
      {key: "balance", values: ["200000", "300000", "400000", "500000", "600000"]},
    ],
    connections: ["annuity-calculator", "pension-calculator", "retirement-calculator", "present-value-calculator", "social-security-calculator"],
  },
  "apr-calculator": {
    question: "Why can two loans with equal installments have different APRs?",
    answer: "Picture a borrower receiving less cash on day one because a fee comes out of the proceeds. The lender still computes scheduled payments on the full principal. The effective cost of those payments rises relative to the smaller amount received. Use the same list of included fees when comparing offers.",
    context: "A lender may quote a rate, a payment and a fee in three different places. Write the amount actually received beside the amount borrowed. A charge withheld at the start changes the cash available to you even when it leaves every scheduled payment exactly as printed.",
    experiments: [
      {key: "fees", values: ["0", "1000", "2500", "5000", "8000"]},
      {key: "years", values: ["5", "10", "15", "20", "30"]},
    ],
    connections: ["loan-calculator", "interest-rate-calculator", "mortgage-points-calculator", "refinance-calculator", "closing-cost-calculator"],
  },
  "auto-lease-calculator": {
    question: "Why would a more expensive car have a smaller lease payment?",
    answer: "The amount expected to disappear from the car’s value during the lease matters. Two vehicles can start several thousand dollars apart and still lose the same amount. Compare the negotiated cost, residual, term and money factor separately, then total what you will pay at signing and during the lease.",
    context: "Take two similar cars with the same sticker price. Their lease offers can differ because of expected value at return, money due at signing and included mileage. Compare the cost for the months you expect to drive the car, then add the fuel cost for those same miles.",
    experiments: [
      {key: "residual", values: ["15000", "17000", "19000", "21000", "23000"]},
      {key: "months", values: ["24", "30", "36", "42", "48"]},
    ],
    connections: ["lease-calculator", "auto-loan-calculator", "cash-back-or-low-interest-calculator", "depreciation-calculator", "fuel-cost-calculator"],
  },
  "auto-loan-calculator": {
    question: "What does a trade-in actually take off the loan?",
    answer: "Subtract the old loan payoff from the trade allowance before calling it equity. A dealer offering $12,000 for a car with $9,500 still owed releases $2,500 toward the next purchase. Check the tax treatment separately because the taxable trade allowance and the equity you bring can differ.",
    context: "A rebate may reduce what you borrow while a promotional rate reduces what you pay to borrow it. Compare the two offers with the same down payment and trade-in. Then use a realistic annual mileage estimate to see how much room the payment leaves for running costs.",
    experiments: [
      {key: "down", values: ["0", "2000", "4000", "6000", "8000"]},
      {key: "years", values: ["3", "4", "5", "6", "7"]},
    ],
    connections: ["cash-back-or-low-interest-calculator", "auto-lease-calculator", "payment-calculator", "depreciation-calculator", "gas-mileage-calculator"],
  },
  "average-return-calculator": {
    question: "Can a positive average return leave the account smaller?",
    answer: "A $100 account that falls 50% needs a 100% gain to get back to $100. Each return acts on a different balance. Averaging the percentages answers a question about a typical period. Multiplying the growth factors answers the question on the account statement.",
    context: "A statement can show a gain in dollars even when the investments lost value, simply because new money entered the account. Start a reconciliation with the opening balance, add deposits, subtract withdrawals and compare the result with the closing balance. Then decide how to account for timing.",
    experiments: [
      {key: "returns", values: ["5,5,5", "10,0,5", "20,-10,5", "30,-20,5", "40,-30,5"]},
      {key: "returns", values: ["-20,25", "-10,10", "0,0", "10,-10", "25,-20"]},
    ],
    connections: ["roi-calculator", "compound-interest-calculator", "mutual-fund-calculator", "irr-calculator", "average-calculator"],
  },
  "boat-loan-calculator": {
    question: "What will a season on the water cost if the loan runs all year?",
    answer: "A boat used for four months can still require twelve loan payments. Multiply the payment by twelve before dividing by the number of outings. Keep storage, insurance and fuel in separate lines. That makes the cost of a quiet season visible even when the payment stays exactly the same.",
    context: "When comparing two boats, place the scheduled loan payment beside the cash needed at purchase. A longer term can leave a balance outstanding after a planned sale. Try the expected selling date on the repayment schedule and keep a separate allowance for storage, upkeep and insurance.",
    experiments: [
      {key: "principal", values: ["15000", "25000", "35000", "45000", "55000"]},
      {key: "years", values: ["3", "5", "7", "10", "12"]},
    ],
    connections: ["payment-calculator", "apr-calculator", "depreciation-calculator", "budget-calculator", "repayment-calculator"],
  },
  "bond-calculator": {
    question: "Why does a bond trade below its face value?",
    answer: "Compare the promised coupon with the return a buyer wants today. If the coupon falls short, paying less upfront can make up the difference. Separate the price paid for those cash flows from the face amount due at maturity. The time remaining controls how long the coupon gap matters.",
    context: "Think of a bond as a dated list of expected payments. Mark the coupon dates and identify the last payment that also returns principal. Comparing a coupon rate with a savings rate makes little sense until you know the purchase price, holding period and treatment of interim payments.",
    experiments: [
      {key: "yield", values: ["3", "4", "5", "6", "7"]},
      {key: "years", values: ["2", "5", "10", "15", "20"]},
    ],
    connections: ["present-value-calculator", "annuity-calculator", "average-return-calculator", "cd-calculator", "roi-calculator"],
  },
  "break-even-calculator": {
    question: "Will another sale help cover the rent?",
    answer: "Start with what remains after the costs triggered by that sale. A $50 order with $20 in variable costs puts $30 toward rent and other fixed costs. Selling one more unit after those costs are covered has a different effect on profit from selling the first unit of the month.",
    context: "A seller’s first profitable order depends on what each sale contributes after per-order costs. Deduct the payment fee, packaging and any commission from the selling price. Then ask how many of those contributions cover the costs that arrive even in a month with no orders.",
    experiments: [
      {key: "price", values: ["35", "40", "45", "50", "60"]},
      {key: "fixedCost", values: ["1000", "2000", "3000", "4000", "5000"]},
    ],
    connections: ["margin-calculator", "seller-profit-calculator", "payment-fee-calculator", "cash-flow-calculator", "commission-calculator"],
  },
  "budget-calculator": {
    question: "Why is there money left on paper but little in the bank?",
    answer: "Look for costs with a calendar of their own. A $1,200 renewal paid in April uses $100 of a typical month even when the charge disappears from May’s statement. Put the monthly provision in the budget and keep a separate calendar for the day the full bill comes due.",
    context: "A budget tells you what happens over a month. A balance sheet records what you own and owe on one date. If $200 leaves checking for a savings account, the spending plan needs to allow for the transfer, but the household still owns the money.",
    experiments: [
      {key: "housing", values: ["1000", "1250", "1500", "1750", "2000"]},
      {key: "income", values: ["4000", "4500", "5000", "5500", "6000"]},
    ],
    connections: ["emergency-fund-calculator", "rent-calculator", "subscription-cost-tracker", "debt-ratio-calculator", "net-worth-tracker"],
  },
  "business-loan-calculator": {
    question: "Can a business carry the loan through a slow quarter?",
    answer: "Compare the payment with cash collected in the weakest months. Invoices issued during a busy week can sit unpaid well past the installment date. A business that earns enough over a year can still need working capital to cover the gap between payroll, collections and debt service.",
    context: "A business may have enough sales to cover a loan over the year and still be short on a payment date. Place customer collections and loan payments in their actual months. Then test how long the purchase takes to produce enough extra cash to cover its cost.",
    experiments: [
      {key: "principal", values: ["20000", "40000", "60000", "80000", "100000"]},
      {key: "years", values: ["2", "3", "4", "5", "7"]},
    ],
    connections: ["apr-calculator", "cash-flow-calculator", "break-even-calculator", "payback-period-calculator", "repayment-calculator"],
  },
  "canadian-mortgage-calculator": {
    question: "How do you compare a Canadian renewal with the original mortgage?",
    answer: "Start a renewal comparison with the balance still outstanding and the remaining amortization. The contract term can finish well before the repayment schedule does. Check the rate convention in the new offer and keep Canadian dollar amounts together. Comparing identical posted rates across different compounding conventions can obscure the actual payment.",
    context: "A Canadian mortgage quote can show a term much shorter than its amortization period. Mark the renewal date on a longer schedule and inspect the outstanding principal at that point. Keep Canadian dollars, the quoted compounding convention and payment frequency consistent when comparing offers.",
    experiments: [
      {key: "price", values: ["300000", "400000", "500000", "600000", "700000"]},
      {key: "down", values: ["20", "25", "30", "35", "40"]},
    ],
    connections: ["down-payment-calculator", "mortgage-amortization-calculator", "mortgage-payoff-calculator", "debt-ratio-calculator", "interest-rate-calculator"],
  },
  "cash-back-or-low-interest-calculator": {
    question: "How large would a rebate have to be to beat promotional financing?",
    answer: "Write down the price available under each offer before calculating a payment. A rebate reduces the amount that needs financing immediately. The competing rate saves interest as the loan runs. An early payoff shortens the time available for those interest savings to catch up with cash received upfront.",
    context: "For a dealer’s two offers, write down the price after the rebate on one line and the promotional rate on the other. Keep the term and amount paid at signing consistent. An early sale changes the comparison because you might never make all the interest payments shown on a full schedule.",
    experiments: [
      {key: "rebate", values: ["500", "1000", "2000", "3000", "4000"]},
      {key: "years", values: ["3", "4", "5", "6", "7"]},
    ],
    connections: ["auto-loan-calculator", "apr-calculator", "auto-lease-calculator", "payment-calculator", "interest-rate-calculator"],
  },
  "cash-flow-calculator": {
    question: "When does a profitable order make cash tighter?",
    answer: "A supplier may want payment before your customer pays the invoice. Put both transactions in their actual months. A large opening balance can hide a recurring deficit, while one equipment purchase can make a healthy business look weak for a single month. The sequence of closing balances separates those two stories.",
    context: "A client can approve an invoice in March and pay it in May. A studio paying rent in April needs to know about that gap. Put expected receipts on their collection dates, then compare the lowest running balance with the amount available for delays.",
    experiments: [
      {key: "revenue", values: ["5000", "7500", "10000", "12500", "15000"]},
      {key: "fixedCosts", values: ["6000", "8000", "10000", "12000", "14000"]},
    ],
    connections: ["break-even-calculator", "freelance-rate-calculator", "invoice-generator", "business-loan-calculator", "emergency-fund-calculator"],
  },
  "cd-calculator": {
    question: "What will be available on the maturity date?",
    answer: "Match the deposit length to the date the money is needed. For a certificate that accepts only the opening deposit, set recurring contributions to zero. Check whether interest stays in the account or goes elsewhere. A quoted yield that assumes reinvestment can overstate the maturity balance when you withdraw each distribution.",
    context: "A certificate with interest paid out monthly and one that keeps interest on deposit can have different maturity balances. Record the cash paid out as well as the amount returned at maturity. Compare the combined proceeds over the same dates and check whether the advertised yield assumes reinvestment.",
    experiments: [
      {key: "rate", values: ["2", "3", "4", "5", "6"]},
      {key: "years", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["compound-interest-calculator", "future-value-calculator", "simple-interest-calculator", "savings-calculator", "inflation-calculator"],
  },
  "closing-cost-calculator": {
    question: "Why does the closing agent need less than the down payment plus fees?",
    answer: "Trace the payments that have already left your bank. A deposit credited at settlement lowers the amount still to deliver. A seller credit reduces eligible charges. They can produce the same change in the final transfer while having different effects on the total cash you spend on the purchase.",
    context: "Picture a buyer selling one home and purchasing another the same week. The sale proceeds after the old mortgage is paid off can help fund the next purchase. Compare the expected arrival of those funds with the date the new down payment and closing charges are due.",
    experiments: [
      {key: "deposit", values: ["0", "2500", "5000", "7500", "10000"]},
      {key: "down", values: ["3", "5", "10", "15", "20"]},
    ],
    connections: ["down-payment-calculator", "mortgage-points-calculator", "mortgage-calculator", "home-sale-proceeds-calculator", "house-affordability-calculator"],
  },
  "college-cost-calculator": {
    question: "Which year of college are you pricing?",
    answer: "A tuition quote usually covers one academic year. The first bill and the last bill arrive years apart, so each has its own number of price increases. Separate the years until enrollment from the years enrolled. Then compare each projected bill with the savings available at that point.",
    context: "A first-year tuition quote is only one line in a multiyear plan. Place each school year on its own line, estimate the cost in that year and match it with grants, savings and any borrowing. This keeps a growing tuition estimate separate from the growth of the savings account.",
    experiments: [
      {key: "wait", values: ["1", "4", "8", "12", "16"]},
      {key: "inflation", values: ["0", "2", "4", "6", "8"]},
    ],
    connections: ["future-value-calculator", "savings-calculator", "student-loan-calculator", "compound-interest-calculator", "inflation-calculator"],
  },
  "commission-calculator": {
    question: "Does a commission apply to every dollar on the invoice?",
    answer: "A contract may pay on eligible sales after returns or on gross profit after product costs. A 5% commission on a $2,000 sale pays $100. The same percentage on an $800 gross profit pays $40. Identify which figure belongs in the sales field before applying the percentage.",
    context: "A commission can appear on a sales report, a client invoice and a later paycheck. Track which amount earns the commission and when it becomes payable. A person comparing two job offers may also need to separate guaranteed salary from earnings that depend on reaching a sales target.",
    experiments: [
      {key: "sales", values: ["5000", "7500", "10000", "12500", "15000"]},
      {key: "rate", values: ["2", "3", "5", "7", "10"]},
    ],
    connections: ["salary-calculator", "break-even-calculator", "margin-calculator", "invoice-generator", "freelance-rate-calculator"],
  },
  "compound-interest-calculator": {
    question: "Which dollars have had time to compound?",
    answer: "The opening balance earns for the whole period. A deposit halfway through earns for only the remaining periods. Separate the account into starting money, later deposits and earnings before comparing two saving plans. Otherwise a larger transfer from your paycheck can look like better investment performance.",
    context: "To see exactly what compounding contributes, start with a single deposit and calculate one period at a time. Mark the date each interest credit joins the balance. Contributions made later have fewer opportunities to earn interest, even when the final sum of all deposits is unchanged.",
    experiments: [
      {key: "contribution", values: ["0", "100", "200", "300", "400"]},
      {key: "years", values: ["2", "5", "10", "15", "20"]},
    ],
    connections: ["simple-interest-calculator", "savings-calculator", "future-value-calculator", "interest-calculator", "inflation-calculator"],
  },
  "credit-card-calculator": {
    question: "Why does the balance fall so slowly at first?",
    answer: "On a $5,000 balance at 20% annual interest, a simplified monthly charge is about $83.33. A $125 payment would leave roughly $41.67 for principal. The same dollar payment reaches more principal as the balance falls. New purchases and the card issuer’s daily interest method can change the statement.",
    context: "A credit card statement shows a balance and a minimum payment. A household plan needs a figure it can keep paying every month. Try that amount on the current card first, then compare the same total budget across several debts or a proposed consolidation loan.",
    experiments: [
      {key: "payment", values: ["125", "150", "200", "250", "350"]},
      {key: "rate", values: ["12", "16", "20", "24", "28"]},
    ],
    connections: ["credit-card-payoff-calculator", "debt-consolidation-calculator", "debt-payoff-calculator", "repayment-calculator", "budget-calculator"],
  },
  "credit-card-payoff-calculator": {
    question: "Which card receives the next spare dollar?",
    answer: "List the required payment on every card before assigning extra cash. A rate-first plan sends the surplus toward the most expensive balance. A balance-first plan aims to remove a bill sooner. When the smallest balance also has the highest rate, the two plans can start with the same card.",
    context: "Two cards paid on different dates can make a combined payoff plan hard to follow. Record each minimum and the amount available above those minimums. When one card reaches zero, check where its former payment goes. Keeping it in the plan changes the finish date for the remaining card.",
    experiments: [
      {key: "extra", values: ["0", "50", "100", "200", "400"]},
      {key: "strategy", values: ["avalanche", "snowball"]},
    ],
    connections: ["credit-card-calculator", "debt-payoff-calculator", "debt-consolidation-calculator", "budget-calculator", "emergency-fund-calculator"],
  },
  "currency-calculator": {
    question: "Is the exchange quote facing the right way?",
    answer: "Read the rate as a sentence. If one US dollar buys 0.92 euros, multiply the number of dollars by 0.92. To go back, divide the euros by 0.92. A provider’s spread and fixed transfer charge can make the amount that arrives smaller than the arithmetic conversion.",
    context: "A price shown in another currency can change between the store display and the statement. Write down the original amount, the quoted rate and the fee in its own currency. Apply a discount or tax to the amount the merchant actually uses before reconciling the converted total.",
    experiments: [
      {key: "amount", values: ["50", "100", "250", "500", "1000"]},
      {key: "rate", values: ["0.85", "0.9", "0.95", "1", "1.05"]},
    ],
    connections: ["percent-calculator", "payment-fee-calculator", "discount-calculator", "sales-tax-calculator", "inflation-calculator"],
  },
  "debt-consolidation-calculator": {
    question: "Can a lower monthly bill still cost more overall?",
    answer: "A consolidation loan can spread payments over a longer period. Compare the new payoff date and total charges with the old schedule. A fee paid today and the same fee rolled into the loan have different costs, since a financed fee can also accrue interest until it is repaid.",
    context: "A consolidation offer can bundle several balances into one payment. Keep a copy of the original payoff schedules. Add up what remains to be paid on the current plan and compare that with the new schedule, including any fees paid separately and the effect of a longer term.",
    experiments: [
      {key: "fees", values: ["0", "250", "500", "1000", "1500"]},
      {key: "rate", values: ["6", "8", "10", "12", "14"]},
    ],
    connections: ["credit-card-calculator", "credit-card-payoff-calculator", "debt-payoff-calculator", "apr-calculator", "personal-loan-calculator"],
  },
  "debt-payoff-calculator": {
    question: "What happens to a payment after a debt disappears?",
    answer: "Keep a running total of the money devoted to debt each month. Rolling a cleared payment into the next balance keeps that total steady until the final payoff. Letting it return to the household budget creates a different schedule, even if the order of accounts stays the same.",
    context: "A change in payoff order affects where extra money goes each month. A change in the budget affects how much money is available in the first place. Try each change separately so you can see which one explains a shorter schedule or a smaller interest bill.",
    experiments: [
      {key: "extra", values: ["0", "100", "250", "500", "750"]},
      {key: "strategy", values: ["avalanche", "snowball"]},
    ],
    connections: ["credit-card-payoff-calculator", "debt-consolidation-calculator", "credit-card-calculator", "repayment-calculator", "emergency-fund-calculator"],
  },
  "debt-ratio-calculator": {
    question: "Why can two people with equal debt balances have different debt ratios?",
    answer: "The monthly obligation is the key. One borrower might have a short repayment schedule and a high required payment. Another might owe the same principal over more years. Put gross income and the applicable monthly obligations on the same time basis before dividing, then check which debts the lender counts.",
    context: "For a household comparing rent with a possible mortgage, keep recurring debt payments separate from the rest of the spending plan. A ratio built from gross income can leave out expenses paid from take-home pay. Check the cash that would remain after both sets of obligations.",
    experiments: [
      {key: "debt", values: ["0", "250", "500", "750", "1000"]},
      {key: "income", values: ["4000", "5500", "7000", "8500", "10000"]},
    ],
    connections: ["house-affordability-calculator", "rent-calculator", "mortgage-calculator", "budget-calculator", "credit-card-calculator"],
  },
  "depreciation-calculator": {
    question: "Why does the last year end with a balance?",
    answer: "The salvage estimate represents value expected to remain when the planned useful life ends. Subtract it from the starting cost to find the amount to allocate. Compare the closing book value with the assumed salvage figure. A resale offer can be quite different because buyers price the asset in today’s market.",
    context: "An accounting schedule may show a low book value while a buyer still offers a substantial price for the asset. Keep the expected sale proceeds, the recorded carrying amount and any outstanding financing in separate columns when estimating the cash available for a replacement.",
    experiments: [
      {key: "salvage", values: ["0", "2500", "5000", "7500", "10000"]},
      {key: "years", values: ["3", "4", "5", "7", "10"]},
    ],
    connections: ["roi-calculator", "payback-period-calculator", "lease-calculator", "auto-lease-calculator", "business-loan-calculator"],
  },
  "discount-calculator": {
    question: "Which coupon belongs first at checkout?",
    answer: "A fixed coupon changes the dollars available for a percentage reduction. On a $100 basket, taking $10 off before a 20% discount leaves $72. Applying the percentage first and the $10 coupon afterward leaves $70. Read the store’s order of operations before comparing the receipt.",
    context: "Imagine a jacket marked down twice before checkout. Work through each price change in order and keep the receipt subtotal beside the final amount paid. If a tax or service percentage also applies, identify its base before deciding whether the advertised discount matches the amount saved.",
    experiments: [
      {key: "rate", values: ["5", "10", "15", "20", "30"]},
      {key: "price", values: ["40", "75", "100", "150", "200"]},
    ],
    connections: ["percent-off-calculator", "sales-tax-calculator", "percent-calculator", "margin-calculator", "tip-calculator"],
  },
  "down-payment-calculator": {
    question: "How much of your savings can go toward the price?",
    answer: "Set aside closing expenses, the move and whatever reserve you plan to keep. The rest can fund the down payment. A price increase has two effects when the down percentage stays fixed. You need more cash upfront and you borrow more, so both sides of the budget change.",
    context: "Start with the cash expected to be available on closing day. Deduct any separate fees and the amount you intend to keep available after moving. Try the remaining amount as a down payment and compare the resulting monthly cost with a second offer at a lower purchase price.",
    experiments: [
      {key: "down", values: ["3", "5", "10", "15", "20"]},
      {key: "price", values: ["200000", "300000", "400000", "500000", "600000"]},
    ],
    connections: ["closing-cost-calculator", "mortgage-calculator", "house-affordability-calculator", "fha-loan-calculator", "home-sale-proceeds-calculator"],
  },
  "emergency-fund-calculator": {
    question: "Which bills would continue during an income gap?",
    answer: "Start with the spending that would remain if you paused optional purchases. Keep housing, essential travel and required payments visible. A yearly insurance bill due next week may need a separate allowance. Count only savings available for this purpose when deciding how much of the reserve is already funded.",
    context: "A bank balance can include money already promised to rent, a future insurance bill or a tax payment. Subtract those commitments before comparing the remaining cash with a month of essential expenses. Then try a longer interruption or an unexpected bill that arrives in the first week.",
    experiments: [
      {key: "months", values: ["1", "2", "3", "6", "9"]},
      {key: "monthlySaving", values: ["100", "250", "500", "750", "1000"]},
    ],
    connections: ["budget-calculator", "subscription-cost-tracker", "net-worth-tracker", "savings-calculator", "rent-calculator"],
  },
  "estate-tax-calculator": {
    question: "Why does a household balance sheet give a different figure?",
    answer: "Ownership, valuation dates, prior transfers and allowable deductions affect an estate calculation. A family list of assets is a useful inventory, but the taxable amount requires its own rules. Treat the exclusion as a dated assumption in this simplified exercise and verify the applicable law before using it for a filing.",
    context: "An estate inventory can begin with the same assets and liabilities used in a household balance sheet. Tax calculations introduce separate rules about what is included, who owns it and which valuation date applies. Keep the source documents and jurisdiction with the estimate for professional review.",
    experiments: [
      {key: "estate", values: ["12000000", "14000000", "16000000", "18000000", "20000000"]},
      {key: "deductions", values: ["0", "250000", "500000", "1000000", "2000000"]},
    ],
    connections: ["net-worth-tracker", "tax-calculator", "marriage-calculator", "inflation-calculator", "present-value-calculator"],
  },
  "fha-loan-calculator": {
    question: "What changes when the upfront premium is financed?",
    answer: "A financed premium joins the principal on which payments are calculated. Paying it at closing moves that cost to the cash side of the comparison. Keep the ongoing annual premium on its own line and check the program terms for the loan date. An illustrative percentage cannot establish eligibility.",
    context: "A loan comparison can go wrong before the first payment if one estimate includes a financed upfront charge and another assumes cash payment. Start with the same home price and record the cash, loan balance and recurring insurance charges separately. Use actual program eligibility and lender disclosures for the offers.",
    experiments: [
      {key: "price", values: ["180000", "240000", "300000", "360000", "420000"]},
      {key: "down", values: ["3.5", "5", "10", "15", "20"]},
    ],
    connections: ["down-payment-calculator", "closing-cost-calculator", "mortgage-calculator", "va-mortgage-calculator", "apr-calculator"],
  },
  "finance-calculator": {
    question: "Which part of a time value problem is unknown?",
    answer: "Put the opening balance on the left of a timeline and the closing amount on the right. Place regular transfers between them. If the question asks where the balance ends, solve for future value. If it asks what to deposit today, work back from the target using the same timing.",
    context: "A timeline makes a finance problem much easier to recognize. Write the opening amount on the left, each regular payment on its date and the target balance on the right. Cover one figure at a time and ask which calculation would recover it from the others.",
    experiments: [
      {key: "pmt", values: ["0", "100", "250", "500", "750"]},
      {key: "years", values: ["1", "3", "5", "10", "20"]},
    ],
    connections: ["future-value-calculator", "present-value-calculator", "annuity-calculator", "investment-calculator", "compound-interest-calculator"],
  },
  "freelance-rate-calculator": {
    question: "Why does a forty-hour week rarely mean forty invoices?",
    answer: "The hours spent finding work, writing proposals and handling accounts still have to be financed by paid projects. Divide the revenue goal by hours you can actually sell. Even a small change in billable time can change the hourly quote more than trimming one monthly expense.",
    context: "Start a freelance quote with the hours you can actually bill. A client paying for ten hours may also require preparation, meetings and a revision. Look at what the invoice leaves after payment fees, then divide by all the time spent to check the effective hourly rate.",
    experiments: [
      {key: "billable", values: ["40", "50", "60", "70", "80"]},
      {key: "weeksOff", values: ["2", "4", "6", "8", "10"]},
    ],
    connections: ["invoice-generator", "payment-fee-calculator", "break-even-calculator", "commission-calculator", "salary-calculator"],
  },
  "future-value-calculator": {
    question: "What is the future value of a deposit you leave alone?",
    answer: "Run the lump sum without later contributions first. That isolates the effect of growth on money already in place. Add recurring deposits in a second calculation. The gap between the two final balances includes both those deposits and the earnings they had time to produce.",
    context: "A savings goal often starts as a price in today’s dollars. Estimate the price on the date you expect to buy, then project the account to that same date. Comparing a future balance with an unchanged current price can hide a shortfall caused by rising costs.",
    experiments: [
      {key: "initial", values: ["1000", "2500", "5000", "10000", "20000"]},
      {key: "years", values: ["2", "5", "10", "15", "25"]},
    ],
    connections: ["present-value-calculator", "compound-interest-calculator", "annuity-calculator", "savings-calculator", "inflation-calculator"],
  },
  "heloc-calculator": {
    question: "Why might a credit line payment jump even if the rate stays put?",
    answer: "During an interest-only draw period the scheduled payment can leave the principal untouched. Once repayment begins, the same outstanding balance has to be retired over the remaining years. Compare both stages at the balance you expect to use. An unused portion of the credit limit is a separate amount.",
    context: "A line of credit can show a large limit and a much smaller outstanding balance. Sketch the proposed draw dates, amounts and repayments. Use the balance actually drawn for the interest comparison and check how the required payment changes when the repayment phase begins.",
    experiments: [
      {key: "principal", values: ["20000", "40000", "60000", "80000", "100000"]},
      {key: "rate", values: ["4", "5", "6", "7", "8"]},
    ],
    connections: ["home-equity-loan-calculator", "mortgage-amortization-calculator", "debt-ratio-calculator", "refinance-calculator", "repayment-calculator"],
  },
  "home-equity-loan-calculator": {
    question: "What does a second loan add to the monthly housing bill?",
    answer: "Put the existing first mortgage on one line and the new payment on another. A fixed home equity loan creates a separate installment even when the first mortgage never changes. Add both before judging the project budget. Check fees and the consequences of securing the borrowing against the home.",
    context: "A separate home equity loan leaves the existing first mortgage in place. A proposed refinance may replace it. Compare the combined monthly obligations, upfront costs and balances on the same future date before drawing a conclusion from the rate on the additional cash alone.",
    experiments: [
      {key: "principal", values: ["15000", "30000", "45000", "60000", "75000"]},
      {key: "years", values: ["5", "7", "10", "15", "20"]},
    ],
    connections: ["heloc-calculator", "apr-calculator", "debt-ratio-calculator", "refinance-calculator", "payment-calculator"],
  },
  "home-sale-proceeds-calculator": {
    question: "Which offer actually leaves you with more money?",
    answer: "Compare the amounts due to you after credits, percentage fees and loan payoffs. A buyer offering $5,000 more while asking for a $5,000 credit can leave you slightly worse off when fees rise with the price. Check the estimated closing date too, since the requested payoff can change.",
    context: "The accepted sale price is the top line of a closing statement. The useful figure for the next purchase is what remains after the loan payoff, selling costs and other adjustments. Check the payoff date against the expected closing date before relying on a balance from an earlier statement.",
    experiments: [
      {key: "credits", values: ["0", "2500", "5000", "7500", "10000"]},
      {key: "price", values: ["350000", "400000", "450000", "500000", "550000"]},
    ],
    connections: ["closing-cost-calculator", "down-payment-calculator", "mortgage-payoff-calculator", "rent-vs-buy-calculator", "rental-property-calculator"],
  },
  "house-affordability-calculator": {
    question: "What limits the price when income seems high enough?",
    answer: "A housing limit and a total debt limit can both apply. A car payment may leave the housing limit unchanged while using part of the total allowance. After accounting for taxes and insurance, only the remainder is available for principal and interest. That remainder determines the loan the payment can support.",
    context: "Start with a monthly amount that leaves space for the rest of the household budget. Then test a purchase price, down payment and likely ownership expenses against it. Compare the upfront cash required with what remains after the move, especially if selling another home is part of the plan.",
    experiments: [
      {key: "debt", values: ["0", "250", "500", "750", "1000"]},
      {key: "rate", values: ["4.5", "5.5", "6.5", "7.5", "8.5"]},
    ],
    connections: ["debt-ratio-calculator", "down-payment-calculator", "mortgage-calculator", "closing-cost-calculator", "rent-calculator"],
  },
  "inflation-calculator": {
    question: "How much buying power did a pay increase actually add?",
    answer: "Convert the earlier paycheck into dollars of the later month before subtracting it from the new paycheck. A larger number on a pay stub can buy less if prices rose faster. A broad consumer index tracks a reference basket, so your own mix of rent, food and transportation may feel different.",
    context: "A raise changes the figure on a pay stub. Rising prices change what the paycheck can buy. Use the same start and end dates for wages and prices. If savings earned interest during that interval, compare the growth of the account with the change in purchasing power.",
    experiments: [
      {key: "amount", values: ["50", "100", "250", "500", "1000"]},
      {key: "from", values: ["1990-01", "2000-01", "2010-01", "2015-01", "2020-01"]},
    ],
    connections: ["salary-calculator", "future-value-calculator", "present-value-calculator", "cd-calculator", "average-return-calculator"],
  },
  "interest-calculator": {
    question: "How much of the account growth came from interest?",
    answer: "Take the ending balance, subtract the starting amount and remove later deposits. What remains in a simple account with no withdrawals or charges is interest earned. A larger closing balance alone tells you very little when deposits also changed. Keep the payment schedule fixed while comparing quoted rates.",
    context: "A statement can show interest earned, interest paid out and interest added back to principal. Check the dates and treatment of each credit. An account that pays interest into another account will have a different ending balance from one that retains every credit, even at the same quoted rate.",
    experiments: [
      {key: "rate", values: ["2", "4", "6", "8", "10"]},
      {key: "contribution", values: ["0", "50", "100", "200", "300"]},
    ],
    connections: ["simple-interest-calculator", "compound-interest-calculator", "cd-calculator", "savings-calculator", "future-value-calculator"],
  },
  "interest-rate-calculator": {
    question: "Can you recover a loan rate from the payment?",
    answer: "Only when you know which portion pays principal and interest. Remove escrow, service plans and other charges before entering the scheduled amount. For a positive-rate loan, the total scheduled payments must exceed the principal. A mismatched term or omitted balloon payment can make a plausible rate impossible.",
    context: "If you know the amount borrowed, the term and the payment, you can work backward to a rate. Confirm which costs belong in the payment first. Including property tax or an optional service in a principal-and-interest payment will make the inferred borrowing rate appear higher.",
    experiments: [
      {key: "payment", values: ["1200", "1400", "1600", "1800", "2000"]},
      {key: "years", values: ["20", "25", "30", "35", "40"]},
    ],
    connections: ["apr-calculator", "loan-calculator", "payment-calculator", "repayment-calculator", "refinance-calculator"],
  },
  "investment-calculator": {
    question: "Which matters more, the return or the amount invested?",
    answer: "Separate decisions you can schedule from market outcomes you can only model. Compare a larger contribution at the same return with a higher return at the original contribution. Then repeat both over a shorter horizon. The relative importance of the starting amount and later earnings changes as the time available shrinks.",
    context: "An investment projection has at least three moving parts. Contributions add new money, returns change the value of the money already invested and fees reduce the amount kept. Separate those lines before deciding how much of an ending balance came from investment performance.",
    experiments: [
      {key: "pv", values: ["1000", "5000", "10000", "15000", "20000"]},
      {key: "rate", values: ["2", "4", "6", "8", "10"]},
    ],
    connections: ["compound-interest-calculator", "mutual-fund-calculator", "roi-calculator", "average-return-calculator", "inflation-calculator"],
  },
  "invoice-generator": {
    question: "Should a deposit appear as a discount on an invoice?",
    answer: "A deposit records money already received. A discount changes the agreed charge. Even when the balance due looks similar, the underlying sale and the calculation of any applicable tax can differ. Match each deposit to a payment record and keep the invoice total visible alongside the outstanding amount.",
    context: "A client sees the invoice total. The business may receive a smaller deposit after a payment fee. Preserve the original invoice amount, the fee and the settlement date in separate records. That makes it possible to reconcile what the client paid with what reached the bank.",
    experiments: [
      {key: "paid", values: ["0", "100", "200", "300", "400"]},
      {key: "discount", values: ["0", "5", "10", "15", "20"]},
    ],
    connections: ["freelance-rate-calculator", "payment-fee-calculator", "commission-calculator", "cash-flow-calculator", "sales-tax-calculator"],
  },
  "ira-calculator": {
    question: "How do you compare retirement balances with different tax treatments?",
    answer: "Start with the same household cost today. A contribution made from income already taxed can consume more take-home pay than a deductible contribution of the same size. Compare the amount available for spending after the assumed withdrawal treatment and verify contribution eligibility separately for the relevant year.",
    context: "A household might have an IRA, an old workplace plan and a current employer account. List the opening value and new contributions for each separately. A rollover can move money between lines without increasing total retirement assets. Keep the tax treatment of each account visible when planning withdrawals.",
    experiments: [
      {key: "contribution", values: ["0", "1000", "2000", "3000", "4000"]},
      {key: "years", values: ["5", "10", "15", "20", "25"]},
    ],
    connections: ["roth-ira-calculator", "401k-calculator", "retirement-calculator", "rmd-calculator", "annuity-payout-calculator"],
  },
  "irr-calculator": {
    question: "Why does changing the discount rate leave IRR alone?",
    answer: "The internal rate comes from the cash flows and their timing. Changing your required return changes the present value of those same flows and the hurdle the investment must clear. It does not change the rate at which their net present value is zero. Keep the first investment negative in the cash flow list.",
    context: "When a project and a bond both show a return percentage, compare the cash flow dates behind those percentages. A payment received early can change the rate substantially. Keep the original dollar amounts alongside the rate so projects with very different purchase prices remain easy to compare.",
    experiments: [
      {key: "rate", values: ["0", "3", "6", "9", "12"]},
      {key: "flows", values: ["-10000,1000,4000,6000", "-10000,2000,4000,6000", "-10000,3000,4000,6000", "-10000,4000,4000,6000", "-10000,5000,4000,6000"]},
    ],
    connections: ["payback-period-calculator", "roi-calculator", "present-value-calculator", "bond-calculator", "average-return-calculator"],
  },
  "lease-calculator": {
    question: "What is left to pay when the lease ends?",
    answer: "The residual is the value left at the end of the schedule. A larger residual can reduce the regular payment while leaving a larger amount associated with the asset at return or purchase. Read the agreement for any buyout price, fees and return conditions before comparing the lease with ownership.",
    context: "A lease quote can include a payment at signing, monthly installments and an optional purchase price at the end. Compare the cost of returning the asset with the cost of keeping it. The end-of-term payment belongs only in the scenario where it is actually due.",
    experiments: [
      {key: "residual", values: ["4000", "6000", "8000", "10000", "12000"]},
      {key: "months", values: ["24", "30", "36", "42", "48"]},
    ],
    connections: ["auto-lease-calculator", "depreciation-calculator", "payment-calculator", "present-value-calculator", "business-loan-calculator"],
  },
  "loan-calculator": {
    question: "How can a smaller payment produce a larger loan bill?",
    answer: "Extending the repayment period spreads principal across more installments. Each installment can fall even while the balance accrues interest for more months. Compare the total interest, number of payments and final payoff together. If the offers have different fees, add those costs once before comparing the totals.",
    context: "Check the first few rows of a loan schedule against the quoted payment. Interest for a period depends on the outstanding principal, so only part of a regular installment reduces the balance. Fees and extra payments can change the total cash paid even when the scheduled installment stays the same.",
    experiments: [
      {key: "years", values: ["5", "10", "15", "20", "30"]},
      {key: "rate", values: ["3", "4.5", "6", "7.5", "9"]},
    ],
    connections: ["amortization-calculator", "payment-calculator", "apr-calculator", "interest-rate-calculator", "repayment-calculator"],
  },
  "margin-calculator": {
    question: "How can the same sale have a 20% margin and a 25% markup?",
    answer: "An $80 product sold for $100 earns $20 before other expenses. Divide the profit by the $100 price for margin. Divide it by the $80 cost for markup. A quotation based on the wrong denominator can miss the intended profit even when every cost is entered correctly.",
    context: "A shop can earn the same gross margin on two products and keep different amounts after a sale. Processing charges, commissions and discounts may depend on the selling price. Calculate the dollars left per order before using that figure to estimate how many sales cover monthly overhead.",
    experiments: [
      {key: "price", values: ["85", "90", "100", "110", "120"]},
      {key: "cost", values: ["50", "60", "70", "80", "90"]},
    ],
    connections: ["break-even-calculator", "seller-profit-calculator", "payment-fee-calculator", "commission-calculator", "discount-calculator"],
  },
  "marriage-calculator": {
    question: "Why does the split between two incomes matter?",
    answer: "Two households can bring in the same total through different combinations of wages. An illustration comparing separate individual liabilities with a joint calculation changes as that split changes. Hold the tax year and household assumptions steady. A comparison with two single filers is different from computing a married filing separately return.",
    context: "Combining two household budgets is different from estimating a change in income tax. Keep each person’s pay and withholding details separate while you compare filing scenarios for the same tax year. Then review the shared expenses and savings that would affect monthly cash regardless of the tax result.",
    experiments: [
      {key: "incomeB", values: ["0", "25000", "50000", "75000", "100000"]},
      {key: "incomeA", values: ["40000", "60000", "80000", "100000", "120000"]},
    ],
    connections: ["take-home-pay-calculator", "tax-calculator", "salary-calculator", "budget-calculator", "net-worth-tracker"],
  },
  "mortgage-amortization-calculator": {
    question: "When does more of the payment start going toward principal?",
    answer: "Interest is calculated on the outstanding balance. Early in a long mortgage that balance is large, leaving less of a fixed installment for principal. Follow the two amounts across successive rows. Extra principal can bring their crossover forward even when the contractual payment stays unchanged.",
    context: "Print two lines from a mortgage schedule, one near the start and one near a proposed sale date. The regular principal and interest payment might be identical. The balance and the amount going toward principal can be quite different. Those changes matter when comparing a prepayment, a recast or a refinance.",
    experiments: [
      {key: "extra", values: ["0", "100", "250", "500", "750"]},
      {key: "rate", values: ["4", "5", "6", "7", "8"]},
    ],
    connections: ["mortgage-calculator", "mortgage-payoff-calculator", "mortgage-recast-calculator", "amortization-calculator", "refinance-calculator"],
  },
  "mortgage-buydown-calculator": {
    question: "Which payment belongs in the long-term budget?",
    answer: "Look at the first payment after the subsidy runs out. The temporary fund pays part of the required installment early on. A buyer who can meet the opening payment may face a different budget once the full amount arrives. Compare that increase with a permanent rate reduction at the same upfront cost.",
    context: "A temporary payment subsidy can change the amount a borrower pays in the first years while the underlying loan follows its original schedule. Put the payment after the subsidy ends beside the first payment. Compare both with a separate quote for a permanent rate reduction and the cash due at closing.",
    experiments: [
      {key: "loan", values: ["200000", "260000", "320000", "380000", "440000"]},
      {key: "rate", values: ["4.5", "5", "5.5", "6", "6.5"]},
    ],
    connections: ["mortgage-points-calculator", "closing-cost-calculator", "mortgage-calculator", "house-affordability-calculator", "mortgage-amortization-calculator"],
  },
  "mortgage-calculator": {
    question: "How much house does a rate change put out of reach?",
    answer: "Start with a monthly budget and subtract taxes, insurance and dues. What remains has to support the loan. A higher rate uses more of each payment for interest, especially at the beginning. Check how far the purchase price would have to fall to keep the same monthly commitment.",
    context: "A listing price alone leaves several decisions open. Start with the cash available after closing expenses, then check the loan amount that remains. Compare the initial monthly payment with the balance you would still owe in the year you might move. A lower rate with an upfront charge needs that same timeline.",
    experiments: [
      {key: "price", values: ["250000", "325000", "400000", "475000", "550000"]},
      {key: "rate", values: ["4.5", "5.5", "6.5", "7.5", "8.5"]},
    ],
    connections: ["down-payment-calculator", "closing-cost-calculator", "mortgage-amortization-calculator", "mortgage-points-calculator", "house-affordability-calculator"],
  },
  "mortgage-calculator-uk": {
    question: "What happens when an introductory mortgage deal ends?",
    answer: "A two-year fixed deal can sit inside a much longer repayment term. Estimate the balance on the date the deal expires. Use that balance, the remaining term and a replacement rate for the next payment comparison. Keep figures in pounds and check any product fee separately.",
    context: "A UK mortgage offer can specify an initial rate period inside a much longer repayment term. Keep the deposit, fees and payments in pounds. Use the projected balance at the end of the initial deal to test a new rate over the remaining term, with the actual product conditions beside you.",
    experiments: [
      {key: "price", values: ["180000", "240000", "300000", "360000", "420000"]},
      {key: "years", values: ["15", "20", "25", "30", "35"]},
    ],
    connections: ["mortgage-amortization-calculator", "mortgage-payoff-calculator", "interest-rate-calculator", "debt-ratio-calculator", "down-payment-calculator"],
  },
  "mortgage-payoff-calculator": {
    question: "How many payments can an extra principal amount remove?",
    answer: "A regular overpayment shrinks the balance and reduces later interest. The last payment can be smaller than the usual installment because only the remaining debt is due. Count the actual installments in the schedule. Dividing the interest saved by the monthly payment misses part of the time saved.",
    context: "An additional payment can shorten the life of a mortgage without lowering next month’s scheduled bill. Compare the payoff dates first. If the immediate goal is a lower required payment, check whether a lender offers a recast and what would happen to the remaining interest in that case.",
    experiments: [
      {key: "extra", values: ["0", "75", "150", "300", "600"]},
      {key: "years", values: ["10", "15", "20", "25", "30"]},
    ],
    connections: ["mortgage-recast-calculator", "mortgage-amortization-calculator", "amortization-calculator", "refinance-calculator", "repayment-calculator"],
  },
  "mortgage-points-calculator": {
    question: "When do discount points pay for themselves if you move?",
    answer: "On the sale date you settle whatever principal remains. A comparison based only on the payment difference misses that last transaction. Add the difference in payoff balances to the money saved each month, then deduct the upfront charge. Compare rates and point prices that the lender actually offers together.",
    context: "A point quote gives you a cost today and a different interest rate over time. Place both loan estimates on the same proposed closing date. Then compare the payments and outstanding balances at a likely sale or refinance date. The timing of that event can change which offer costs less.",
    experiments: [
      {key: "horizon", values: ["12", "36", "60", "84", "120"]},
      {key: "points", values: ["0.25", "0.5", "1", "1.5", "2"]},
    ],
    connections: ["mortgage-buydown-calculator", "closing-cost-calculator", "apr-calculator", "refinance-calculator", "mortgage-calculator"],
  },
  "mortgage-recast-calculator": {
    question: "How much of the benefit comes from making the lump sum?",
    answer: "Compare two loans immediately after the same principal payment. One keeps the original installment and finishes sooner. The other spreads what remains over the original schedule. The gap in future interest measures the cost of choosing the smaller required installment, before accounting for any recast fee.",
    context: "A recast comparison starts immediately after a lump sum is credited. Use that reduced principal on both schedules. Keep the original payment on one and apply the proposed new payment on the other. This separates the effect of paying down debt from the effect of lowering the monthly obligation.",
    experiments: [
      {key: "lump", values: ["10000", "25000", "50000", "75000", "100000"]},
      {key: "months", values: ["120", "180", "240", "300", "360"]},
    ],
    connections: ["mortgage-payoff-calculator", "mortgage-amortization-calculator", "refinance-calculator", "amortization-calculator", "home-equity-loan-calculator"],
  },
  "mutual-fund-calculator": {
    question: "Which return should you enter after fund expenses?",
    answer: "Read how the reported performance was calculated. If ongoing expenses already reduce the published return, deducting them again counts them twice. Keep transaction charges and any separate account fee visible. Compare funds over matching dates with the same treatment of distributions and new deposits.",
    context: "A fund statement can show a distribution and a lower price per share on the same date. Check how the return series treats distributions before adding them separately. Compare investment growth, contributions, fees and purchasing power over the same dates to make sense of the ending balance.",
    experiments: [
      {key: "rate", values: ["2", "4", "6", "8", "10"]},
      {key: "years", values: ["3", "5", "10", "15", "20"]},
    ],
    connections: ["investment-calculator", "average-return-calculator", "compound-interest-calculator", "roi-calculator", "inflation-calculator"],
  },
  "net-worth-tracker": {
    question: "Why can net worth rise while available cash falls?",
    answer: "Making a principal payment reduces cash and debt together. A higher estimate for the value of the house can then raise total net worth without putting a dollar in the checking account. Compare liquid resources separately and use the same valuation date for both sides of the balance sheet.",
    context: "A monthly snapshot is easier to interpret when all account balances come from the same date. A transfer posted to one account on Friday and the other on Monday can temporarily disappear from the total. Check pending transfers before attributing a change to spending or investment performance.",
    experiments: [
      {key: "assets.0.amount", values: ["5000", "10000", "15000", "20000", "25000"]},
      {key: "debts.0.amount", values: ["120000", "150000", "180000", "210000", "240000"]},
    ],
    connections: ["budget-calculator", "emergency-fund-calculator", "savings-calculator", "home-sale-proceeds-calculator", "debt-payoff-calculator"],
  },
  "payback-period-calculator": {
    question: "Which payment gets the project back to even?",
    answer: "Follow the cumulative cash balance until it first reaches zero. A fractional payback assumes something about when money comes in during that period. A contract paid only on completion may require waiting for the entire period. Later profits also matter when comparing projects with the same recovery date.",
    context: "A cash register upgrade may save staff time from the first month but require an annual maintenance payment. Place the cash savings and expenses on a timeline. The first date cumulative savings cover the purchase tells you about recovery time. What happens after that date determines much of the total return.",
    experiments: [
      {key: "rate", values: ["0", "4", "8", "12", "16"]},
      {key: "flows", values: ["-8000,2000,3000,6000", "-8000,3000,3000,6000", "-8000,4000,3000,6000", "-8000,5000,3000,6000", "-8000,6000,3000,6000"]},
    ],
    connections: ["irr-calculator", "roi-calculator", "present-value-calculator", "cash-flow-calculator", "break-even-calculator"],
  },
  "payment-calculator": {
    question: "What if a payment quote includes several products?",
    answer: "Ask for a payment on the amount you wanted to borrow before optional additions. Then add each financed charge back to principal and calculate again. The difference between the two payments includes a financing cost as well as the purchase price of the additions.",
    context: "A monthly installment can be calculated from a balance, a rate and a term. If the quoted payment is larger than expected, check for insurance, service plans or other amounts in the bill. Use the loan portion alone when you work backward to check the interest rate.",
    experiments: [
      {key: "years", values: ["1", "2", "3", "4", "5"]},
      {key: "principal", values: ["5000", "7500", "10000", "12500", "15000"]},
    ],
    connections: ["loan-calculator", "interest-rate-calculator", "repayment-calculator", "apr-calculator", "amortization-calculator"],
  },
  "payment-fee-calculator": {
    question: "Why can ten small payments cost more to process than one large payment?",
    answer: "A percentage fee scales with the amount received. A flat charge is collected again on each transaction. Start by matching the total customer spend across the options. Then count how many times the fixed charge applies and check whether the processor rounds its fee on each transaction.",
    context: "A seller wants a particular deposit after processing charges. A percentage fee changes with the amount charged, while a fixed fee applies to each transaction. Compare a single invoice with several smaller ones, then check what remains after the costs of providing the product or service.",
    experiments: [
      {key: "transactions", values: ["1", "2", "5", "10", "20"]},
      {key: "amount", values: ["50", "100", "200", "500", "1000"]},
    ],
    connections: ["invoice-generator", "seller-profit-calculator", "margin-calculator", "break-even-calculator", "freelance-rate-calculator"],
  },
  "pension-calculator": {
    question: "How do you put a lump sum and a pension on the same date?",
    answer: "A check today and a series of future checks need a common comparison date. Discount the future payments back to today, then compare that amount with the lump sum. Examine the assumed payment period, inflation adjustments and survivor benefits separately before interpreting a difference.",
    context: "Two pension options can show different monthly checks because they start on different dates or provide different benefits to a survivor. Put those conditions next to the figures. A present value comparison can help organize the payment dates but cannot assign the same value to every household’s needs.",
    experiments: [
      {key: "years", values: ["10", "15", "20", "25", "30"]},
      {key: "rate", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["annuity-payout-calculator", "retirement-calculator", "present-value-calculator", "social-security-calculator", "annuity-calculator"],
  },
  "percent-off-calculator": {
    question: "Are two 20% discounts the same as 40% off?",
    answer: "After the first reduction a $100 item costs $80. The second discount applies to $80 and saves another $16. The $64 price represents 36% off the original. Keep track of which price a coupon applies to before combining percentage offers with store credit or tax.",
    context: "A display promises an extra percentage off a sale price. Keep the first reduction on one line and calculate the extra discount from what remains. When checking the receipt, separate the amount saved on the merchandise from any change in the tax or fee charged on the purchase.",
    experiments: [
      {key: "fixed", values: ["0", "5", "10", "15", "20"]},
      {key: "rate", values: ["10", "20", "30", "40", "50"]},
    ],
    connections: ["discount-calculator", "percent-calculator", "sales-tax-calculator", "margin-calculator", "tip-calculator"],
  },
  "personal-loan-calculator": {
    question: "How much cash reaches your bank after the origination fee?",
    answer: "If the lender withholds a charge from the amount advanced, the deposit can be smaller than the loan used for calculating installments. Compare the usable proceeds with the expense you need to cover. Then compare the repayment terms on offers that leave the same amount available.",
    context: "A loan offer can quote an amount larger than the cash deposited if an origination charge is withheld. Write down the net proceeds and compare them with the expense you need to cover. Then put the scheduled payment and any debts that remain beside the rest of the monthly budget.",
    experiments: [
      {key: "principal", values: ["3000", "5000", "8000", "10000", "15000"]},
      {key: "years", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["apr-calculator", "payment-calculator", "debt-consolidation-calculator", "repayment-calculator", "budget-calculator"],
  },
  "present-value-calculator": {
    question: "How much would you need today to meet a future bill?",
    answer: "Work backward from the due date. A longer wait gives money more time to grow, so the starting amount can be smaller at a positive assumed rate. Check the rate by growing your answer forward for the same number of periods. It should reproduce the target before rounding.",
    context: "A payment expected in one year has a different present value from the same amount spread across several years. Draw a mark at each payment date before choosing a rate. A bond coupon, a pension check and a final lump sum can then be compared on a common valuation date.",
    experiments: [
      {key: "years", values: ["2", "5", "10", "15", "20"]},
      {key: "rate", values: ["1", "3", "5", "7", "9"]},
    ],
    connections: ["future-value-calculator", "bond-calculator", "annuity-payout-calculator", "irr-calculator", "pension-calculator"],
  },
  "refinance-calculator": {
    question: "Did the new rate lower the bill or did the loan start over?",
    answer: "First match the proposed term to the months remaining on the existing loan. That isolates the interest rate change. Then run the offered term and compare balances on the day you expect to sell. A smaller monthly payment can leave a larger payoff at that date.",
    context: "A new loan can reduce the monthly bill simply by spreading repayment over more years. Compare a refinance with the existing mortgage over a common holding period. Include closing expenses and the payoff balance at the end of that period. Then check what a separate principal payment would accomplish.",
    experiments: [
      {key: "fees", values: ["0", "2000", "4000", "6000", "8000"]},
      {key: "newRate", values: ["4", "4.5", "5", "5.5", "6"]},
    ],
    connections: ["mortgage-calculator", "mortgage-points-calculator", "mortgage-recast-calculator", "apr-calculator", "mortgage-payoff-calculator"],
  },
  "rent-calculator": {
    question: "How much base rent fits once utilities are included?",
    answer: "Compare two apartments on the same list of services. A lower advertised rent can lose its advantage when heat, parking and water are billed separately. Subtract recurring charges from the full monthly housing allowance. Keep one-time moving costs and refundable deposits on a separate cash list.",
    context: "Take the rent listed in the advertisement and add any required recurring charges. Keep deposits and move-in costs in a second column. Check both against the cash available on the move date and the regular paychecks that will cover the rest of the lease.",
    experiments: [
      {key: "utilities", values: ["0", "100", "200", "300", "400"]},
      {key: "income", values: ["36000", "48000", "60000", "72000", "84000"]},
    ],
    connections: ["budget-calculator", "debt-ratio-calculator", "rent-vs-buy-calculator", "emergency-fund-calculator", "salary-calculator"],
  },
  "rent-vs-buy-calculator": {
    question: "Why does an expected move change the comparison so much?",
    answer: "Buying and selling create costs at both ends of ownership. A short stay gives those costs fewer years to spread over. Compare what you would keep after selling with what the renter could accumulate using the same starting cash and any monthly difference.",
    context: "Compare renting and buying on a date when both households move again. One household may sell a home and repay a mortgage. The other may have savings invested outside the property. Include the cash needed at the start and the proceeds available at the end on both sides.",
    experiments: [
      {key: "years", values: ["2", "4", "7", "10", "15"]},
      {key: "appreciation", values: ["-1", "0", "1", "2", "3"]},
    ],
    connections: ["rent-calculator", "home-sale-proceeds-calculator", "closing-cost-calculator", "mortgage-calculator", "investment-calculator"],
  },
  "rental-property-calculator": {
    question: "What does a month without a tenant cost?",
    answer: "A vacant month removes rent while taxes, insurance and debt payments can continue. One month out of twelve represents about 8.33% of scheduled annual rent. Separate lost rent from operating expenses so the vacancy allowance does not count the same missed payment twice.",
    context: "A rental property can show a positive monthly cash balance even in a year when a major repair absorbs most of the income. Make a separate line for occasional costs. At sale, subtract the remaining loan and selling expenses before comparing the proceeds with the cash originally invested.",
    experiments: [
      {key: "vacancy", values: ["0", "5", "10", "15", "20"]},
      {key: "rent", values: ["1800", "2100", "2400", "2700", "3000"]},
    ],
    connections: ["rent-vs-buy-calculator", "home-sale-proceeds-calculator", "roi-calculator", "mortgage-calculator", "cash-flow-calculator"],
  },
  "repayment-calculator": {
    question: "What minimum payment actually reduces a balance?",
    answer: "Compare the payment with the first period’s interest. A payment that merely covers interest leaves the opening principal intact. Any amount above that starts reducing the debt. Over later periods a fixed payment can retire more principal as the interest charge declines.",
    context: "A repayment plan needs a payment you can sustain and a date when the balance reaches zero. For more than one debt, record the minimum on each and decide where any extra payment goes. The order can affect the interest total even if the monthly budget never changes.",
    experiments: [
      {key: "payment", values: ["200", "250", "300", "400", "500"]},
      {key: "rate", values: ["4", "6", "8", "10", "12"]},
    ],
    connections: ["payment-calculator", "loan-calculator", "credit-card-calculator", "debt-payoff-calculator", "amortization-calculator"],
  },
  "retirement-calculator": {
    question: "How much of retirement spending must savings cover?",
    answer: "A household spending $60,000 with $20,000 of dependable annual income has a $40,000 first-year gap. Compare income and expenses on the same tax and inflation basis. A pension that stays level can cover a smaller share of costs later even when the first year looks comfortable.",
    context: "A retirement budget changes when a pension or another benefit begins. Sketch the first few years month by month and identify what must come from savings in each period. Over a longer period, distinguish benefits that adjust over time from payments that stay at a fixed dollar amount.",
    experiments: [
      {key: "spending", values: ["40000", "50000", "60000", "70000", "80000"]},
      {key: "other", values: ["0", "10000", "20000", "30000", "40000"]},
    ],
    connections: ["pension-calculator", "annuity-payout-calculator", "social-security-calculator", "rmd-calculator", "inflation-calculator"],
  },
  "rmd-calculator": {
    question: "Why can the distribution rise after the account falls?",
    answer: "The calculation has a balance and a divisor. If the divisor falls proportionally faster than the balance, the quotient rises. Use the correct prior year-end value and distribution table for the account. The illustration alone cannot establish when a particular owner or beneficiary has to start withdrawing.",
    context: "A required distribution and a spending plan can involve different amounts. First identify the account, applicable year and reference balance for the distribution. Then compare the resulting figure with planned withdrawals and other income. Keep any withholding separate from the gross amount distributed.",
    experiments: [
      {key: "age", values: ["75", "78", "82", "85", "90"]},
      {key: "balance", values: ["100000", "200000", "300000", "400000", "500000"]},
    ],
    connections: ["ira-calculator", "retirement-calculator", "annuity-payout-calculator", "social-security-calculator", "take-home-pay-calculator"],
  },
  "roi-calculator": {
    question: "Did the investment earn the advertised percentage after costs?",
    answer: "List the money committed, the amount recovered and the separate charges. Count every cost once. A return quoted for the whole holding period answers a different question from an annualized return. Matching the dates matters just as much as matching the starting investment.",
    context: "A return percentage is easier to compare when you know how much money was committed and for how long. Write down any interim payments, the amount received on sale and the costs paid along the way. An annualized rate and the time needed to recover the investment add different information.",
    experiments: [
      {key: "proceeds", values: ["8000", "10000", "12000", "15000", "20000"]},
      {key: "fees", values: ["0", "250", "500", "750", "1000"]},
    ],
    connections: ["average-return-calculator", "irr-calculator", "payback-period-calculator", "investment-calculator", "depreciation-calculator"],
  },
  "roth-ira-calculator": {
    question: "How much does the comparison depend on tax timing?",
    answer: "Track the amount taken out of today’s spending money as well as the deposit that reaches the account. The two can differ when comparing account types. Model the assumed withdrawal treatment separately and check the legal requirements for qualified withdrawals before interpreting after-tax totals.",
    context: "A contribution made today can grow for longer than one made in a later year. Compare account projections with the same deposit dates and investment assumptions. When comparing retirement income, keep the tax treatment and eligibility conditions of each account separate from its growth calculation.",
    experiments: [
      {key: "contribution", values: ["0", "1500", "3000", "4500", "6000"]},
      {key: "years", values: ["5", "10", "15", "20", "30"]},
    ],
    connections: ["ira-calculator", "401k-calculator", "retirement-calculator", "compound-interest-calculator", "annuity-payout-calculator"],
  },
  "salary-calculator": {
    question: "What does an hourly offer mean over a working year?",
    answer: "Build the year from paid hours. A week of unpaid leave reduces annual income even when the hourly rate stays the same. Check whether paid holidays are already included in the quoted schedule. An annual salary divided by twelve gives a monthly average even for a biweekly payroll.",
    context: "A salary offer names an annual figure while rent and other bills arrive monthly. Check how often paychecks arrive, how many hours the job requires and what deductions apply. For a comparison with freelance work, allow for time spent on administration and time without billable assignments.",
    experiments: [
      {key: "hours", values: ["20", "25", "30", "35", "40"]},
      {key: "amount", values: ["18", "24", "30", "36", "42"]},
    ],
    connections: ["take-home-pay-calculator", "time-card-calculator", "freelance-rate-calculator", "budget-calculator", "inflation-calculator"],
  },
  "sales-tax-calculator": {
    question: "How much tax is inside a tax-inclusive price?",
    answer: "A $108 receipt at 8% tax represents a $100 taxable sale plus $8 tax. Multiplying the full receipt by 8% would tax the tax itself. Reverse the original multiplication by dividing by 1.08. Separate exempt items and other charges before reconciling a mixed receipt.",
    context: "A customer receipt and a supplier invoice can show tax in different ways. Identify the taxable subtotal, confirm whether the displayed prices include tax and check which discounts have already been applied. The examples use stated rates to illustrate the arithmetic. Local rules determine the actual amount due.",
    experiments: [
      {key: "amount", values: ["25", "50", "100", "150", "200"]},
      {key: "rate", values: ["0", "3", "5", "7.5", "9"]},
    ],
    connections: ["vat-calculator", "discount-calculator", "percent-calculator", "tip-calculator", "invoice-generator"],
  },
  "savings-calculator": {
    question: "Can a small automatic transfer close the savings gap?",
    answer: "Divide the remaining goal by the number of deposits left for a starting estimate with no interest. Then apply the account rate and deposit timing. If the answer depends heavily on interest, try a lower rate and see whether another transfer would protect the deadline.",
    context: "A savings plan can have several jobs at once. Part of the balance may need to stay available for emergencies while another part has a specific purchase date. Compare deposit timing, access to the money and the likely cost of the goal before treating every dollar as available for the same purpose.",
    experiments: [
      {key: "contribution", values: ["50", "100", "150", "200", "300"]},
      {key: "years", values: ["1", "3", "5", "7", "10"]},
    ],
    connections: ["compound-interest-calculator", "emergency-fund-calculator", "cd-calculator", "future-value-calculator", "inflation-calculator"],
  },
  "seller-profit-calculator": {
    question: "Does free shipping leave enough to cover overhead?",
    answer: "Enter what the buyer pays for shipping separately from what you pay the carrier. A zero customer charge can still leave a substantial cost in the order. Compare contribution per order before fixed expenses, then check how many completed orders are needed to cover the month.",
    context: "A marketplace statement may show the customer’s payment, a platform charge and a deposit to your account. Subtract the cost of the item and fulfillment expenses as well before calling the remainder profit. A return or partial refund can change several of those lines on different dates.",
    experiments: [
      {key: "orders", values: ["25", "50", "100", "150", "200"]},
      {key: "shippingCost", values: ["3", "5", "7", "9", "11"]},
    ],
    connections: ["payment-fee-calculator", "margin-calculator", "break-even-calculator", "commission-calculator", "invoice-generator"],
  },
  "simple-interest-calculator": {
    question: "Why are equal periods worth the same amount of simple interest?",
    answer: "Every period begins the calculation with the original principal. On $1,000 at 5% per year, each full year contributes $50. Interest already earned stays outside the next calculation. A growing interest amount on a statement suggests that compounding or another change may be involved.",
    context: "Consider a note that pays interest on the original amount for three years. If the interest is paid out annually, record those payments separately. Compare that cash stream with an account that adds the interest back to its balance. The difference becomes visible after the first credit.",
    experiments: [
      {key: "principal", values: ["1000", "2000", "3000", "4000", "5000"]},
      {key: "years", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["compound-interest-calculator", "interest-calculator", "cd-calculator", "interest-rate-calculator", "future-value-calculator"],
  },
  "social-security-calculator": {
    question: "Which benefit amount belongs in a claiming-age comparison?",
    answer: "Start with the amount for the assumed full retirement age. A statement may also show a figure already adjusted for an earlier or later start. Applying the adjustment to that figure a second time distorts the comparison. Keep the monthly benefit and the number of checks separate.",
    context: "A benefit estimate becomes more useful when you place the expected first payment beside the start dates of other income. A household might rely on savings for the intervening months. Keep the estimate from your official benefit record with the assumptions used in any longer retirement projection.",
    experiments: [
      {key: "claim", values: ["62", "64", "66", "68", "70"]},
      {key: "benefit", values: ["1000", "1500", "2000", "2500", "3000"]},
    ],
    connections: ["retirement-calculator", "pension-calculator", "annuity-payout-calculator", "rmd-calculator", "inflation-calculator"],
  },
  "student-loan-calculator": {
    question: "What happens between the last class and the first payment?",
    answer: "Find out whether interest accrues during the gap and when any unpaid amount joins principal. The balance entering repayment may differ from the original amount borrowed. Compare loans separately if they have different rates or subsidy rules. A blended estimate can hide which balance is growing.",
    context: "A school cost estimate describes the amount needed for attendance. A loan schedule describes what repayment could look like after borrowing. Keep grants and other funding outside the loan principal, identify when interest starts and list any existing loans before combining the projected payments.",
    experiments: [
      {key: "defer", values: ["0", "6", "12", "18", "24"]},
      {key: "principal", values: ["10000", "20000", "30000", "40000", "50000"]},
    ],
    connections: ["college-cost-calculator", "repayment-calculator", "payment-calculator", "debt-consolidation-calculator", "debt-ratio-calculator"],
  },
  "subscription-cost-tracker": {
    question: "Will an annual offer save money if you cancel early?",
    answer: "Compare the annual charge with the number of monthly payments you actually expect to make. A discount against twelve months can disappear if the service is useful for only eight. Record the renewal month as well as the average monthly cost so the larger payment is visible.",
    context: "A yearly renewal divided by twelve is useful for a monthly budget. The actual payment still arrives on one date. Group subscriptions by renewal month to find expensive periods and compare the annual payment with the cost of keeping a monthly plan only for the months you need.",
    experiments: [
      {key: "subscriptions.0.cost", values: ["5", "10", "15", "20", "25"]},
      {key: "subscriptions.1.cost", values: ["5", "10", "20", "30", "40"]},
    ],
    connections: ["budget-calculator", "emergency-fund-calculator", "savings-calculator", "cash-flow-calculator", "discount-calculator"],
  },
  "take-home-pay-calculator": {
    question: "Why does a raise produce a smaller change in the bank deposit?",
    answer: "Start with the gross pay difference for one pay period. Compare changes in deductions and each withholding line before looking at the net deposit. An annual tax estimate can help explain the direction, but benefit elections and payroll settings can make an actual check differ.",
    context: "To reconcile a pay stub, start with earnings for that pay period and follow each deduction to the deposit. A retirement contribution may reduce current take-home pay while increasing an account balance. An annual tax estimate and the tax withheld from a single check answer separate questions.",
    experiments: [
      {key: "pretax", values: ["0", "1000", "3000", "5000", "7000"]},
      {key: "income", values: ["45000", "60000", "75000", "90000", "105000"]},
    ],
    connections: ["salary-calculator", "tax-calculator", "marriage-calculator", "401k-calculator", "budget-calculator"],
  },
  "tax-calculator": {
    question: "Why do two people on the same salary owe different amounts?",
    answer: "A salary is only the starting point. Filing status, eligible deductions and credits can change the calculation before withholding enters the picture. Compare tax liability first. Then subtract payments already made to understand why a refund can change even when the underlying tax stays the same.",
    experiments: [
      {key: "income", values: ["40000", "60000", "80000", "100000", "120000"]},
      {key: "pretax", values: ["0", "1000", "2000", "3000", "4000"]},
    ],
    connections: ["take-home-pay-calculator", "marriage-calculator", "salary-calculator", "ira-calculator", "social-security-calculator"],
  },
  "va-mortgage-calculator": {
    question: "How does financing a funding fee change a VA loan example?",
    answer: "Trace the fee from the closing statement to the loan amount. Paying it upfront uses cash immediately. Financing it increases the principal and can increase interest over the term. Use the applicable fee or exemption for the borrower and compare both options with the same purchase price.",
    context: "Two mortgage offers with different upfront charges can produce different loan balances at the same purchase price. Check whether a funding fee applies in the actual case and how it is paid. Keep any cash payment separate from charges financed over the term when comparing lender estimates.",
    experiments: [
      {key: "price", values: ["200000", "300000", "400000", "500000", "600000"]},
      {key: "down", values: ["0", "5", "10", "15", "20"]},
    ],
    connections: ["fha-loan-calculator", "down-payment-calculator", "closing-cost-calculator", "mortgage-calculator", "apr-calculator"],
  },
  "vat-calculator": {
    question: "Why is 20% VAT only one sixth of the gross price?",
    answer: "A net price of 100 plus 20 tax makes a gross amount of 120. The tax is 20 out of 120, which simplifies to one sixth. Identify whether the supplier quoted a net or a gross figure before applying the rate. Use the rate applicable to the transaction.",
    context: "A supplier may quote prices before VAT while a customer sees a tax-inclusive price. Identify which amount you have before multiplying by a rate. When a discount or credit changes the invoice, reconcile the net amount, the tax and the amount payable as three separate figures.",
    experiments: [
      {key: "amount", values: ["50", "100", "200", "500", "1000"]},
      {key: "rate", values: ["5", "10", "15", "20", "25"]},
    ],
    connections: ["sales-tax-calculator", "invoice-generator", "margin-calculator", "discount-calculator", "percent-calculator"],
  },
};
