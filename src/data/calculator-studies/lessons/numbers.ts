import type {Lesson} from './types';

export const numbersLessons: Lesson[] = [
  {
    tools: ["matrix-calculator"],
    id: "shop-matrix", title: "How a price list turns into a matrix product",
    paragraphs: [
      "A small print shop offers posters and postcards. The north counter sells three posters and five postcards on Monday. The south counter sells two posters and eight postcards. Posters cost $12 each and postcards cost $2. You want a single column showing the sales at each counter.",
      "Write a first matrix with one row per counter. Put 3, 5 on the first line and 2, 8 on the second. Give the columns a fixed meaning, posters first and postcards second. The second matrix is a column with 12 on the first line and 2 on the next. Select A × B. There are two columns in the sales matrix and two rows in the price matrix, so the inner dimensions match.",
      "The first dot product is three posters at $12 plus five postcards at $2. The answer is $46. The south counter earned two times $12 plus eight times $2, or $40. Your output should contain two rows and one column. If you get one number for the whole store, check whether you added the two counters before multiplying.",
      "There is a mistake that no dimension warning can catch. Suppose the price list arrives in alphabetical order with postcards first. Reversing just the prices changes the north counter to three times $2 plus five times $12, or $66. The dimensions are still perfect. Write a label beside every row and column on paper when copying a problem into numeric fields.",
      "Try adding a second column to the price matrix for a sale day. Use $10 for a poster and $1 for a postcard. Each row of the resulting matrix now gives one counter’s revenue at both price levels, assuming quantities stay fixed. This is a useful way to compare prices without retyping the entire sales record.",
    ],
    table: {
      caption: "Expected product for two price lists",
      headers: ["Counter","Sales row in poster, postcard order","Regular price column","Sale price column"],
      rows: [
        ["North","3 posters, 5 postcards","$46","$35"],
        ["South","2 posters, 8 postcards","$40","$28"],
        ["Check by adding the two rows","5 posters, 13 postcards","$86","$63"],
      ],
    },
  },
  {
    tools: ["mean-median-mode-range-calculator", "standard-deviation-calculator", "statistics-calculator", "average-calculator", "z-score-calculator"],
    id: "wait-times", title: "What one delayed order does to the average wait",
    paragraphs: [
      "A lunch counter records five waits in minutes. They are 4, 5, 5, 6 and 10. The sum is 30 minutes, so the mean is six. The middle order after sorting took five minutes, and five is also the only repeated value. The range runs from four to ten, a spread of six minutes.",
      "Now imagine that the last ticket was entered incorrectly. It took 20 minutes, not ten. The total rises by ten minutes across five orders, so the mean goes up by two minutes. The median and mode stay at five. The corrected range is 16 minutes. A single late order changes some of the summary measures sharply while leaving others alone.",
      "The first list also makes a useful check on the standard deviation. Subtract the original mean of six from every wait. The differences are negative two, negative one, negative one, zero and four. They add to zero. Squaring each difference and adding gives 22. For the entire set of five orders, divide by five and take the square root to get about 2.10 minutes. For a sample used to estimate wider variation, the usual sample formula divides by four before taking the root, giving about 2.35 minutes.",
      "A manager asking how much time to allow for lunch might care about the longest wait as well as the middle one. Keep the original tickets available. Before excluding a long delay, find out whether it was a data entry error, a genuine service problem or a type of order you meant to study separately.",
    ],
    table: {
      caption: "Two versions of the same five-ticket record",
      headers: ["Measure","Before the correction","After the correction"],
      rows: [
        ["Total waiting time","30 minutes","40 minutes"],
        ["Mean","6 minutes","8 minutes"],
        ["Median","5 minutes","5 minutes"],
        ["Mode","5 minutes","5 minutes"],
        ["Range","6 minutes","16 minutes"],
        ["Largest single wait","10 minutes","20 minutes"],
      ],
    },
  },
  {
    tools: ["p-value-calculator", "confidence-interval-calculator", "sample-size-calculator"],
    id: "evidence", title: "What would count as a meaningful difference?",
    paragraphs: [
      "Imagine comparing two checkout systems. Before collecting data, the manager decides that a reduction of at least ten seconds per transaction would justify a change. The study estimates a reduction of four seconds, with a confidence interval from two to six seconds. The data can give fairly strong evidence of a difference from zero while the entire interval still falls short of the manager’s target.",
      "Now suppose the estimate is twelve seconds, with an interval from a two-second increase to a 26-second reduction. The range includes both no improvement and a reduction large enough to matter. The point estimate alone hides that uncertainty.",
      "When presenting a test, give the effect in its original units, identify the comparison and state the uncertainty alongside the p-value. A probability calculated under a null hypothesis does not measure how much time the new system saves. Deciding whether a difference is useful requires a threshold in seconds and a reason for choosing it.",
    ],
  },
  {
    tools: ["day-of-the-week-calculator", "day-counter", "date-calculator"],
    id: "fridays", title: "When does a repeating date land on the same weekday again?",
    paragraphs: [
      "A reading club meets every ten days. The first meeting is on a Tuesday. The organizer wants to know when another meeting will fall on Tuesday and how many dates to put on the calendar. The problem is easier if you separate the number of days since the first meeting from the number of meetings held.",
      "Seven days after a Tuesday is another Tuesday. Ten days after a Tuesday is three weekdays farther along, a Friday. Each ten-day interval has the same effect as advancing three places around a seven-day week. After the second interval the meeting falls on Monday. Carry on until you reach Tuesday again.",
      "The first return takes seven intervals, or 70 days. That is ten full weeks. The calendar contains eight meetings if you include both the original Tuesday and the returning Tuesday. Someone who entered seven meetings would stop one date too soon. Counting the starting date as day one also changes the answer by a day if the calculator expects elapsed days.",
      "To check a long interval quickly, divide the elapsed day count by seven and keep the remainder. For 93 days the quotient is 13 and the remainder is two. The full weeks do nothing to the weekday. Two days after Tuesday is Thursday. For a date 93 days earlier, move in the opposite direction and land on Sunday.",
      "A repeating monthly appointment follows a different rule. From the first day of a 31-day month to the first day of the next month, the weekday advances three places. A 30-day month advances it two. A 28-day February leaves it unchanged and a 29-day February advances it one. Use calendar months for a meeting on the first of each month and elapsed days for the book club’s ten-day interval.",
    ],
    table: {
      caption: "Meeting numbers and elapsed days",
      headers: ["Meeting","Elapsed days","Full weeks and days left","Weekday"],
      rows: [
        ["1","0","0 weeks, 0 days","Tuesday"],
        ["2","10","1 week, 3 days","Friday"],
        ["3","20","2 weeks, 6 days","Monday"],
        ["4","30","4 weeks, 2 days","Thursday"],
        ["5","40","5 weeks, 5 days","Sunday"],
        ["6","50","7 weeks, 1 day","Wednesday"],
        ["7","60","8 weeks, 4 days","Saturday"],
        ["8","70","10 weeks, 0 days","Tuesday"],
      ],
    },
  },
  {
    tools: ["hours-calculator", "time-calculator", "time-card-calculator", "time-zone-calculator", "sleep-calculator", "time-duration-calculator"],
    id: "overnight", title: "An overnight interval with a break",
    paragraphs: [
      "A shift begins at 10:40 p.m. on Friday and ends at 6:15 a.m. on Saturday. Assume a single local time zone with no clock change that night. From the start to midnight is one hour and twenty minutes. From midnight to the end is another six hours and fifteen minutes. Together that makes seven hours and 35 minutes.",
      "Suppose a 20-minute break is excluded from the time record. The counted interval falls to seven hours and fifteen minutes, or 435 minutes. Divide by 60 to get 7.25 decimal hours. Writing 7.15 in a decimal hours field would record seven hours and nine minutes, six minutes short.",
      "If the times came from two different cities, put them on a common clock before subtracting. Keep the calendar dates with them. A local time just after midnight may still be on the previous date in the other city. On a night when clocks change, the difference between the two displayed clock readings may also differ from actual elapsed time. For that case, use dated times with their applicable offsets.",
    ],
  },
  {
    tools: ["percent-calculator", "percent-error-calculator", "percent-off-calculator", "sales-tax-calculator", "discount-calculator", "vat-calculator", "margin-calculator"],
    id: "percent-base", title: "Why taking off 20% does not undo adding 20%",
    paragraphs: [
      "Start with an $80 item. A 20% addition is $16, bringing the total to $96. If you now take 20% off the total, the reduction is $19.20. You end up at $76.80. The percentages look symmetric on paper. The dollar amounts differ because one calculation starts from $80 and the other from $96.",
      "To recover an amount before a 20% addition, divide the total by 1.20. The original $80 reappears. To recover a price before a 20% discount, divide the discounted price by 0.80 instead. A sale price of $80 would then point to a $100 original price.",
      "For a receipt with an included percentage charge, subtract the recovered base from the total to isolate the charge. In the $96 example, the charge is $16. That is 20% of the base and about 16.67% of the total. A margin or error percentage can show the same kind of difference when the reference amount changes. Write down the value that represents 100% before doing any rounding.",
    ],
    table: {
      caption: "Four questions about an $80 entry",
      headers: ["What the $80 represents","Operation","Answer"],
      rows: [
        ["Price before a 20% addition","Multiply by 1.20","$96.00"],
        ["Total after a 20% addition","Divide by 1.20","About $66.67"],
        ["Price before a 20% reduction","Multiply by 0.80","$64.00"],
        ["Price after a 20% reduction","Divide by 0.80","$100.00"],
      ],
    },
  },
  {
    tools: ["tip-calculator", "sales-tax-calculator", "vat-calculator", "expense-splitter"],
    id: "restaurant", title: "How to read a restaurant check before dividing it",
    paragraphs: [
      "A restaurant check shows food and drinks of $84, a $12 coupon, a tax line of $5.76 and a total due of $77.76. Three friends want to leave a tip based on the discounted food and drinks. One person enters $84, another enters $77.76 and a third enters $72. Which calculation matches their agreement?",
      "Write the receipt in the order the amounts appear. Subtracting the coupon leaves $72. The tax line in this example happens to be 8% of that figure. Adding it brings the bill to $77.76. The friends chose the amount after the coupon and before tax, so their tip base is $72. An 18% tip on that amount is $12.96.",
      "Now separate the amount used to calculate the tip from the amount still owed. The restaurant needs the full $77.76 plus the tip. Add $12.96 to get $90.72. Dividing by three gives $30.24 each. If you entered the smaller base in a tool that adds the tip directly to its input, remember to put the tax back before settling the check.",
      "What would change if the group preferred to leave the same tip they would have left without the coupon? Eighteen percent of $84 is $15.12. The payment would rise by $2.16, or 72 cents a person. The base is a choice the group can make explicitly. The rate alone does not identify it.",
      "A receipt can also show an included service charge or a price that already contains tax. Check the printed total and the explanation of each line before adding anything. The sample receipt describes one calculation and makes no claim about the local tax treatment of a coupon or a service charge.",
      "For unequal orders, assign each person their items and agree how to divide the coupon. If the coupon is shared in proportion to item costs, the three discounts must add back to $12. A one-cent adjustment can be necessary when individual shares are rounded.",
    ],
    table: {
      caption: "How the tip base changes an otherwise identical check",
      headers: ["Tip base","Tip at 18%","Total with the original $77.76 due","One third of the total"],
      rows: [
        ["$72 after the coupon, before tax","$12.96","$90.72","$30.24"],
        ["$84 before the coupon","$15.12","$92.88","$30.96"],
        ["$77.76 including tax","$14.00 rounded","$91.76","Two pay $30.59 and one pays $30.58"],
      ],
    },
  },
];
