import type {Study} from './types';

export const mathStudies: Record<string, Study> = {
  "area-calculator": {
    question: "How do you price a floor with a missing corner?",
    answer: "Measure the outside rectangle, then measure the cutout using the same units. Subtract the area of the missing rectangle before applying a coverage or material price. You can check the result by dividing the remaining floor into two rectangles and adding their areas.",
    experiments: [
      {key: "a", values: ["2", "3", "4", "5", "6"]},
      {key: "b", values: ["3", "4", "5", "6", "7"]},
    ],
    connections: ["square-footage-calculator", "circle-calculator", "triangle-calculator", "volume-calculator", "surface-area-calculator"],
  },
  "average-calculator": {
    question: "When is an average of averages misleading?",
    answer: "A class of ten students and a class of thirty students each contribute one class average. Treating those two averages equally gives each child in the smaller class three times the influence. Multiply each average by its group size before dividing the combined total by the total number of students.",
    context: "Imagine a class report where most scores sit near 80 and one student missed a test. Whether that record is blank, zero or excused changes the data before you calculate an average. Checking the count, the middle score and the spread will often explain a surprising result.",
    experiments: [
      {key: "data", values: ["2,4,6", "2,4,8", "2,4,10", "2,4,12", "2,4,14"]},
      {key: "data", values: ["4,6", "4,6,8", "4,6,8,10", "4,6,8,10,12", "4,6,8,10,12,14"]},
    ],
    connections: ["mean-median-mode-range-calculator", "standard-deviation-calculator", "statistics-calculator", "grade-calculator", "average-return-calculator"],
  },
  "basic-calculator": {
    question: "Why does inserting parentheses change the answer?",
    answer: "Read the expression from the inside out. Parentheses make a group act as a single input to the next operation. For an invoice with a discount on the whole order, add the eligible prices inside one group before multiplying by the fraction that remains.",
    context: "A useful way to test a new expression is to give it a story. If three people share a charge, which amounts belong inside the parentheses? If the answer will be paid in coins, when do you round? The next problems let you check those choices one by one.",
    experiments: [
      {key: "expression", values: ["2+3*4", "(2+3)*4", "2*(3+4)", "(2+3)^2", "2+3^2"]},
      {key: "expression", values: ["24/3/2", "24/(3/2)", "24*3/2", "24/(3*2)", "(24/3)*2"]},
    ],
    connections: ["scientific-calculator", "fraction-calculator", "percent-calculator", "rounding-calculator", "long-division-calculator"],
  },
  "big-number-calculator": {
    question: "Why can adding one disappear on an ordinary display?",
    answer: "Some numeric formats retain only a limited number of significant digits. When a value is large enough, adjacent representable values can be several units apart. Use a calculation with exact integers when the last digit matters and check by subtracting the original value.",
    context: "A large result can look different after a trip through a spreadsheet even if no one edited it. Check a power, its decimal expansion and a small remainder at the far right. Matching the first few digits alone tells you very little about whether the final digits survived.",
    experiments: [
      {key: "expression", values: ["10^15+1", "10^16+1", "10^17+1", "10^18+1", "10^19+1"]},
      {key: "expression", values: ["2^32", "2^40", "2^48", "2^56", "2^64"]},
    ],
    connections: ["exponent-calculator", "scientific-notation-calculator", "rounding-calculator", "binary-calculator", "long-division-calculator"],
  },
  "binary-calculator": {
    question: "What does a carry mean in base two?",
    answer: "Each place holds zero or one. When two ones meet in a column, the sum is two, written as 10 in binary. Write zero and carry one into the next column. Convert the finished answer back to decimal for an independent check on the place values.",
    context: "The same string of bits can represent a whole number or one field inside a larger value. Start by noting how many bits belong to the field. Group them into fours for a hexadecimal check, then use powers of two to check how many different patterns will fit.",
    experiments: [
      {key: "a", values: ["1", "10", "11", "100", "101"]},
      {key: "b", values: ["1", "10", "11", "100", "101"]},
    ],
    connections: ["hex-calculator", "exponent-calculator", "big-number-calculator", "long-division-calculator", "ip-subnet-calculator"],
  },
  "circle-calculator": {
    question: "Which measurement buys the edging and which buys the cover?",
    answer: "A circular bed needs edging along its circumference and material across its area. Doubling the radius doubles the length around the edge but quadruples the area inside it. Label a measurement across the whole bed as diameter before using a formula written for radius.",
    context: "The radius on a drawing may describe the inside of a tank, the outside of a wheel or the edge of a garden. Choose the boundary that answers the question. For capacity you also need depth, while for a border you need only the distance around the edge.",
    experiments: [
      {key: "value", values: ["1", "2", "3", "4", "5"]},
      {key: "value", values: ["2.5", "5.5", "7.5", "10", "12.5"]},
    ],
    connections: ["area-calculator", "surface-area-calculator", "volume-calculator", "pool-volume-calculator", "pythagorean-theorem-calculator"],
  },
  "common-factor-calculator": {
    question: "How many identical packages can you make without leftovers?",
    answer: "A possible package count has to divide every stock quantity exactly. Listing common factors gives all workable counts, including smaller ones that might fit a particular container. Once you choose a count, divide each stock total by it to find what goes into every package.",
    context: "A club has badges, ribbons and printed programs for a fundraiser. Every kit must contain the same number of each item as every other kit. List the possible kit counts first, then check the largest one against all three supplies. One extra supply can rule out an otherwise perfect split.",
    experiments: [
      {key: "data", values: ["12,18", "12,24", "12,30", "12,36", "12,48"]},
      {key: "data", values: ["8,24,32", "12,24,36", "16,24,40", "18,24,42", "20,24,44"]},
    ],
    connections: ["gcf-calculator", "factor-calculator", "prime-factorization-calculator", "lcm-calculator", "fraction-calculator"],
  },
  "confidence-interval-calculator": {
    question: "Why does quadrupling the sample roughly halve the margin?",
    answer: "The standard error of a mean divides the spread by the square root of sample size. Four times the observations gives twice the denominator. A critical value that depends on degrees of freedom can shift as well. A narrow interval still cannot correct a biased way of choosing participants.",
    context: "A survey report lists a mean, a sample size and a margin on either side. Before comparing it with a second report, find out whether both margins use the same confidence level and sampling design. A wider interval can reflect greater variation, fewer observations or a different method.",
    experiments: [
      {key: "size", values: ["10", "25", "50", "100", "200"]},
      {key: "sd", values: ["2", "5", "10", "15", "20"]},
    ],
    connections: ["sample-size-calculator", "p-value-calculator", "standard-deviation-calculator", "z-score-calculator", "average-calculator"],
  },
  "distance-calculator": {
    question: "Why is the distance shorter than a trip along the grid?",
    answer: "Travel along two perpendicular streets adds the horizontal and vertical lengths. A straight segment between the same endpoints follows the diagonal. Squaring each coordinate difference removes the direction before the lengths combine. A map route can be longer still when a crossing is unavailable.",
    context: "A straight line, a path along city blocks and the length of a sloped surface can all connect the same two points. Draw the route you intend to measure. For travel time, match the speed to that route and use a distance in compatible units.",
    experiments: [
      {key: "x2", values: ["1", "2", "3", "4", "5"]},
      {key: "y2", values: ["2", "4", "6", "8", "10"]},
    ],
    connections: ["pythagorean-theorem-calculator", "slope-calculator", "right-triangle-calculator", "speed-calculator", "area-calculator"],
  },
  "exponent-calculator": {
    question: "What changes when the exponent increases by one?",
    answer: "An additional factor of the base enters the product. With a base of three, moving from the fourth power to the fifth multiplies the result by three. Keep the base fixed to see that pattern. Changing the base at the same time creates a different sequence.",
    context: "Imagine a sheet that doubles in thickness in a mathematical folding puzzle. The original thickness belongs to step zero. One fold gives a factor of two, two folds a factor of four. Keeping track of the step number prevents an extra multiplication when reading a sequence.",
    experiments: [
      {key: "base", values: ["2", "3", "4", "5", "6"]},
      {key: "exponent", values: ["2", "3", "4", "5", "6"]},
    ],
    connections: ["root-calculator", "log-calculator", "number-sequence-calculator", "scientific-notation-calculator", "big-number-calculator"],
  },
  "factor-calculator": {
    question: "Why does a perfect square have an odd number of positive factors?",
    answer: "Factors usually arrive in pairs. For 36 the pairs begin with 1 and 36, then 2 and 18. At 6 times 6 the two members are identical, so the list gains only one new number. Searching beyond the square root simply reverses pairs already found.",
    context: "A rectangular seating plan needs a whole number of rows and the same number of seats in each row. Each factor has a partner that completes the rectangle. A second room with a different capacity changes the question if the row length must work in both places.",
    experiments: [
      {key: "value", values: ["12", "18", "24", "30", "36"]},
      {key: "value", values: ["25", "36", "49", "64", "81"]},
    ],
    connections: ["prime-factorization-calculator", "common-factor-calculator", "gcf-calculator", "lcm-calculator", "long-division-calculator"],
  },
  "fraction-calculator": {
    question: "Why must the denominators match before addition?",
    answer: "The denominator names the size of each piece. Halves and thirds describe different pieces, so counting them together needs a common unit. Express both as sixths to add one half and one third. The result, five sixths, is just short of one whole.",
    context: "A recipe that serves four uses three quarters of a cup. Scaling it to six servings requires multiplying by six fourths. Adding a second recipe’s ingredients is a different operation and calls for common units. Decide whether the task is scaling, combining or sharing before choosing an operator.",
    experiments: [
      {key: "a", values: ["1/2", "1/3", "1/4", "1/5", "1/6"]},
      {key: "b", values: ["1/2", "1/3", "1/4", "1/5", "1/6"]},
    ],
    connections: ["lcm-calculator", "gcf-calculator", "long-division-calculator", "percent-calculator", "ratio-calculator"],
  },
  "gcf-calculator": {
    question: "What is the longest equal cut that uses every inch?",
    answer: "A common cut length must fit each starting length a whole number of times. The greatest common factor gives the longest possible piece under that assumption. Check it by dividing each length by the answer. Real cutting work may also need an allowance for material lost at each cut.",
    context: "Suppose 36 blue tiles and 60 white tiles must be divided among identical boxes. A common factor tells you a possible box count. The greatest common factor gives twelve boxes, each with three blue and five white tiles. The simplified ratio also tells you what one box should contain.",
    experiments: [
      {key: "data", values: ["24,30", "24,36", "24,42", "24,48", "24,54"]},
      {key: "data", values: ["12,18,24", "18,27,36", "24,36,48", "30,45,60", "36,54,72"]},
    ],
    connections: ["common-factor-calculator", "factor-calculator", "prime-factorization-calculator", "fraction-calculator", "ratio-calculator"],
  },
  "half-life-calculator": {
    question: "Why does the amount lost get smaller in each half-life?",
    answer: "Each interval removes half of what is left at its start. A quantity of 80 becomes 40, then 20, then 10. The fraction remaining follows a steady pattern even as the absolute losses shrink. The time unit for the half-life must match the elapsed time.",
    context: "A quantity falling from 800 to 100 has passed through three halvings. A fall from 800 to 150 lands between the second and third. Listing the whole intervals first gives you a useful range for checking a logarithm when the final amount falls between familiar values.",
    experiments: [
      {key: "time", values: ["0", "5", "10", "15", "20"]},
      {key: "half", values: ["2", "4", "6", "8", "10"]},
    ],
    connections: ["exponent-calculator", "log-calculator", "number-sequence-calculator", "percent-calculator", "scientific-notation-calculator"],
  },
  "hex-calculator": {
    question: "Why does the column after F begin with 10?",
    answer: "A hexadecimal place has sixteen possible digits. The letters A through F stand for ten through fifteen. Adding one to F fills the next place and resets the current one. A pair of hexadecimal digits can be checked by translating each into four binary digits.",
    context: "Think of a hexadecimal value as groups of four bits. A line of two-digit groups may represent individual bytes, while the same digits together can form a single large integer. Preserve the grouping when it carries meaning, especially when comparing a text encoding with a numeric conversion.",
    experiments: [
      {key: "a", values: ["A", "B", "C", "D", "E"]},
      {key: "b", values: ["1", "2", "8", "F", "10"]},
    ],
    connections: ["binary-calculator", "big-number-calculator", "exponent-calculator", "long-division-calculator", "base64-encode-decode"],
  },
  "lcm-calculator": {
    question: "When will two repeating schedules next line up?",
    answer: "Start both schedules at the same instant and list multiples of each interval. The smallest positive time on both lists is their least common multiple. If one schedule begins later, that starting offset also matters. The common multiple then describes a repeat period rather than the first meeting.",
    context: "Two events repeat every eight and twelve days from the same starting date. Their first shared return is after 24 days. If the question changes to dividing those intervals into equal blocks, four days is the largest block that fits both. The wording determines which direction to work.",
    experiments: [
      {key: "data", values: ["6,8", "6,10", "6,12", "6,14", "6,16"]},
      {key: "data", values: ["3,4,5", "4,5,6", "5,6,7", "6,7,8", "7,8,9"]},
    ],
    connections: ["gcf-calculator", "common-factor-calculator", "prime-factorization-calculator", "fraction-calculator", "number-sequence-calculator"],
  },
  "log-calculator": {
    question: "What question does a logarithm answer?",
    answer: "A logarithm asks which exponent produces the supplied value from the chosen base. The base ten logarithm of 1,000 is three because three factors of ten make 1,000. Raise the original base to the calculated power to check an answer, allowing for rounding in a decimal exponent.",
    context: "A logarithm is particularly useful when a question starts with “how many times.” How many doublings produce a given ratio? How many halvings explain a decline? Try the nearest whole powers first. They give a range for checking the fractional exponent returned by the calculation.",
    experiments: [
      {key: "value", values: ["1", "10", "100", "1000", "10000"]},
      {key: "base", values: ["2", "3", "5", "10", "16"]},
    ],
    connections: ["exponent-calculator", "root-calculator", "half-life-calculator", "scientific-notation-calculator", "scientific-calculator"],
  },
  "long-division-calculator": {
    question: "How do you know the remainder is complete?",
    answer: "Multiply the whole quotient by the divisor and add the remainder. That must recover the dividend. For positive whole numbers the remainder must also be smaller than the divisor. A packing problem may need one more box for that remainder even when the quotient rounds down.",
    context: "A bus holds 24 passengers and a group has 101 people. The quotient of four tells you how many buses can be filled. The remainder of five tells you another bus is needed. A decimal answer is useful for some questions, while a capacity question needs a whole-number decision.",
    experiments: [
      {key: "dividend", values: ["121", "122", "123", "124", "125"]},
      {key: "divisor", values: ["3", "5", "7", "9", "11"]},
    ],
    connections: ["fraction-calculator", "factor-calculator", "gcf-calculator", "rounding-calculator", "basic-calculator"],
  },
  "matrix-calculator": {
    question: "Why do row and column labels matter in matrix addition?",
    answer: "Imagine two warehouses recording products in rows and months in columns. Adding corresponding cells works only when both tables use the same ordering. A valid rectangular shape cannot detect a swapped product name. Check one corner and one interior entry by hand before trusting the combined table.",
    context: "Use a small table you can check by hand before entering a larger matrix. Two columns might describe coordinates or two kinds of goods sold. Write the column meanings in the margin. Multiplication, an average across rows and a distance between points all use those entries in different ways.",
    experiments: [
      {key: "a", values: ["1,0\n0,1", "2,0\n0,2", "3,0\n0,3", "4,0\n0,4", "5,0\n0,5"]},
      {key: "b", values: ["1,2\n3,4", "2,3\n4,5", "3,4\n5,6", "4,5\n6,7", "5,6\n7,8"]},
    ],
    connections: ["basic-calculator", "distance-calculator", "slope-calculator", "average-calculator", "statistics-calculator"],
  },
  "mean-median-mode-range-calculator": {
    question: "Which summary survives an unusually large observation?",
    answer: "A single expensive house can pull up the mean sale price and widen the range. The median depends on rank, so it may stay put when only the largest value changes. The mode depends on repetition. Choose the summary that answers what you mean by a typical observation.",
    context: "An unusually long delivery can move a mean by several minutes while leaving the middle delivery unchanged. To describe the service properly, report a typical wait and something about the variation. For a sample of orders, also distinguish variation between customers from uncertainty about the overall average.",
    experiments: [
      {key: "data", values: ["1,2,2,3,4", "1,2,2,3,8", "1,2,2,3,12", "1,2,2,3,16", "1,2,2,3,20"]},
      {key: "data", values: ["1,2,3", "1,2,2,3", "1,2,2,3,3", "1,2,3,3,3", "1,2,3,4,5"]},
    ],
    connections: ["average-calculator", "standard-deviation-calculator", "statistics-calculator", "z-score-calculator", "confidence-interval-calculator"],
  },
  "number-sequence-calculator": {
    question: "How many steps separate the first and tenth terms?",
    answer: "There are nine moves from position one to position ten. In an arithmetic sequence, add nine copies of the common difference to the first term. A frequent error is to add ten copies because the desired position is ten. Sketch the first three terms to settle the indexing.",
    context: "A list that begins 2, 4, 8 might be doubling, or it could follow a different rule that happens to agree for three terms. Check differences, ratios and the problem’s stated conditions. A short list of numbers alone rarely proves that one continuation is uniquely correct.",
    experiments: [
      {key: "first", values: ["1", "3", "5", "7", "9"]},
      {key: "step", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["exponent-calculator", "log-calculator", "slope-calculator", "lcm-calculator", "average-calculator"],
  },
  "p-value-calculator": {
    question: "Which tail belongs in the probability calculation?",
    answer: "The alternative hypothesis sets the direction before you inspect the statistic. A left-tail question and a right-tail question refer to different regions. A two-sided comparison considers extremes in both directions. A p-value describes the data under the assumed null model and does not give the probability that the hypothesis is true.",
    context: "Start a test report with the question that led you to collect the data. Record the comparison value, the direction of the alternative and how much variation the sample contains. An effect estimate and a confidence interval help readers judge the size of the difference alongside the test result.",
    experiments: [
      {key: "statistic", values: ["-2", "-1", "0", "1", "2"]},
      {key: "statistic", values: ["0.5", "1.28", "1.645", "1.96", "2.576"]},
    ],
    connections: ["z-score-calculator", "confidence-interval-calculator", "sample-size-calculator", "standard-deviation-calculator", "probability-calculator"],
  },
  "percent-calculator": {
    question: "Why does reversing a percentage change need a different rate?",
    answer: "A $100 price reduced by 20% becomes $80. Returning to $100 means adding $20 to a base of $80, a 25% increase. The dollar difference stays the same in both directions. The reference amount under the fraction changes.",
    context: "A percentage always needs a quantity that stands for the whole. On a receipt the whole might be the original price, the discounted subtotal or the total including tax. On a measurement sheet it might be an accepted reference. Name that quantity before multiplying or dividing by 100.",
    experiments: [
      {key: "percent", values: ["5", "10", "15", "20", "25"]},
      {key: "value", values: ["50", "100", "150", "200", "250"]},
    ],
    connections: ["fraction-calculator", "ratio-calculator", "percent-error-calculator", "discount-calculator", "sales-tax-calculator"],
  },
  "percent-error-calculator": {
    question: "When can a tiny measurement difference produce a large percent error?",
    answer: "The accepted value sits in the denominator. A difference of one unit against a reference of two is much larger proportionally than one unit against a hundred. A zero reference would require division by zero. Report the absolute difference and its unit instead.",
    context: "A set of readings can be tightly grouped and still sit far from the accepted reference. Calculate the average and the spread to see how consistent the readings are. Then compare with the reference to ask how far the group is from the expected value. Round after both checks.",
    experiments: [
      {key: "observed", values: ["9.5", "9.8", "10", "10.2", "10.5"]},
      {key: "actual", values: ["8", "9", "10", "11", "12"]},
    ],
    connections: ["percent-calculator", "rounding-calculator", "standard-deviation-calculator", "average-calculator", "z-score-calculator"],
  },
  "permutation-and-combination-calculator": {
    question: "Does swapping two names create a new outcome?",
    answer: "Electing a chair and a treasurer assigns different jobs. Choosing two committee members without roles does not. List the possibilities for three people before using the formula. The ordered list contains both arrangements of each pair, which explains why it is longer.",
    context: "A club electing a chair and a treasurer cares which person gets each role. The same club selecting two people to attend a talk might only care who goes. Write out the outcomes for three volunteers before scaling up to a larger group. The duplicate pairs become easy to spot.",
    experiments: [
      {key: "n", values: ["6", "8", "10", "12", "14"]},
      {key: "r", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["probability-calculator", "random-number-generator", "dice-roller", "factor-calculator", "percent-calculator"],
  },
  "prime-factorization-calculator": {
    question: "What does a repeated prime tell you about divisibility?",
    answer: "The exponent counts how many copies of a prime occur in the product. A factor of eight requires three copies of two. A number with two copies can be divisible by four while failing the test for eight. Rebuild the original integer by multiplying all the prime powers.",
    context: "Factoring a number into primes gives you a list of building blocks with a count for each one. To find a shared divisor, compare how many copies both lists contain. To build a common multiple, take enough copies to reproduce either list. Keeping the exponents visible makes both operations easier.",
    experiments: [
      {key: "value", values: ["30", "60", "90", "120", "150"]},
      {key: "value", values: ["16", "32", "64", "128", "256"]},
    ],
    connections: ["factor-calculator", "common-factor-calculator", "gcf-calculator", "lcm-calculator", "exponent-calculator"],
  },
  "probability-calculator": {
    question: "Why can adding two chances count an outcome twice?",
    answer: "An outcome satisfying both events appears in each individual probability. Remove the overlap once to find the chance of at least one event. With independence, the product supplies the overlap. If one event changes the likelihood of the other, you need the joint information instead.",
    context: "Before counting favorable outcomes, decide what makes two outcomes different. A pair of dice can produce the same total in several orders. A draw without replacement changes what is available on the next draw. Listing the possibilities in a small case helps check whether equal probabilities are justified.",
    experiments: [
      {key: "a", values: ["0.1", "0.25", "0.4", "0.55", "0.7"]},
      {key: "b", values: ["0.2", "0.3", "0.4", "0.5", "0.6"]},
    ],
    connections: ["permutation-and-combination-calculator", "random-number-generator", "dice-roller", "percent-calculator", "p-value-calculator"],
  },
  "pythagorean-theorem-calculator": {
    question: "How do you check a diagonal across a floor?",
    answer: "Measure the two perpendicular edges in the same unit. Square both, add the squares and take the positive square root. The diagonal should be longer than either leg. A different measured diagonal can indicate an out-of-square corner or a measurement taken from the wrong endpoints.",
    context: "A diagonal on a floor plan can tell you whether a rectangular panel will fit through an opening in the plane of the drawing. Identify the right angle before choosing a formula. In a triangle without a right angle, two side lengths alone generally leave the third side undetermined.",
    experiments: [
      {key: "a", values: ["3", "5", "6", "8", "9"]},
      {key: "b", values: ["4", "8", "10", "12", "15"]},
    ],
    connections: ["right-triangle-calculator", "distance-calculator", "slope-calculator", "triangle-calculator", "root-calculator"],
  },
  "quadratic-formula-calculator": {
    question: "Can you predict the number of real solutions before solving?",
    answer: "The discriminant compares the square of the linear coefficient with four times the product of the other coefficients. A positive value gives two distinct real roots. Zero gives a repeated root. A negative value leads to complex roots. Substitute a candidate into the original equation to check the signs.",
    context: "The square root in the quadratic formula tells you how far the two solutions lie from their midpoint once you divide by twice the leading coefficient. Keep the discriminant unrounded. A value very close to zero can look like an exact repeated root on a short display.",
    experiments: [
      {key: "b", values: ["-8", "-7", "-6", "-5", "-4"]},
      {key: "c", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["root-calculator", "exponent-calculator", "scientific-calculator", "rounding-calculator", "number-sequence-calculator"],
  },
  "random-number-generator": {
    question: "Does a repeated number mean the draw failed?",
    answer: "A draw with replacement leaves the previous number available. Repetition is possible even with a fair generator. For a list of distinct winners, choose sampling without replacement and check that the range contains enough values. Sorting the result changes presentation and can hide the original draw order.",
    context: "A draw from 1 through 10 has ten possible integer results. Ten draws can still include duplicates. Before judging a short run, check whether the rule allows repeats and whether the order matters. A sample average describes what you drew, while a probability describes the model you started with.",
    experiments: [
      {key: "max", values: ["6", "10", "20", "50", "100"]},
      {key: "count", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["probability-calculator", "permutation-and-combination-calculator", "dice-roller", "average-calculator", "mean-median-mode-range-calculator"],
  },
  "ratio-calculator": {
    question: "How do you turn a ratio into actual quantities?",
    answer: "Add the parts to find how many equal shares make the whole. For a ratio of two to three, five shares make the total. Divide the available amount by five before multiplying by each part. The final quantities should add back to the original amount.",
    experiments: [
      {key: "a", values: ["6", "9", "12", "15", "18"]},
      {key: "b", values: ["12", "18", "24", "30", "36"]},
    ],
    connections: ["fraction-calculator", "gcf-calculator", "percent-calculator", "common-factor-calculator", "lcm-calculator"],
  },
  "right-triangle-calculator": {
    question: "Why can two right triangles have different sizes but the same angles?",
    answer: "Multiplying both legs by the same factor preserves their ratio. That keeps each acute angle unchanged while scaling the hypotenuse. Area behaves differently because both base and height enter the product. Doubling both lengths therefore makes the area four times as large.",
    context: "A ramp drawn in profile has a horizontal run, a vertical rise and a sloping length. A drawing may label any two. Identify the longest side and check whether the slope is written as a ratio or a percentage before using it to recover the missing measurement.",
    experiments: [
      {key: "a", values: ["2", "4", "6", "8", "10"]},
      {key: "b", values: ["3", "5", "7", "9", "11"]},
    ],
    connections: ["pythagorean-theorem-calculator", "triangle-calculator", "slope-calculator", "distance-calculator", "area-calculator"],
  },
  "root-calculator": {
    question: "Which operation checks a root?",
    answer: "Raise the answer to the requested degree. The cube root of 64 is four because four times four times four gives 64. Keep the full precision for that check. A rounded decimal can land slightly above or below the starting number.",
    context: "The right root depends on what was multiplied together. A square with area 81 has side nine. A cube with volume 81 has an edge a little longer than four. Attach the unit to the result and raise it back to the original power to check the answer.",
    experiments: [
      {key: "value", values: ["8", "27", "64", "125", "216"]},
      {key: "degree", values: ["2", "3", "4", "5", "6"]},
    ],
    connections: ["exponent-calculator", "log-calculator", "quadratic-formula-calculator", "pythagorean-theorem-calculator", "scientific-calculator"],
  },
  "rounding-calculator": {
    question: "Why can rounding each line change the grand total?",
    answer: "Each rounded item can lose or gain part of a cent. Those small changes accumulate across a long invoice. Compare the total of rounded lines with the rounded total of the original amounts. Use the rule required by the document you are reconciling.",
    context: "Suppose a report publishes an average rounded to one decimal place. Multiplying that display by the sample size may no longer reproduce the original sum. Keep the unrounded value for the next operation and choose a final precision that matches the measurement or reporting rule.",
    experiments: [
      {key: "value", values: ["2.344", "2.345", "2.346", "2.349", "2.351"]},
      {key: "digits", values: ["0", "1", "2", "3", "4"]},
    ],
    connections: ["percent-error-calculator", "scientific-notation-calculator", "fraction-calculator", "average-calculator", "percent-calculator"],
  },
  "sample-size-calculator": {
    question: "Why does a smaller survey margin require so many more responses?",
    answer: "In a basic proportion calculation, the margin enters the denominator as a square. Halving it can roughly quadruple the required sample before a finite population adjustment. The target refers to usable responses. Invitations sent to people who never reply do not increase the completed sample.",
    context: "A survey plan might call for 400 usable responses. That is different from sending 400 invitations. Estimate the likely completion rate separately and consider whether the people who respond could differ from those who do not. More responses alone cannot correct every source of bias.",
    experiments: [
      {key: "margin", values: ["2", "3", "4", "5", "6"]},
      {key: "proportion", values: ["10", "20", "30", "40", "50"]},
    ],
    connections: ["confidence-interval-calculator", "p-value-calculator", "probability-calculator", "standard-deviation-calculator", "z-score-calculator"],
  },
  "scientific-calculator": {
    question: "Why does a familiar sine value look wrong?",
    answer: "Check the angle setting before changing the expression. In degrees the sine of 30 is one half. In radians the same input describes a different angle. A quick check with the sine of a right angle can reveal a unit mismatch before it spreads through a longer calculation.",
    context: "For a result that looks far too large, estimate its size using the nearest powers of ten. For an unfamiliar root or logarithm, try reversing the operation. A quick independent estimate can catch an incorrect exponent, missing parentheses or an angle entered in the wrong unit.",
    experiments: [
      {key: "expression", values: ["sqrt(25)", "sqrt(36)", "sqrt(49)", "sqrt(64)", "sqrt(81)"]},
      {key: "expression", values: ["sin(0)", "sin(30)", "sin(45)", "sin(60)", "sin(90)"]},
    ],
    connections: ["basic-calculator", "exponent-calculator", "root-calculator", "log-calculator", "scientific-notation-calculator"],
  },
  "scientific-notation-calculator": {
    question: "What does a negative exponent tell you about the number?",
    answer: "A negative power of ten scales the coefficient toward zero. It says nothing about whether the coefficient itself is positive or negative. Move the decimal point to recover the ordinary value and count each place. Leading zeros locate the first significant digit.",
    context: "A worksheet may mix a tiny measurement and a very large repeat count. Separate the powers of ten from the leading numbers before multiplying. If the exponents cancel, the result can be an ordinary-sized number. Count significant digits separately from the position of the decimal point.",
    experiments: [
      {key: "value", values: ["0.00024", "0.024", "2.4", "240", "24000"]},
      {key: "value", values: ["3.14", "31.4", "314", "3140", "31400"]},
    ],
    connections: ["exponent-calculator", "log-calculator", "rounding-calculator", "big-number-calculator", "percent-error-calculator"],
  },
  "slope-calculator": {
    question: "Why does reversing both points leave slope unchanged?",
    answer: "Reversing the points reverses the signs of both the rise and the run. Their quotient stays the same. Reversing only one subtraction changes the sign by mistake. When both horizontal coordinates coincide, a zero denominator signals a vertical line.",
    context: "A drawing can label a line with a rise, a run, a percentage or an angle. Use the horizontal distance as the denominator for rise over run. The length measured along the line belongs to a different calculation. A sketch helps keep those two distances separate.",
    experiments: [
      {key: "x2", values: ["2", "3", "4", "5", "6"]},
      {key: "y2", values: ["0", "2", "4", "6", "8"]},
    ],
    connections: ["distance-calculator", "right-triangle-calculator", "pythagorean-theorem-calculator", "number-sequence-calculator", "stair-calculator"],
  },
  "standard-deviation-calculator": {
    question: "Can identical averages hide very different amounts of variation?",
    answer: "Two groups can have the same center while their observations sit very different distances from it. Squaring deviations prevents values on opposite sides from canceling. Taking the square root returns the spread to the original unit. Choose the sample or population convention before comparing summaries.",
    context: "A delivery service might have two routes with the same average arrival time. One arrives within a few minutes of schedule each day and the other varies by half an hour. Compare the spread in the original units before deciding whether the shared average describes either experience well.",
    experiments: [
      {key: "data", values: ["4,5,6", "3,5,7", "2,5,8", "1,5,9", "0,5,10"]},
      {key: "data", values: ["4,5,6", "4,4,5,6,6", "3,4,5,6,7", "2,4,5,6,8", "1,4,5,6,9"]},
    ],
    connections: ["average-calculator", "mean-median-mode-range-calculator", "statistics-calculator", "z-score-calculator", "confidence-interval-calculator"],
  },
  "statistics-calculator": {
    question: "What should you check before interpreting a statistical summary?",
    answer: "Start with the observation count and the smallest and largest values. A misplaced separator or a missing decimal can change every summary. Compare mean and median next, then inspect the spread. A surprising result is often easier to explain in the sorted observations than in an isolated statistic.",
    context: "Start with one question about the data. Do you need a typical value, an idea of the variation or an estimate for a larger population? Check the observation count and units first. A row representing a monthly total cannot be treated like a single daily reading.",
    experiments: [
      {key: "data", values: ["1,3,5,7,9", "2,3,5,7,8", "3,4,5,6,7", "4,4,5,6,6", "4,5,5,5,6"]},
      {key: "data", values: ["2,4,6,8", "2,4,6,10", "2,4,6,12", "2,4,6,14", "2,4,6,16"]},
    ],
    connections: ["mean-median-mode-range-calculator", "average-calculator", "standard-deviation-calculator", "confidence-interval-calculator", "z-score-calculator"],
  },
  "surface-area-calculator": {
    question: "Which surfaces belong in a material estimate?",
    answer: "Trace the surfaces the material actually touches. A closed container includes a lid while an open one does not. An inside lining can require dimensions different from an outside coating. Confirm which faces the selected formula includes before adding an allowance for seams or overlap.",
    context: "A box maker needs the material on the outside while a customer wants to know what fits inside. On the sketch, mark any open face and measure the relevant dimensions. For a finish that only covers visible sides, add just the faces that will actually receive it.",
    experiments: [
      {key: "r", values: ["1", "2", "3", "4", "5"]},
      {key: "r", values: ["0.25", "0.5", "0.75", "1.25", "1.5"]},
    ],
    connections: ["area-calculator", "volume-calculator", "circle-calculator", "paint-calculator", "square-footage-calculator"],
  },
  "triangle-calculator": {
    question: "Can three measured sides always form a triangle?",
    answer: "The two shorter sides together must exceed the longest. Equality would flatten the shape into a straight line. Check the inequality before calculating angles or area. A set of rounded measurements can fail the test near that boundary even when the real object has a small height.",
    context: "A triangular plot can have a sloping boundary and a shorter perpendicular height. For the area, use the height measured at a right angle to the selected base. For the boundary length, use the sides themselves. A coordinate sketch helps you see which measurement belongs to each question.",
    experiments: [
      {key: "a", values: ["3", "4", "5", "6", "7"]},
      {key: "b", values: ["3", "4", "5", "6", "7"]},
    ],
    connections: ["right-triangle-calculator", "pythagorean-theorem-calculator", "area-calculator", "slope-calculator", "distance-calculator"],
  },
  "volume-calculator": {
    question: "Why can a small dimension change have a large effect on capacity?",
    answer: "For geometrically similar solids, scaling every length changes volume by the cube of the scale factor. Doubling the dimensions produces eight times the capacity. A container with thick walls needs inside measurements for capacity and outside measurements for the space it occupies.",
    experiments: [
      {key: "r", values: ["1", "2", "3", "4", "5"]},
      {key: "r", values: ["0.5", "1.5", "2.5", "3.5", "4.5"]},
    ],
    connections: ["surface-area-calculator", "area-calculator", "circle-calculator", "pool-volume-calculator", "density-calculator"],
  },
  "z-score-calculator": {
    question: "How far above the mean is a score of 85?",
    answer: "With a mean of 70 and a standard deviation of 10, the difference of 15 represents 1.5 standard deviations. The standardized distance needs no normality assumption. Interpreting that distance as a normal percentile requires a separate distribution assumption.",
    context: "A test score of 80 can be above the mean in one class and below it in another. A z-score places each result relative to its own group’s center and spread. Keep the reference group with the standardized value, especially if you plan to translate it into a probability.",
    experiments: [
      {key: "x", values: ["50", "60", "70", "80", "90"]},
      {key: "sd", values: ["5", "10", "15", "20", "25"]},
    ],
    connections: ["standard-deviation-calculator", "confidence-interval-calculator", "p-value-calculator", "average-calculator", "statistics-calculator"],
  },
};
