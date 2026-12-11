import type {Study} from './types';

export const everydayStudies: Record<string, Study> = {
  "age-calculator": {
    question: "Which date determines age on an application?",
    answer: "Use the date named in the instructions. A school cutoff, event date and application date can fall on opposite sides of the same birthday. Check the day immediately before the anniversary and the day itself. A calendar calculation cannot decide a particular organization’s rule for leap-day birthdays.",
    context: "Imagine a family archive with a birth date, a birthday photograph and a note that someone was exactly 100 days old. Check the photograph against the calendar first. The weekday can help verify the caption, while the time and place matter if the event took place near midnight.",
    experiments: [
      {key: "asof", values: ["2025-06-14", "2025-06-15", "2025-06-16", "2025-07-14", "2025-07-15"]},
      {key: "birth", values: ["1992-02-29", "1995-06-15", "1999-12-31", "2000-01-01", "2004-02-29"]},
    ],
    connections: ["date-calculator", "day-counter", "day-of-the-week-calculator", "time-duration-calculator", "time-zone-calculator"],
  },
  "bandwidth-calculator": {
    question: "Why does a 100 Mbps connection take longer than ten seconds for a gigabyte?",
    answer: "A byte contains eight bits. One decimal gigabyte is 8,000 megabits, so an ideal transfer at 100 megabits per second takes 80 seconds. Real throughput depends on the connection and the sender. Check whether a file listing uses binary or decimal units.",
    context: "A file that takes a minute on one connection may take longer after it has been packaged for transfer. Find the number of bytes actually sent, convert to bits if the speed is in bits per second and use the sustained transfer rate for the time estimate.",
    experiments: [
      {key: "size", values: ["1", "2", "5", "10", "20"]},
      {key: "speed", values: ["10", "25", "50", "100", "200"]},
    ],
    connections: ["base64-encode-decode", "time-calculator", "speed-calculator", "scientific-notation-calculator", "binary-calculator"],
  },
  "base64-encode-decode": {
    question: "Why does one extra letter sometimes add four encoded characters?",
    answer: "Base64 groups three input bytes into four output characters. A short final group may need padding. Text length alone cannot tell you the byte count because a character can occupy multiple bytes. Treat the encoded text as readable by anyone who can decode it.",
    context: "Suppose an attachment is stored as text and then included in a link. There may be two transformations to undo. Inspect the surrounding format, reverse the last transformation first and verify the final bytes against a small known example before using a longer file.",
    experiments: [
      {key: "text", values: ["A", "AB", "ABC", "ABCD", "ABCDE"]},
      {key: "text", values: ["cafe", "café", "thé", "茶", "🌻"]},
    ],
    connections: ["url-encode-decode", "bandwidth-calculator", "binary-calculator", "hex-calculator", "password-generator"],
  },
  "board-foot-calculator": {
    question: "Can a lumber order have enough volume but still come up short?",
    answer: "One long board and several short boards can contain the same board footage. Only the long board may yield a continuous rail. Check the longest required piece against stock lengths first. Use board feet to price the order after you have a workable list of cuts.",
    context: "A lumber order starts as a list of lengths, widths, thicknesses and quantities. The area of the finished surface alone leaves the thickness unanswered. If the supplier also quotes delivery by weight, ask which dimensions and product density the delivery estimate assumes.",
    experiments: [
      {key: "boards.0.pieces", values: ["2", "4", "6", "8", "10"]},
      {key: "boards.0.thickness", values: ["0.75", "1", "1.25", "1.5", "2"]},
    ],
    connections: ["fence-calculator", "square-footage-calculator", "density-calculator", "volume-calculator", "conversion-calculator"],
  },
  "bra-size-calculator": {
    question: "Why does the cup letter change with the band size?",
    answer: "The letter is tied to a difference between measurements under a particular sizing system. Moving to a new band can change the letter even when the bust measurement stays the same. Check both measurements against the same brand chart. Treat the result as a starting point for a fit check.",
    context: "A size chart usually groups a continuous measurement into a small number of labels. Before comparing brands, write down the original measurements and the sizing system each brand uses. A conversion can put two measurements in the same units. Fit still depends on the individual product.",
    experiments: [
      {key: "under", values: ["30", "31", "32", "33", "34"]},
      {key: "bust", values: ["35", "36", "37", "38", "39"]},
    ],
    connections: ["conversion-calculator", "shoe-size-conversion", "body-type-calculator", "rounding-calculator", "percent-error-calculator"],
  },
  "btu-calculator": {
    question: "What does a room area estimate leave out?",
    answer: "A sunny room above a garage and a shaded room between apartments can share the same floor plan. Windows, insulation, air leakage and internal heat sources can make their cooling loads different. Compare a quick room estimate with the building details before choosing equipment.",
    context: "A cooling estimate and an electricity bill answer different questions. Floor area and room conditions help describe the space. Power use and hours of operation determine energy consumed. Keep a note of the weather and occupied hours before comparing two rooms with the same floor plan.",
    experiments: [
      {key: "area", values: ["150", "250", "350", "450", "550"]},
      {key: "people", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["square-footage-calculator", "electricity-calculator", "dew-point-calculator", "heat-index-calculator", "solar-savings-calculator"],
  },
  "concrete-calculator": {
    question: "Why does one extra inch matter across a slab?",
    answer: "Each square foot receives the extra thickness. A 240 square foot slab gains 20 cubic feet for every additional inch. Convert the thickness into feet before multiplying. The quantity estimate prices a geometry you specify and cannot establish what thickness a structure needs.",
    context: "A slab order begins with the footprint and a thickness. A separate gravel layer might share that footprint but have a different depth and unit price. Calculate each layer independently before converting the order into the units the supplier sells. A weight quote also needs the supplier’s density.",
    experiments: [
      {key: "depth", values: ["3", "4", "5", "6", "8"]},
      {key: "width", values: ["6", "8", "10", "12", "14"]},
    ],
    connections: ["square-footage-calculator", "gravel-calculator", "volume-calculator", "fence-calculator", "density-calculator"],
  },
  "conversion-calculator": {
    question: "How do you check a conversion without memorizing the whole table?",
    answer: "Start with a known relationship and write the original unit beside the number. Multiply by a fraction that cancels that unit and leaves the desired one. Reverse the conversion using the unrounded result. This catches many misplaced decimal points and inverted factors.",
    context: "A length conversion changes one dimension. A rectangular area changes two and a box volume changes three. Before copying the same conversion factor into every line of a worksheet, mark the dimensions being measured. Speed needs an additional check because its denominator is a unit of time.",
    experiments: [
      {key: "value", values: ["0.5", "1", "2", "5", "10"]},
      {key: "to", values: ["mm", "cm", "m", "ft", "in"]},
    ],
    connections: ["height-calculator", "square-footage-calculator", "speed-calculator", "weight-calculator", "volume-calculator"],
  },
  "date-calculator": {
    question: "How many nights are in a stay that touches five dates?",
    answer: "A Monday arrival and Friday departure touch five calendar dates but span four nights. The arrival date is the starting boundary. If a form asks for every day of attendance including both endpoints, the count changes. Write down what each date represents before choosing the counting convention.",
    context: "The number of calendar days between two dates and the time between two events can tell different stories. A short trip across midnight touches two dates. For a deadline, check whether the agreement names a date, a number of full days or an exact local time.",
    experiments: [
      {key: "end", values: ["2026-01-31", "2026-02-01", "2026-02-28", "2026-03-01", "2026-03-31"]},
      {key: "start", values: ["2024-02-28", "2024-02-29", "2025-02-28", "2025-12-31", "2026-01-01"]},
    ],
    connections: ["day-counter", "day-of-the-week-calculator", "age-calculator", "time-duration-calculator", "time-zone-calculator"],
  },
  "day-counter": {
    question: "Should the starting date count as day one?",
    answer: "A countdown starts at zero elapsed days. A checklist that gives credit for today starts at one. Try a single date as both endpoints to see which rule the calculator is using. Business calendars also need a weekend pattern and a list of closures for the relevant organization.",
    context: "If a reservation begins on a Friday and ends the following Monday, it covers three nights and touches four dates. A work log may count only scheduled hours during that interval. Label the quantity you need before choosing whether the first and last days belong in the count.",
    experiments: [
      {key: "end", values: ["2026-01-02", "2026-01-05", "2026-01-10", "2026-01-15", "2026-01-31"]},
      {key: "inclusive", values: ["no", "yes"]},
    ],
    connections: ["date-calculator", "day-of-the-week-calculator", "hours-calculator", "time-card-calculator", "age-calculator"],
  },
  "day-of-the-week-calculator": {
    question: "Why does the same birthday move to another weekday?",
    answer: "A year of 365 days contains 52 full weeks and one extra day. An interval that includes a leap day has one more day to account for. Check whether February 29 lies inside the dates being compared. That detail matters more than whether the year printed on one endpoint is a leap year.",
    context: "A weekday is useful for checking an invitation copied from an older calendar. Verify the year first, then the local date of the event. An online meeting late in the evening can appear under a different weekday for a guest joining from another time zone.",
    experiments: [
      {key: "date", values: ["2024-02-28", "2024-02-29", "2024-03-01", "2024-03-02", "2024-03-03"]},
      {key: "date", values: ["2023-01-01", "2024-01-01", "2025-01-01", "2026-01-01", "2027-01-01"]},
    ],
    connections: ["date-calculator", "day-counter", "age-calculator", "time-zone-calculator", "time-card-calculator"],
  },
  "density-calculator": {
    question: "Why does loose material weigh less per bucket than a solid block?",
    answer: "A bucket of loose pieces contains gaps. Bulk density uses the entire occupied volume, including those spaces. A solid material density can therefore overstate the delivered mass. Check whether the supplier measured the product loose, settled or compacted before converting a volume order to weight.",
    context: "A delivery quote gives the price by the ton while the plan lists cubic yards. Ask how the material was measured before converting. A loose pile and a compacted layer can occupy different volumes for the same mass. The conversion is only as useful as the density you choose.",
    experiments: [
      {key: "mass", values: ["2", "4", "6", "8", "10"]},
      {key: "volume", values: ["0.5", "1", "2", "4", "5"]},
    ],
    connections: ["mass-calculator", "volume-calculator", "weight-calculator", "gravel-calculator", "molarity-calculator"],
  },
  "dew-point-calculator": {
    question: "Why can a cool glass collect water in a warm room?",
    answer: "Air next to the glass cools as it contacts the surface. If that surface is cold enough to reach the local dew point, moisture can condense. Compare the surface temperature with the dew point of the surrounding air. A room thermometer alone cannot tell you the temperature of a window or pipe.",
    context: "A weather log might record air temperature in Fahrenheit while a room sensor reports Celsius. Convert the temperature before comparing dew points and keep each humidity reading with its original observation time. An apparent temperature from the forecast serves a different purpose from either measurement.",
    experiments: [
      {key: "humidity", values: ["30", "45", "60", "75", "90"]},
      {key: "temperature", values: ["10", "15", "20", "25", "30"]},
    ],
    connections: ["heat-index-calculator", "btu-calculator", "wind-chill-calculator", "conversion-calculator", "percent-error-calculator"],
  },
  "dice-roller": {
    question: "Why is seven more common than two on a pair of six-sided dice?",
    answer: "There are six ordered pairs that sum to seven, from one and six through six and one. Only one ordered pair makes two. Each face can be equally likely while the totals have different probabilities. The examples count possible outcomes independently of any live roll.",
    context: "With two dice, a total of seven has several paths while a total of twelve has only one. Write down the ordered pairs before looking at a series of rolls. The number of possible paths explains why some sums appear more often, even with fair dice.",
    experiments: [
      {key: "sides", values: ["4", "6", "8", "10", "12"]},
      {key: "count", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["random-number-generator", "probability-calculator", "permutation-and-combination-calculator", "average-calculator", "mean-median-mode-range-calculator"],
  },
  "electricity-calculator": {
    question: "Why does a small device sometimes cost more than a large appliance?",
    answer: "Running time can outweigh the difference in wattage. A 50 watt device used for 24 hours consumes 1.2 kilowatt-hours. A 1,000 watt appliance used for one hour consumes one. Use actual operating time and check whether a device cycles on and off before estimating a bill.",
    context: "A utility bill combines energy consumption with a pricing arrangement. A product label may give power, which only becomes energy after you include running time. For a new air conditioner or electric vehicle, isolate the extra kilowatt-hours before estimating how much of the bill might change.",
    experiments: [
      {key: "hours", values: ["1", "2", "4", "6", "8"]},
      {key: "watts", values: ["100", "250", "500", "1000", "1500"]},
    ],
    connections: ["solar-savings-calculator", "btu-calculator", "ev-vs-petrol-calculator", "ohms-law-calculator", "budget-calculator"],
  },
  "engine-horsepower-calculator": {
    question: "Can peak torque and peak horsepower occur at different speeds?",
    answer: "Power depends on the product of torque and rotational speed. Torque can start falling while the engine speed still rises fast enough for power to increase. Use two readings from the same operating point rather than combining the largest values in separate columns of a specification sheet.",
    context: "A specification sheet might list engine power, vehicle speed and fuel economy in the same table. Each comes from a different measurement. Calculate power from torque and rotational speed at one operating point. Use actual distance and fuel records for questions about the cost of a trip.",
    experiments: [
      {key: "torque", values: ["100", "150", "200", "250", "300"]},
      {key: "rpm", values: ["1500", "2500", "3500", "4500", "5500"]},
    ],
    connections: ["horsepower-calculator", "speed-calculator", "gas-mileage-calculator", "tire-size-calculator", "conversion-calculator"],
  },
  "ev-vs-petrol-calculator": {
    question: "How many miles would it take to recover a higher purchase price?",
    answer: "Find the initial price difference after relevant incentives and charging equipment. Then compare recurring costs for the same distance. Home and public charging prices can differ substantially, so estimate the share bought at each. A household with a short commute has fewer miles over which to recover the initial difference.",
    context: "Choose a driving year that includes ordinary commuting and occasional long trips. Apply the same miles to each vehicle. Use a mix of home and public charging prices if both are part of the plan, then compare borrowing costs and expected resale values over the same ownership period.",
    experiments: [
      {key: "distance", values: ["5000", "10000", "15000", "20000", "25000"]},
      {key: "years", values: ["2", "3", "5", "7", "10"]},
    ],
    connections: ["fuel-cost-calculator", "electricity-calculator", "gas-mileage-calculator", "auto-loan-calculator", "depreciation-calculator"],
  },
  "expense-splitter": {
    question: "Why can the person who paid for dinner still owe money?",
    answer: "Paying one bill creates a credit, while participating in the other shared expenses creates obligations. Compare the total paid by each person with their share of all included expenses. Settle only the difference. A person who skipped an activity may need a different share on that line.",
    context: "A fair split has two sides. Each traveler owes a share of the group’s purchases and may already have paid some of those purchases. Assign the expenses first, including tax and tips where appropriate. Only then subtract what each traveler paid to find the transfers still needed.",
    experiments: [
      {key: "expenses.0.amount", values: ["90", "120", "150", "180", "210"]},
      {key: "expenses.1.amount", values: ["30", "45", "60", "75", "90"]},
    ],
    connections: ["tip-calculator", "budget-calculator", "average-calculator", "percent-calculator", "sales-tax-calculator"],
  },
  "fence-calculator": {
    question: "Why can a one-foot extension require a whole new panel?",
    answer: "A run that ends exactly at a post uses every available span. Moving that endpoint even a little may add another span and another post. Check each corner separately and record gate openings in their own rows. Combining all the footage first can hide a short section at either end.",
    context: "Mark the corners, gates and ends of each run on a sketch. A post shared by two runs appears twice on a pair of separate sketches. Count the physical posts once, then estimate the panels, lumber and material for the individual post locations.",
    experiments: [
      {key: "runs.0.length", values: ["24", "25", "31", "32", "33"]},
      {key: "panelWidth", values: ["4", "5", "6", "7", "8"]},
    ],
    connections: ["board-foot-calculator", "concrete-calculator", "square-footage-calculator", "conversion-calculator", "gravel-calculator"],
  },
  "final-exam-grade-calculator": {
    question: "Can a perfect final still fall short of the course goal?",
    answer: "Multiply the current average by the portion of the course already completed. Add the contribution of a perfect exam using its actual weight. That sum is the highest final grade available under those assumptions. A required score above 100 points flags a constraint worth checking against the syllabus.",
    context: "A final exam can change the course grade only through its assigned weight. Once you know the projected course grade, check how your school translates it into grade points. A percentage point on one exam and a point on a cumulative GPA scale are very different changes.",
    experiments: [
      {key: "target", values: ["75", "80", "85", "90", "95"]},
      {key: "weight", values: ["10", "20", "30", "40", "50"]},
    ],
    connections: ["grade-calculator", "gpa-calculator", "gpa-goal-calculator", "average-calculator", "percent-calculator"],
  },
  "fuel-cost-calculator": {
    question: "Does taking the shorter road always save fuel?",
    answer: "Distance matters alongside actual fuel consumption on each route. A shorter trip in slow traffic can require more fuel than a longer steady drive. Compare liters used before applying the price. Add parking and tolls separately if the decision is about total trip cost.",
    context: "A route planner supplies miles while the fuel receipt supplies a price per gallon. Use the economy you expect for that particular route and include the return distance if the group is budgeting for both directions. Decide separately how to share tolls, parking and other fixed expenses.",
    experiments: [
      {key: "distance", values: ["100", "250", "500", "750", "1000"]},
      {key: "economy", values: ["5", "6", "7", "8", "9"]},
    ],
    connections: ["gas-mileage-calculator", "mileage-calculator", "ev-vs-petrol-calculator", "speed-calculator", "expense-splitter"],
  },
  "gas-mileage-calculator": {
    question: "Why should you add gallons before averaging fuel economy?",
    answer: "Trips rarely use the same amount of fuel. Add the miles from both trips and divide by the total gallons purchased. An unweighted average of the two mileage readings gives each trip equal influence even when one accounts for almost the entire tank.",
    context: "From one full tank to the next, the gallons added belong to the distance traveled since the previous fill. Over several tanks, add miles and gallons separately before dividing. A simple average of the individual mileage figures gives a short fill the same influence as a long trip.",
    experiments: [
      {key: "distance", values: ["200", "250", "300", "350", "400"]},
      {key: "fuel", values: ["8", "10", "12", "14", "16"]},
    ],
    connections: ["fuel-cost-calculator", "ev-vs-petrol-calculator", "mileage-calculator", "speed-calculator", "tire-size-calculator"],
  },
  "gdp-calculator": {
    question: "Why are imports subtracted in an expenditure calculation?",
    answer: "Spending totals can include goods produced abroad. Subtracting imports removes that foreign production from a measure of domestic output. An imported item included in consumption can therefore appear on both sides of the arithmetic. Keep the period and currency scale consistent across the accounts.",
    context: "A country comparison needs a year, a currency and a price basis beside every figure. If two reports use different scales, convert millions and billions before calculating percentage changes. Keep an annual growth rate separate from the average level of output across several years.",
    experiments: [
      {key: "exports", values: ["1000", "2000", "3000", "4000", "5000"]},
      {key: "imports", values: ["1500", "2500", "3500", "4500", "5500"]},
    ],
    connections: ["inflation-calculator", "percent-calculator", "average-return-calculator", "average-calculator", "currency-calculator"],
  },
  "golf-handicap-calculator": {
    question: "Why can a new round leave the index unchanged?",
    answer: "The calculation selects qualifying differentials from the available record. A round outside that selection can leave the central calculation untouched. A change in the number of recorded rounds can also change the selection rule. Check the score record and the governing body’s official adjustments separately.",
    context: "A low round, a typical round and a handicap measure answer different questions about a set of scores. Put the rounds in date order before selecting the eligible record. Keep the original course information and the calculated differentials together if you also want to study consistency.",
    experiments: [
      {key: "differentials", values: ["8,10,12", "8,10,12,14", "8,10,12,14,16", "8,10,12,14,16,18", "8,10,12,14,16,18,20"]},
      {key: "differentials", values: ["4,8,12", "6,8,12", "7,8,12", "8,8,12", "9,8,12"]},
    ],
    connections: ["average-calculator", "mean-median-mode-range-calculator", "standard-deviation-calculator", "rounding-calculator", "statistics-calculator"],
  },
  "gpa-calculator": {
    question: "Why does a four-credit class move GPA more than a one-credit class?",
    answer: "Each grade contributes grade points multiplied by the credits that count. A larger course therefore adds more to both the quality point total and the graded credit total. Check whether a repeated or pass-only course belongs in either total under your institution’s rules.",
    context: "A transcript records credits as well as grades. To check a cumulative GPA, reconstruct the quality points for each graded course and add the eligible credits separately. A rounded term average may be convenient for a report card but can lose information when combined with earlier work.",
    experiments: [
      {key: "courses.0.credits", values: ["1", "2", "3", "4", "5"]},
      {key: "previousCredits", values: ["0", "12", "24", "36", "48"]},
    ],
    connections: ["gpa-goal-calculator", "grade-calculator", "final-exam-grade-calculator", "average-calculator", "rounding-calculator"],
  },
  "gpa-goal-calculator": {
    question: "How much can one strong semester change a cumulative GPA?",
    answer: "Multiply the current GPA by completed graded credits to recover the existing quality points. Future credits give new grades their weight against that total. A large completed record can make a substantial increase mathematically impossible in a single term even with top marks.",
    context: "Suppose you have 60 credits at 3.2 and want a 3.3 average after 15 more credits. The target requires 247.5 quality points. You already have 192, so the remaining courses must contribute 55.5 points, or 3.7 per credit. Compare that requirement with your school’s grading scale.",
    experiments: [
      {key: "target", values: ["3.2", "3.3", "3.4", "3.5", "3.6"]},
      {key: "future", values: ["12", "18", "24", "30", "36"]},
    ],
    connections: ["gpa-calculator", "grade-calculator", "final-exam-grade-calculator", "average-calculator", "percent-calculator"],
  },
  "grade-calculator": {
    question: "Why does an ungraded final differ from a zero?",
    answer: "A blank category can be left out of the current denominator. A recorded zero contributes its full weight and no earned points. If the gradebook and your estimate differ sharply, check whether missing work is excused, pending or already counted as a zero.",
    context: "Check the gradebook category totals before entering a projected final exam. A teacher may already include the exam as a zero in the displayed average. If so, using that average as completed coursework and adding the exam again gives the same assessment two places in the calculation.",
    experiments: [
      {key: "categories.0.score", values: ["60", "70", "80", "90", "100"]},
      {key: "categories.1.score", values: ["60", "70", "80", "90", "100"]},
    ],
    connections: ["final-exam-grade-calculator", "gpa-calculator", "gpa-goal-calculator", "average-calculator", "percent-calculator"],
  },
  "gravel-calculator": {
    question: "How can a yard of gravel have different delivery weights?",
    answer: "A cubic yard describes space. The mass depends on the supplier’s product and its condition. A change in depth changes both volume and weight, while a change in density affects weight alone for a fixed bed. Ask which quantity the delivery quote actually prices.",
    context: "A driveway plan lists surface dimensions. A delivery order may list cubic yards or tons. Put the compacted depth on the drawing and ask the supplier how its quoted product is measured. Estimate each layer separately if the base and top materials have different densities.",
    experiments: [
      {key: "depth", values: ["2", "3", "4", "5", "6"]},
      {key: "density", values: ["2200", "2400", "2600", "2800", "3000"]},
    ],
    connections: ["mulch-calculator", "concrete-calculator", "density-calculator", "mass-calculator", "square-footage-calculator"],
  },
  "heat-index-calculator": {
    question: "Why can the same temperature feel very different on two afternoons?",
    answer: "Humidity affects how readily sweat evaporates. The heat index combines temperature and moisture under specific conditions. Direct sunshine, activity and local exposure can make the experience different from the estimate. Use public weather alerts and local safety guidance for decisions about outdoor activity.",
    context: "A forecast can show the same afternoon high on two days with very different humidity. Pair each temperature with its own hourly humidity reading. The local dew point helps describe moisture in the air, while a cooling estimate for a building also depends on features of the building.",
    experiments: [
      {key: "temperature", values: ["82", "84", "86", "88", "90"]},
      {key: "humidity", values: ["40", "50", "60", "70", "80"]},
    ],
    connections: ["dew-point-calculator", "wind-chill-calculator", "btu-calculator", "conversion-calculator", "percent-error-calculator"],
  },
  "height-calculator": {
    question: "Why might siblings have different adult heights despite the same estimate?",
    answer: "The equation uses a limited set of family measurements. It cannot represent every inherited difference or the course of a child’s growth. Record measured heights in one unit. A pediatric professional can interpret repeated measurements on a growth chart when there are concerns.",
    context: "One record may use inches, another centimeters and a third feet with a decimal fraction. Put them in a single unit before calculating a difference or an average. Check the original measurement dates as well. A change in a record can reflect a new measurement or just a new rounding rule.",
    experiments: [
      {key: "mother", values: ["155", "160", "165", "170", "175"]},
      {key: "father", values: ["165", "170", "175", "180", "185"]},
    ],
    connections: ["conversion-calculator", "average-calculator", "rounding-calculator", "percent-error-calculator", "standard-deviation-calculator"],
  },
  "horsepower-calculator": {
    question: "What does a horsepower figure tell you about work over time?",
    answer: "Power measures the rate at which work is done. A machine delivering the same useful work in half the time has twice the average power. With rotating equipment, the torque and speed need to refer to the same shaft and operating condition before calculating power.",
    context: "A power rating describes how quickly energy is transferred. A bill usually covers energy used during a period. Put the operating time beside any kilowatt figure before turning a mechanical power comparison into a cost estimate, and account separately for the efficiency of the equipment.",
    experiments: [
      {key: "rpm", values: ["1000", "2000", "3000", "4000", "5000"]},
      {key: "torque", values: ["50", "100", "150", "200", "250"]},
    ],
    connections: ["engine-horsepower-calculator", "ohms-law-calculator", "electricity-calculator", "speed-calculator", "conversion-calculator"],
  },
  "hours-calculator": {
    question: "Why is 7 hours 45 minutes written as 7.75 hours?",
    answer: "Minutes are sixtieths of an hour. Dividing 45 by 60 gives 0.75. A payroll entry of 7.45 would instead mean seven hours and 27 minutes. Subtract unpaid breaks before converting the final duration to decimal hours.",
    context: "A timesheet may show 7:30 in a duration column and 7.50 in a payroll export. Both can describe seven and a half hours. Verify the format before totaling several shifts. A misplaced decimal can accumulate across a week even when every start and finish time is correct.",
    experiments: [
      {key: "break", values: ["0", "15", "30", "45", "60"]},
      {key: "end", values: ["15:00", "16:00", "17:00", "18:00", "19:00"]},
    ],
    connections: ["time-duration-calculator", "time-card-calculator", "time-calculator", "salary-calculator", "day-counter"],
  },
  "ip-subnet-calculator": {
    question: "Why does one more prefix bit halve an IPv4 block?",
    answer: "An IPv4 address contains 32 bits. Every additional fixed bit leaves one fewer position free to vary, cutting the count of possible addresses in half. Use documentation addresses for a paper exercise and distinguish total addresses from the host convention used by a particular network.",
    context: "A prefix length is a count of bits. A dotted decimal address is one way of writing the same underlying positions. Practice on the documentation examples by converting just the last group to binary and marking the division between the fixed and changing positions.",
    experiments: [
      {key: "prefix", values: ["24", "25", "26", "27", "28"]},
      {key: "address", values: ["192.0.2.1", "192.0.2.63", "192.0.2.64", "192.0.2.127", "192.0.2.128"]},
    ],
    connections: ["binary-calculator", "exponent-calculator", "hex-calculator", "big-number-calculator", "bandwidth-calculator"],
  },
  "love-calculator": {
    question: "Does a repeatable name score mean anything about a relationship?",
    answer: "No. The result is a game built from text. A repeatable rule can give a consistent number to the same spelling without measuring anything about the people. Try fictional characters and compare what happens when one letter changes. Keep real decisions about relationships separate from the game.",
    context: "A name score is fixed by a playful rule. A die roll and a random draw follow different rules. Try repeating the same pair of names, then compare that repeatability with a sequence of independent draws. The distinction is a good starting point for a probability puzzle.",
    experiments: [
      {key: "a", values: ["Alex", "Casey", "Robin", "Jamie", "Taylor"]},
      {key: "b", values: ["Sam", "Riley", "Morgan", "Jordan", "Kim"]},
    ],
    connections: ["random-number-generator", "dice-roller", "probability-calculator", "permutation-and-combination-calculator", "percent-calculator"],
  },
  "mass-calculator": {
    question: "What do you need besides container size to find mass?",
    answer: "The material filling the space matters. A liter of two different materials can have different masses because their densities differ. Use the filled volume and the density of the contents in compatible units. Add the empty container separately if a scale will include it.",
    context: "A supplier gives a density in kilograms per cubic meter and a drawing gives lengths in centimeters. Convert the dimensions before multiplying them together. Once the volume is in cubic meters, multiplying by the stated density gives kilograms that can be compared with a shipping or scale record.",
    experiments: [
      {key: "density", values: ["100", "250", "500", "750", "1000"]},
      {key: "volume", values: ["0.5", "1", "1.5", "2", "2.5"]},
    ],
    connections: ["density-calculator", "weight-calculator", "volume-calculator", "gravel-calculator", "conversion-calculator"],
  },
  "mileage-calculator": {
    question: "Which mileage belongs in a trip estimate?",
    answer: "Use the route you plan to drive rather than a straight line between map pins. A one-way route does not automatically include the return, and the return may follow a different road. The planning examples use assumed distances and speeds so they can be checked without contacting a map service.",
    context: "A journey with a long detour can make an estimate based on straight-line distance look optimistic. Take the miles from the route you intend to drive. Use separate assumptions for speed, stops and fuel use, especially when the outward and return journeys follow different roads.",
    experiments: [
      {key: "distance", values: ["30", "60", "90", "120", "150"]},
      {key: "speed", values: ["30", "40", "50", "60", "70"]},
    ],
    connections: ["fuel-cost-calculator", "gas-mileage-calculator", "speed-calculator", "time-duration-calculator", "ev-vs-petrol-calculator"],
  },
  "molarity-calculator": {
    question: "Which volume belongs in a molarity problem?",
    answer: "Molarity describes the amount of substance per liter of final solution. First divide the stated mass by the molar mass to obtain moles. Then divide by the stated total volume expressed in liters. A volume reported in milliliters needs a conversion before the division.",
    context: "A chemistry exercise may give a formula, a mass and a volume on three different lines. Work through the formula to obtain grams per mole. The stated mass then determines the amount in moles, and the final volume supplies the denominator. Carry the units through each step.",
    experiments: [
      {key: "mass", values: ["2.922", "5.844", "8.766", "11.688", "14.61"]},
      {key: "volume", values: ["0.25", "0.5", "1", "1.5", "2"]},
    ],
    connections: ["molecular-weight-calculator", "mass-calculator", "density-calculator", "scientific-notation-calculator", "conversion-calculator"],
  },
  "molecular-weight-calculator": {
    question: "How do parentheses change the atom count?",
    answer: "A subscript following a group multiplies every atom inside that group. In Ca(OH)2 there is one calcium atom and two each of oxygen and hydrogen. Count the symbols first and multiply by the corresponding atomic weights afterward. This keeps an overlooked subscript easy to find.",
    experiments: [
      {key: "formula", values: ["H2O", "CO2", "NaCl", "CaCO3", "C6H12O6"]},
      {key: "formula", values: ["O2", "N2", "H2", "CH4", "NH3"]},
    ],
    connections: ["molarity-calculator", "mass-calculator", "scientific-notation-calculator", "rounding-calculator", "average-calculator"],
  },
  "mulch-calculator": {
    question: "How many bags replace a bulk mulch order?",
    answer: "Calculate the placed volume in one unit, then divide by the volume printed on one bag. A cubic yard contains 27 cubic feet. Combining separate beds before rounding to whole bags can avoid ordering another bag for each small remainder.",
    context: "A garden plan often mixes existing beds that need a top-up with bare sections that need the full planned depth. Estimate each area separately and combine the volumes before converting to bags. If you are comparing prices by weight and volume, use a density for the actual product.",
    experiments: [
      {key: "depth", values: ["1", "2", "3", "4", "5"]},
      {key: "width", values: ["4", "6", "8", "10", "12"]},
    ],
    connections: ["gravel-calculator", "square-footage-calculator", "density-calculator", "volume-calculator", "conversion-calculator"],
  },
  "ohms-law-calculator": {
    question: "What changes when voltage rises but current stays the same?",
    answer: "For a specified voltage and current, their quotient gives resistance and their product gives power. Keeping current fixed while increasing voltage describes a different resistance each time. A comparison made with the same resistor would follow another path. These examples illustrate ideal circuit arithmetic.",
    context: "A data sheet can express current in milliamperes and resistance in kilohms. Put both in the units expected by the equation before comparing calculated power with a listed value. A difference by a factor of one thousand is a reason to check the unit prefixes first.",
    experiments: [
      {key: "a", values: ["3", "6", "9", "12", "15"]},
      {key: "b", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["resistor-calculator", "voltage-drop-calculator", "electricity-calculator", "horsepower-calculator", "percent-calculator"],
  },
  "paint-calculator": {
    question: "Will subtracting the windows actually save a gallon?",
    answer: "Deducting the openings always changes the coverage required. The shopping list changes only when that difference crosses a whole gallon boundary. Add the surfaces that use the same paint before rounding. Different finishes need separate totals even if the walls share a color.",
    context: "A room sketch can support several estimates, but each finish uses the measurements differently. Paint coverage depends on area and coats. Wallpaper also depends on full drops and pattern repeats. A tile order needs piece dimensions and a layout. Keep the raw wall measurements for all three.",
    experiments: [
      {key: "openings", values: ["0", "20", "40", "60", "80"]},
      {key: "coverage", values: ["250", "300", "350", "400", "450"]},
    ],
    connections: ["wallpaper-calculator", "square-footage-calculator", "area-calculator", "tile-calculator", "surface-area-calculator"],
  },
  "password-generator": {
    question: "What should happen to a password after it is generated?",
    answer: "Use a different password for every account and store it in a trusted password manager. Avoid putting real credentials into examples or shared files. The exercises use lengths and quantities only. A length comparison cannot confirm whether an account is protected against phishing or a reused credential.",
    context: "A generated string, an encoded piece of text and a random integer are different results. The exercises below use only fictional text and counts of possible outcomes. Keep real passwords out of examples, documents and links. Converting a string to another notation does not keep it private.",
    experiments: [
      {key: "length", values: ["12", "16", "20", "24", "28"]},
      {key: "count", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["random-number-generator", "base64-encode-decode", "url-encode-decode", "binary-calculator", "bandwidth-calculator"],
  },
  "pool-volume-calculator": {
    question: "How long will the hose actually need to run?",
    answer: "Measure the time needed to fill a container of known volume at the hose you plan to use. Convert that observation into gallons per minute. A slow flow can dominate the schedule even for a small pool. Subtract water already present before estimating the time for a partial refill.",
    context: "A pool with a rounded end and a changing depth may need several small calculations. Mark the plan view first and assign a depth to each section. Add the volumes in one unit. If you are estimating fill time, match the flow rate to that same unit of volume.",
    experiments: [
      {key: "deep", values: ["4", "5", "6", "7", "8"]},
      {key: "flow", values: ["5", "8", "10", "12", "15"]},
    ],
    connections: ["volume-calculator", "circle-calculator", "square-footage-calculator", "time-calculator", "conversion-calculator"],
  },
  "resistor-calculator": {
    question: "How can adding another resistor lower the equivalent resistance?",
    answer: "A series connection adds another resistance along the same path. A parallel branch gives current another path, so the combined resistance can fall below the smaller individual value. Check an ideal two-resistor calculation against those limits before interpreting a more complicated diagram.",
    context: "A resistance written as 4.7 kilohms and one written as 4,700 ohms represent the same value. Make that conversion before adding a list of resistances or taking reciprocals. Then use the equivalent resistance for a separate check of current and power in the ideal circuit.",
    experiments: [
      {key: "values", values: ["10,10", "10,20", "10,30", "10,40", "10,50"]},
      {key: "kind", values: ["series", "parallel"]},
    ],
    connections: ["ohms-law-calculator", "voltage-drop-calculator", "fraction-calculator", "electricity-calculator", "rounding-calculator"],
  },
  "roman-numeral-converter": {
    question: "Why does the smaller symbol sometimes come first?",
    answer: "Roman numerals use selected subtractive pairs. IV represents four because one is placed before five. VI represents six because the one follows five. Break a longer numeral into thousands, hundreds, tens and units, then check each group separately against its conventional written form.",
    context: "Imagine cataloging a book with Roman chapter labels and decimal page numbers. Preserve the printed label and keep a second column for the integer used in sorting and arithmetic. Binary and hexadecimal illustrate another way to represent the same number, with place values that work differently from Roman symbols.",
    experiments: [
      {key: "value", values: ["4", "9", "40", "90", "400"]},
      {key: "value", values: ["14", "19", "44", "94", "944"]},
    ],
    connections: ["basic-calculator", "binary-calculator", "hex-calculator", "long-division-calculator", "factor-calculator"],
  },
  "roofing-calculator": {
    question: "Why is the roof surface larger than the building footprint?",
    answer: "The footprint measures a horizontal projection. A pitched roof follows a longer sloping line over the same run. Compute the sloped surface before adding a material allowance. Overhangs, different pitches and separate roof sections need their own measurements to avoid counting areas twice.",
    context: "A roof measured from a flat plan can have more surface area than the footprint suggests. Sketch each plane with its horizontal run and rise. The sloping distance belongs in the surface calculation. Keep any waste allowance separate so you can see the actual area before ordering.",
    experiments: [
      {key: "pitch", values: ["2", "4", "6", "8", "10"]},
      {key: "waste", values: ["0", "5", "10", "15", "20"]},
    ],
    connections: ["square-footage-calculator", "pythagorean-theorem-calculator", "slope-calculator", "surface-area-calculator", "tile-calculator"],
  },
  "shoe-size-conversion": {
    question: "What if one foot sits between two size marks?",
    answer: "Measure both feet using the same method and keep the original length in millimeters or centimeters. A conversion chart maps that measurement to a discrete size. Width, toe shape and brand patterns can change fit even when two shoes carry the same regional size label.",
    context: "Foot length is a continuous measurement, while a manufacturer usually sells a limited set of sizes. Check the sizing system and the brand’s measurement instructions before rounding. If the two feet measure differently, keeping both figures is more useful than replacing them with an average.",
    experiments: [
      {key: "length", values: ["24", "25", "26", "27", "28"]},
      {key: "system", values: ["men", "women"]},
    ],
    connections: ["conversion-calculator", "bra-size-calculator", "rounding-calculator", "percent-error-calculator", "average-calculator"],
  },
  "sleep-calculator": {
    question: "Why does an eight-hour window in bed allow less than eight hours asleep?",
    answer: "A planned bedtime marks the start of the opportunity to sleep. Time spent falling asleep or awake during the night reduces actual sleep. The cycle illustration assumes regular intervals and cannot measure your sleep stages. Use observed sleep patterns when discussing persistent problems with a clinician.",
    context: "A sleep log may include the time you got into bed, an estimated time of falling asleep and the time you got up. Choose the endpoints that match the question. Travel, clock changes and periods spent awake can all change the interval represented by a single overnight entry.",
    experiments: [
      {key: "latency", values: ["0", "10", "20", "30", "40"]},
      {key: "time", values: ["05:30", "06:00", "06:30", "07:00", "07:30"]},
    ],
    connections: ["time-duration-calculator", "time-calculator", "hours-calculator", "time-zone-calculator", "day-of-the-week-calculator"],
  },
  "solar-savings-calculator": {
    question: "Why can two roofs producing the same electricity save different amounts?",
    answer: "Electricity used at home can avoid a retail purchase. Exported energy may earn a different credit. The value of a kilowatt-hour therefore depends on when the household uses it and how the utility settles exports. Read the tariff before treating annual production as a bill reduction.",
    context: "A rooftop system can generate electricity during hours when the household uses very little. Separate the energy consumed on site from energy sent to the grid. Apply the relevant prices to each and compare the resulting bill savings with installation costs and later expenses.",
    experiments: [
      {key: "selfUse", values: ["20", "40", "60", "80", "100"]},
      {key: "installation", values: ["10000", "12500", "15000", "17500", "20000"]},
    ],
    connections: ["electricity-calculator", "payback-period-calculator", "roi-calculator", "irr-calculator", "inflation-calculator"],
  },
  "speed-calculator": {
    question: "Why is a round trip at 30 and 60 mph slower than a 45 mph average?",
    answer: "Equal distances take more time at the lower speed. A 60 mile leg takes two hours at 30 mph and one hour at 60 mph. The round trip covers 120 miles in three hours. Dividing those totals gives 40 mph for the entire trip.",
    context: "For a journey with a long stop, decide whether the question concerns time spent moving or time from departure to arrival. Keep the same distance in both calculations. An average speed based on the whole trip will usually be lower than the speed recorded while moving.",
    experiments: [
      {key: "distance", values: ["30", "60", "90", "120", "150"]},
      {key: "time", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["pace-calculator", "mileage-calculator", "time-duration-calculator", "fuel-cost-calculator", "conversion-calculator"],
  },
  "square-footage-calculator": {
    question: "How do you include a closet without measuring it twice?",
    answer: "Draw the floor as rectangles with edges that meet. If the large rectangle already extends through the closet, add only the part that projects beyond it. Label each length in feet before multiplying. A measurement of 10 feet 6 inches is 10.5 feet.",
    context: "A room can have one floor area and several different material orders. Flooring follows the footprint, wall finishes depend on height and openings, and a sloped roof has its own surface dimensions. Draw the boundary of each job before reusing the same square footage.",
    experiments: [
      {key: "length", values: ["8", "10", "12", "14", "16"]},
      {key: "width", values: ["6", "8", "10", "12", "14"]},
    ],
    connections: ["area-calculator", "paint-calculator", "tile-calculator", "wallpaper-calculator", "roofing-calculator"],
  },
  "stair-calculator": {
    question: "Why does the riser count have to be a whole number?",
    answer: "The full vertical distance must be divided into complete rises. Round the required count up, then divide the rise by that count to find the equal height. A geometry check alone cannot determine code compliance. Have the layout and local requirements verified before building.",
    context: "A stair sketch has several lengths that can look alike on a drawing. Mark the total vertical rise, the available horizontal distance and the sloping line between them. A geometric check can identify an inconsistent drawing. Construction decisions also require the applicable code and qualified review.",
    experiments: [
      {key: "rise", values: ["96", "100", "104", "108", "112"]},
      {key: "maxRiser", values: ["6", "6.5", "7", "7.5", "8"]},
    ],
    connections: ["slope-calculator", "right-triangle-calculator", "pythagorean-theorem-calculator", "conversion-calculator", "board-foot-calculator"],
  },
  "tile-calculator": {
    question: "Can two layouts covering the same area require different orders?",
    answer: "The location of cuts can matter as much as their total area. A narrow strip on one wall may leave an offcut that fits the opposite side, depending on orientation and pattern. Check the planned layout before converting a square footage estimate into whole boxes.",
    context: "A plan with enough total area can still need more tile if narrow pieces cannot be reused. Mark the starting edge, pattern and direction of the cuts. Compare the area estimate with the number of whole pieces needed along a row before rounding the order to full boxes.",
    experiments: [
      {key: "length", values: ["8", "9", "10", "11", "12"]},
      {key: "waste", values: ["0", "5", "10", "15", "20"]},
    ],
    connections: ["square-footage-calculator", "area-calculator", "wallpaper-calculator", "paint-calculator", "roofing-calculator"],
  },
  "time-calculator": {
    question: "How do you add durations that cross an hour boundary?",
    answer: "Combine seconds first, carrying every full group of sixty into minutes. Repeat for minutes and hours. A total duration can exceed 24 hours without starting over at midnight. A clock reading on a particular date answers a different question from a total amount of time.",
    context: "A clock reading identifies a moment, while a duration tells you how much time passed. To add several durations, convert each to minutes first. To find an end time, keep the start date beside the clock reading so a result after midnight appears on the right day.",
    experiments: [
      {key: "a", values: ["0:30:00", "1:15:00", "2:00:00", "2:45:00", "3:30:00"]},
      {key: "b", values: ["0:15:00", "0:30:00", "0:45:00", "1:00:00", "1:15:00"]},
    ],
    connections: ["time-duration-calculator", "hours-calculator", "time-card-calculator", "sleep-calculator", "pace-calculator"],
  },
  "time-card-calculator": {
    question: "Why can a time card and a payroll check disagree?",
    answer: "Start with the hours on each shift and remove only breaks that count as unpaid under the applicable policy. Group the shifts into the correct workweek before applying any premium. The example uses a configurable threshold. Actual pay rules depend on the job and jurisdiction.",
    context: "A weekly time card should reconcile with the daily entries before any pay calculation. Convert the shifts to minutes, deduct only the breaks meant to be excluded and add the remaining intervals. Check the applicable payroll rounding rule before comparing decimal hours with the pay stub.",
    experiments: [
      {key: "rate", values: ["15", "20", "25", "30", "35"]},
      {key: "threshold", values: ["8", "12", "16", "20", "40"]},
    ],
    connections: ["salary-calculator", "hours-calculator", "time-duration-calculator", "time-calculator", "take-home-pay-calculator"],
  },
  "time-duration-calculator": {
    question: "Which end time belongs to the next day?",
    answer: "An overnight shift can finish at a smaller clock reading than the one at which it started. Split the interval at midnight to check the arithmetic. A dated shift that crosses a clock change may also need a time zone to recover actual elapsed hours.",
    context: "A message sent just before midnight and answered a few minutes later can have two different dates. Start by identifying the date and time zone of each event. Once both are on a common timeline, the elapsed minutes are easier to verify than a subtraction of local clock readings.",
    experiments: [
      {key: "start", values: ["07:00", "07:30", "08:00", "08:30", "09:00"]},
      {key: "break", values: ["0", "15", "30", "45", "60"]},
    ],
    connections: ["hours-calculator", "time-calculator", "time-card-calculator", "time-zone-calculator", "sleep-calculator"],
  },
  "time-zone-calculator": {
    question: "Why does a recurring meeting move by an hour for only some people?",
    answer: "Two places can change their clocks on different weekends. Check the meeting on the actual dates and record which location owns the recurring time. An offset copied from today’s calendar can become inaccurate for part of the year, even between the same two cities.",
    context: "A recurring call can keep the same local start time for its organizer while moving by an hour for someone in another country. Check the actual meeting date in both cities. If a participant crosses midnight, include the weekday in the invitation as well as the time.",
    experiments: [
      {key: "date", values: ["2026-03-01", "2026-03-15", "2026-04-01", "2026-10-28", "2026-11-15"]},
      {key: "time", values: ["08:00", "10:00", "12:00", "14:00", "16:00"]},
    ],
    connections: ["day-of-the-week-calculator", "date-calculator", "time-duration-calculator", "time-calculator", "hours-calculator"],
  },
  "tip-calculator": {
    question: "Which amount should be split at the table?",
    answer: "Agree on the amount to use for the tip and check whether a service charge is already included. Add the agreed gratuity once, then divide the final total among the diners sharing equally. With an uneven order, separating the shared items from individual charges can make the split clearer.",
    context: "When friends agree to leave 20%, the next question is which amount receives that percentage. Separate the merchandise or food total from discounts, tax and any existing service charge. Then decide whether to divide the final check equally or assign amounts based on individual orders.",
    experiments: [
      {key: "tip", values: ["10", "15", "18", "20", "25"]},
      {key: "people", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["expense-splitter", "sales-tax-calculator", "percent-calculator", "discount-calculator", "average-calculator"],
  },
  "tire-size-calculator": {
    question: "Why can a larger rim leave the overall diameter almost unchanged?",
    answer: "A shorter sidewall can offset an increase in rim diameter. The sidewall height comes from a percentage of the section width, so read both numbers together. Nominal diameter alone cannot establish fitment. Check the vehicle specifications and tire requirements with a qualified installer.",
    context: "A wheel and tire comparison starts with an outside diameter, even though the code mixes inches, millimeters and a percentage. Convert those dimensions first. Compare circumference and the direction of any change in distance per revolution before interpreting a percentage difference on the display.",
    experiments: [
      {key: "b", values: ["195/60R16", "205/55R16", "215/50R17", "225/45R17", "235/40R18"]},
      {key: "a", values: ["185/65R15", "195/65R15", "205/55R16", "215/55R16", "225/50R16"]},
    ],
    connections: ["circle-calculator", "conversion-calculator", "speed-calculator", "percent-error-calculator", "gas-mileage-calculator"],
  },
  "url-encode-decode": {
    question: "Why can a plus sign turn into a space?",
    answer: "Different parts of a web address follow different encoding conventions. In form-style query data a plus can stand for a space, while a literal plus needs its own escape. Identify the component you are converting and keep the original value so you can check a round trip.",
    context: "A link that displays the wrong search term may have passed through an encoder more than once. Save a short public test phrase with a space, a plus sign and an ampersand. Compare the characters after each round trip. The byte examples below help explain why the text can grow even when the visible words stay the same.",
    experiments: [
      {key: "text", values: ["A+B", "a/b", "a&b", "a=b", "50%"]},
      {key: "text", values: ["café", "tea?", "mail@home", "red#blue", "snow ☃"]},
    ],
    connections: ["base64-encode-decode", "bandwidth-calculator", "hex-calculator", "binary-calculator", "password-generator"],
  },
  "voltage-drop-calculator": {
    question: "Why does the return path matter in a voltage drop example?",
    answer: "The current travels around a circuit. A formula that doubles one-way length has already included the return path. Doubling that input again would overstate the modeled resistance. The example illustrates a calculation and cannot verify conductor safety, installation conditions or code compliance.",
    context: "A drawing might label only the distance to a device while the model uses a complete conducting path. Check the length convention, unit of cross-sectional area and current before comparing results. An idealized voltage calculation cannot determine code compliance or the safe selection of a conductor.",
    experiments: [
      {key: "length", values: ["5", "10", "15", "20", "25"]},
      {key: "current", values: ["2", "4", "6", "8", "10"]},
    ],
    connections: ["ohms-law-calculator", "resistor-calculator", "electricity-calculator", "conversion-calculator", "percent-calculator"],
  },
  "wallpaper-calculator": {
    question: "Will an extra roll be needed for a straight match?",
    answer: "A repeated motif determines where the next matching strip can start. Measure the distance between those starting points and allow enough length for the final strip. A roll can have plenty of paper left in square feet but too little uninterrupted length for another complete drop.",
    context: "A room with a large window still needs strips above and below the opening. Count full drops where possible and mark the smaller pieces that could come from offcuts. Compare the result with the wall area, then account for the pattern repeat and the number of usable drops per roll.",
    experiments: [
      {key: "repeat", values: ["0", "12", "18", "24", "36"]},
      {key: "width", values: ["8", "10", "12", "14", "16"]},
    ],
    connections: ["paint-calculator", "square-footage-calculator", "tile-calculator", "area-calculator", "conversion-calculator"],
  },
  "weight-calculator": {
    question: "Why is a pound-to-kilogram conversion different from a scale reading?",
    answer: "The conversion changes the unit used to describe a quantity. A second weighing can also change the quantity measured because of packaging, calibration or resolution. Convert the original reading before comparing scales and round only to a precision the instruments can support.",
    context: "A shipping label, a kitchen scale and a physics exercise can use the word weight in different ways. Check whether you need a mass conversion, a force calculation or the contents remaining after a container is removed. Write down the unit beside every intermediate amount before comparing the results.",
    experiments: [
      {key: "value", values: ["1", "2.5", "5", "10", "25"]},
      {key: "to", values: ["g", "kg", "lb", "oz", "mg"]},
    ],
    connections: ["conversion-calculator", "mass-calculator", "density-calculator", "percent-calculator", "rounding-calculator"],
  },
  "wind-chill-calculator": {
    question: "Why can the wind chill be lower than the measured temperature?",
    answer: "Wind changes the rate at which exposed skin loses heat. The wind chill index expresses that effect as an equivalent temperature under stated assumptions. Use actual air temperature for questions about objects and local weather guidance for decisions about exposure.",
    context: "A wind speed copied from an international forecast may be in kilometers per hour. Convert it before entering a field marked mph. Check the temperature scale separately and use the observed air temperature. Putting the forecast wind chill back into the formula would account for the wind twice.",
    experiments: [
      {key: "temperature", values: ["0", "10", "20", "30", "40"]},
      {key: "wind", values: ["5", "10", "15", "20", "25"]},
    ],
    connections: ["heat-index-calculator", "dew-point-calculator", "speed-calculator", "conversion-calculator", "percent-error-calculator"],
  },
};
