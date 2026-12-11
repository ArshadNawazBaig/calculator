import type {Lesson} from './types';

export const arithmeticLessons: Lesson[] = [
  {
    tools: ["basic-calculator", "fraction-calculator", "long-division-calculator"],
    id: "receipts", title: "How would you divide a shared order with a fixed fee?",
    paragraphs: [
      "Three friends each order two prints at $4.50 a print. The shop adds one $6 delivery charge for the entire order. One friend types 2 × 4.50 + 6 into a calculator and offers to pay $15. It looks plausible until everyone pays the same amount and the envelope holds $45 for a $33 bill.",
      "Draw a box around the part of the bill that belongs to one person. Inside the box are two prints, worth $9. Outside the box is the delivery charge. Each person gets one third of that charge, or $2. Add the two parts and the share is $11. The fraction applies to the delivery fee alone because the prints have already been assigned.",
      "A second way to solve the problem is to start with the entire order. There are six prints in the package, so multiply six by $4.50, add $6, then divide the whole result by three. Write (6 × 4.50 + 6) ÷ 3. Without those parentheses the division would apply only to the delivery fee. The answer would include everybody’s prints and one person’s shipping.",
      "Now suppose the delivery charge is $6.01. In cents, the bill becomes 3,301. Divide by three to get a quotient of 1,100 and a remainder of one. A calculator can show more digits after the decimal point, but the shop accepts whole cents. Two people can pay $11 each and the third $11.01. Decide where the spare penny goes before anyone sends money.",
      "What if one person orders an extra print? The equal split is no longer the agreement. Keep the same delivery fractions and assign the extra $4.50 to the person who ordered it. This is an easy problem to check from the receipt because the sum of the three shares has to match the amount charged, right down to that last cent.",
    ],
    table: {
      caption: "Three ways to write the original problem",
      headers: ["Expression","What it counts","Amount"],
      rows: [
        ["2 × 4.50 + 6","Two prints and all the delivery","$15.00"],
        ["6 × 4.50 + 6 ÷ 3","Six prints and one share of delivery","$29.00"],
        ["(6 × 4.50 + 6) ÷ 3","One third of the entire bill","$11.00"],
        ["2 × 4.50 + 6 ÷ 3","One person’s prints and delivery share","$11.00"],
      ],
    },
  },
  {
    tools: ["basic-calculator", "scientific-calculator"],
    id: "expression-check", title: "How to track down a wrong answer in a long expression",
    paragraphs: [
      "Try this small puzzle before touching the keys. A picture has a white border three inches wide on all four sides. The outside of the frame measures 20 by 16 inches. A buyer wants to know how many square inches of the picture will show. Is the opening closer to 100 square inches or 300?",
      "Start with a sketch. A line across the frame passes through the left border, the opening and the right border. The opening therefore loses six inches of width. A line from top to bottom loses another six inches of height. Write the arithmetic as (20 - 2 * 3) * (16 - 2 * 3). It gives 14 times 10, or 140 square inches.",
      "A common first attempt is 20 * 16 - 2 * 3 - 2 * 3. This produces 308. The engine has followed the written expression exactly. The trouble is that the first term represents an area and the pieces being subtracted represent lengths. Checking units catches the mistake even if you have forgotten the rules for evaluating expressions.",
      "To verify the result a different way, find the area of the border. The top and bottom strips each measure 20 by 3. The two remaining side strips each measure 10 by 3 because the corners have already been counted. Together the strips occupy 180 square inches. Subtract that from the full 320 and the same 140 square inches remain.",
      "One useful test for a formula like this is a frame with no border. Replace each 3 with 0. You should recover the full 320. Then try a border of eight inches. The top and bottom edges meet and the opening disappears. A wider border can give an algebraic output even though the proposed frame makes no physical sense. Those two boundary checks often tell you more than another run with almost the same numbers.",
    ],
    table: {
      caption: "Opening size for a 20 by 16 inch frame",
      headers: ["Border on each edge","Inside width","Inside height","Visible area"],
      rows: [
        ["0 inches","20 inches","16 inches","320 square inches"],
        ["1 inch","18 inches","14 inches","252 square inches"],
        ["2 inches","16 inches","12 inches","192 square inches"],
        ["3 inches","14 inches","10 inches","140 square inches"],
        ["8 inches","4 inches","0 inches","0 square inches"],
      ],
    },
  },
  {
    tools: ["scientific-calculator", "pythagorean-theorem-calculator", "right-triangle-calculator"],
    id: "trig-check", title: "Find a missing height from a shadow and an angle",
    paragraphs: [
      "On level ground, a vertical sign casts a shadow 12 feet long. From the tip of the shadow, the angle up to the top of the sign is 30 degrees. Draw the right triangle with the 12-foot shadow along the bottom. Mark the unknown height opposite the 30-degree angle. The sloping line from the tip to the top is the hypotenuse.",
      "Tangent relates the side opposite the angle to the side beside it. Here tan(30°) is height divided by 12. Multiply by 12 to get about 6.93 feet. That passes a quick visual check. At 45 degrees the height would equal the shadow. At a smaller angle the height ought to be shorter than the shadow.",
      "You can check the answer with cosine and the Pythagorean theorem. Divide 12 by cos(30°) to get the length of the sloping line, about 13.86 feet. Square the unrounded length and subtract 12 squared. The result is 48 square feet. Taking its square root gives the same height, about 6.93 feet.",
      "A strange negative height can come from entering 30 while a scientific calculator is reading radians. To express this angle in radians, use π divided by six. The factor comes from the fact that half a turn measures both 180 degrees and π radians. The written angle changes, while the triangle stays put.",
      "As a final check, imagine that the sign is fixed and the shadow measurement is off by half a foot. Holding the angle at 30 degrees, that changes the calculated height by about 0.29 foot. Reporting the height to five decimal places would give an impression of precision the shadow measurement never had.",
    ],
    table: {
      caption: "Measurements for the same hypothetical shadow length",
      headers: ["Angle above the ground","Tangent, rounded","Height in feet","Hypotenuse in feet"],
      rows: [
        ["30 degrees","0.5774","6.93","13.86"],
        ["45 degrees","1.0000","12.00","16.97"],
        ["60 degrees","1.7321","20.78","24.00"],
      ],
    },
  },
  {
    tools: ["common-factor-calculator", "factor-calculator", "gcf-calculator", "lcm-calculator", "prime-factorization-calculator", "fraction-calculator"],
    id: "ribbon", title: "How do common factors and common multiples solve different problems?",
    paragraphs: [
      "A craft shop has two lengths of ribbon, 48 inches of blue and 72 inches of green. One customer wants equal pieces with nothing left over. Another wants to buy whole rolls of those same lengths and go home with exactly as much blue as green. Both customers ask for a number that works with 48 and 72. Their answers are quite different.",
      "For the first order, imagine moving a ruler along each ribbon. A 16-inch ruler lands exactly on the end of the blue ribbon after three moves. On the green ribbon it leaves eight inches after four moves. A 24-inch ruler works twice on blue and three times on green. How can you tell whether a longer ruler could also work?",
      "Subtract one blue length from one green length. The extra piece measures 24 inches. Any ruler that fits exactly into both originals must also fit into that difference. Since 24 itself fits both originals, it is the greatest common factor. The other common factors are the shorter whole-inch rulers that divide 24 evenly.",
      "For the second order, list possible purchases of blue ribbon in whole rolls. They start at 48, 96 and 144 inches. The green totals start at 72 and 144 inches. The first positive match is 144, the least common multiple. Sell three rolls of blue and two rolls of green. Each color now measures twelve feet.",
      "Prime factors show why those answers differ. The number 48 contains four factors of two and one factor of three. The number 72 contains three factors of two and two factors of three. A divisor shared by both can only use the copies available in both piles. A multiple of both must contain enough copies to build either number.",
      "You can use the same numbers to simplify a fraction. The blue length is 48/72 of the green length. Dividing the numerator and denominator by 24 gives two thirds. The cut pieces make that fraction visible. Two blue pieces laid alongside three identical green pieces tell you the ratio without a decimal or a measuring tape.",
    ],
    table: {
      caption: "A check on both ribbon orders",
      headers: ["Question","Calculation","Answer"],
      rows: [
        ["Longest equal piece","2 × 2 × 2 × 3","24 inches"],
        ["All possible whole-inch cuts","Positive factors of 24","1, 2, 3, 4, 6, 8, 12 and 24"],
        ["Smallest equal purchase","2 × 2 × 2 × 2 × 3 × 3","144 inches of each color"],
        ["Ratio of the original lengths","48 ÷ 24 to 72 ÷ 24","2 to 3"],
      ],
    },
  },
  {
    tools: ["gcf-calculator", "common-factor-calculator", "prime-factorization-calculator", "long-division-calculator"],
    id: "gcd-remainders", title: "When listing divisors gets slow",
    paragraphs: [
      "Suppose the two numbers are 391 and 299. Listing every possible divisor takes patience. Instead, divide 391 by 299. The quotient is one with 92 left over. Any shared divisor has to divide 92, so move on to the smaller pair, 299 and 92.",
      "Three groups of 92 fit inside 299 and leave 23. Four groups of 23 fill 92 with no remainder. Stop at the last nonzero remainder, 23. To check it, multiply 23 by 17 and by 13. Those products recover 391 and 299. The remaining factors 17 and 13 share only one, so the common factor cannot be larger. This sequence of divisions is called the Euclidean algorithm.",
    ],
  },
  {
    tools: ["lcm-calculator", "number-sequence-calculator"],
    id: "schedules", title: "What if the schedules begin at different times?",
    paragraphs: [
      "One shuttle leaves every 12 minutes beginning at noon. Another leaves every 18 minutes beginning at 12:06 p.m. Their common period is 36 minutes. Adding that to noon gives 12:36, which misses the second shuttle. The common period describes how far apart the meetings are once you find one.",
      "Write out the first departures. The first shuttle leaves at noon, 12:12 and 12:24. The other leaves at 12:06 and 12:24. That makes 12:24 the first meeting and 1 p.m. the next. If the second shuttle began at 12:05 instead, they would never coincide on this schedule. Every departure of the first falls on a multiple of six minutes after noon. The other would always fall five minutes past such a multiple, regardless of how long you waited.",
    ],
  },
  {
    tools: ["exponent-calculator", "log-calculator", "root-calculator", "scientific-calculator", "number-sequence-calculator"],
    id: "powers", title: "Which part of a power is missing?",
    paragraphs: [
      "A designer draws a square tile, then makes a larger copy with three times the side length. She does the same thing to the copy, then repeats the enlargement twice more. On the first drawing the side measures one millimeter. How long is it on the last drawing? The word “times” matters. Each enlargement multiplies the previous measurement by three. Four enlargements give 3 × 3 × 3 × 3, or 81 millimeters.",
      "Cover the multiplier in that account. All you know now is that the side grew from 1 to 81 millimeters in four equal multiplication steps. You need a number that produces 81 when you multiply four copies together. Taking the fourth root of 81 gives three. A negative factor would also produce a positive fourth power, but it would make little sense as a ratio of physical lengths.",
      "Now cover the number of steps. You know the multiplier is three and the final side measures 81 millimeters. In the equation 3 raised to x equals 81, x is the number of enlargements. A base-three logarithm recovers that exponent. You can check the answer by counting the moves through 1, 3, 9, 27 and 81. Five measurements mark four moves.",
      "Suppose the designer needs a side at least 50 millimeters long. The base-three logarithm of 50 lies between three and four, about 3.56. Rounding down would leave the side at 27 millimeters. If the copier allows only complete threefold enlargements, the first usable drawing still takes four steps. A fractional mathematical answer can be exact for the model and still require a decision about what counts as a step.",
      "If the original side were two millimeters, divide the final length by two before applying a root or a logarithm. The repeated factor acts on the ratio of final length to initial length. Doubling both lengths leaves that ratio alone. This is also a useful check when one measurement arrives in centimeters and the other in millimeters.",
    ],
    table: {
      caption: "Recovering the missing quantity in a repeated enlargement",
      headers: ["Information supplied","Question","Operation","Result"],
      rows: [
        ["Factor 3, four steps","How large is the multiplier overall?","Raise 3 to the fourth power","81"],
        ["Overall factor 81, four steps","What happens at each step?","Take the fourth root of 81","3"],
        ["Overall factor 81, step factor 3","How many steps?","Take log base 3 of 81","4"],
        ["Target factor 50, step factor 3","How many complete steps to reach it?","Round log base 3 of 50 upward","4"],
      ],
    },
  },
  {
    tools: ["log-calculator", "root-calculator", "exponent-calculator", "average-return-calculator", "half-life-calculator"],
    id: "growth-factor", title: "Can a growth factor be less than one?",
    paragraphs: [
      "A graphic is reduced to one eighth of its original width in three identical passes. One eighth is 0.125. The cube root of 0.125 is 0.5, so each pass keeps half the width. Starting with an 800-pixel image, the intermediate widths are 400 and 200 pixels. The third reduction leaves 100 pixels.",
      "Try asking the question the other way around. How many halvings take you from 800 to 100? Divide 100 by 800. The logarithm of that ratio in base 0.5 is positive three. In base two the logarithm of the same ratio is negative three. Both answers describe the same relationship, because raising two to a negative power is equivalent to raising one half to the corresponding positive power.",
      "A frequent mix-up is to divide the total percentage decrease by the number of passes. That treats each pass as though it removed a fraction of the original 800 pixels. Here the actual amounts removed are 400, 200 and 100. The factor is steady even though the number of pixels lost gets smaller each time.",
    ],
  },
  {
    tools: ["big-number-calculator", "scientific-notation-calculator", "rounding-calculator", "percent-error-calculator", "scientific-calculator"],
    id: "powers-of-ten", title: "How many digits should survive a change of scale?",
    paragraphs: [
      "A printer specification gives the distance between two marks as 0.000042 meter. Moving the decimal point five places to the right leaves 4.2. To keep the number unchanged, multiply 4.2 by ten to the power of negative five. You can check the sign without counting zeros again. A positive exponent here would make the printed gap larger than a meter.",
      "Suppose a diagram repeats that gap 250,000 times. Write the repeat count as 2.5 times ten to the fifth power. Multiply the leading numbers to get 10.5 and add the exponents to get zero. The powers of ten cancel, leaving a distance of 10.5 meters. If a report requires normalized scientific notation, the same answer is 1.05 times ten to the first power.",
      "Think of 250,000 as an exact count and of the gap as a measurement. If the actual gap could be anywhere from 0.0000415 to 0.0000425 meter, multiplying the endpoints gives 10.375 and 10.625 meters. Those extra digits describe the arithmetic at the boundaries. The original specification still limits how precisely you know the printed length.",
      "A sheet with 250,000 marks poses a slightly different problem. Between the first mark and the last are 249,999 gaps. That takes one gap off the earlier total. The difference is tiny at this scale, but the same counting issue is much easier to notice on a short row of five marks. Draw five dots and count the spaces before you decide which multiplier belongs in the calculation.",
      "For a quick error check, imagine someone transcribed the gap as 0.00042 meter. A single missing zero makes the length ten times the intended size. The absolute error in one gap is just 0.000378 meter. Relative to the original gap, the error is 900%. Reporting both the physical difference and the percentage makes the size of the transcription mistake clear.",
    ],
    table: {
      caption: "Equivalent ways to describe the same length",
      headers: ["Measurement","Meters","Millimeters","Micrometers"],
      rows: [
        ["One gap","0.000042","0.042","42"],
        ["Ten gaps","0.00042","0.42","420"],
        ["One thousand gaps","0.042","42","42,000"],
        ["Quarter of a million gaps","10.5","10,500","10,500,000"],
      ],
    },
  },
  {
    tools: ["big-number-calculator", "scientific-notation-calculator", "binary-calculator", "hex-calculator"],
    id: "large-integer", title: "How can two consecutive integers look identical?",
    paragraphs: [
      "Take 2 raised to the 53rd power. The exact integer is 9,007,199,254,740,992. Adding one should change the last digit from two to three. If you copy both values through a program with limited numeric precision, you can end up with the same number twice. Converting that rounded value to a longer display gives you extra space for digits that have already been lost.",
      "A practical way to test a workflow is to subtract the starting value from the value after the addition. The answer should be one. Repeat the subtraction after exporting and reopening the data. If the difference has disappeared, look for the step that first changed the digits.",
      "For a catalog code, a serial number or a ticket identifier, there may be no arithmetic to perform. Store the original characters as text. That also preserves an initial zero, which disappears as soon as a numeric field treats 007 and 7 as equivalent.",
    ],
  },
  {
    tools: ["roman-numeral-converter"],
    id: "roman-inscriptions", title: "How to read a year on a cornerstone or in film credits",
    paragraphs: [
      "Imagine finding the inscription MCMLXXXIV above a theater door. The row of letters is easier to read if you look for groups that represent thousands, hundreds, tens and ones. Start with M for a thousand. The next two letters form CM, or nine hundred. LXXX contributes eighty. The last pair, IV, contributes four. Put the groups together to get 1984.",
      "It is tempting to add all the letters first and correct the total afterward. In this example the C before M and the I before V both need special treatment. Reading each accepted pair as a single unit keeps you from counting a letter twice. Once you have taken CM for 900, move straight to the L. There is no second thousand to add.",
      "Try writing the year 1999 on a fresh line. Split it into 1000, 900, 90 and 9. These become M, CM, XC and IX. The finished inscription is MCMXCIX. A very short version such as MIM might look economical if you read it as “one thousand plus one less than a thousand.” The converter follows standard subtractive groups, which reserve I for a subtraction before V or X.",
      "Zeros in a calendar year create another useful puzzle. In 2004, the hundreds and tens places are both empty. Write two thousands followed immediately by a four. The result is MMIV. To see why this works, compare MMIV with MMXIV. The extra X contributes ten, taking the year from 2004 to 2014. The other letters keep their values when that X appears.",
      "If a plaque is weathered, keep a literal transcription and a separate proposed reading. Suppose the final stroke in MMXVI is faint. Reading MMXV gives 2015, while MMXVI gives 2016. Both are valid inputs. A converter can tell you which number each version represents. A photograph or a second record is needed to decide which inscription was actually carved.",
    ],
    table: {
      caption: "Years read one place at a time",
      headers: ["Year","Thousands","Hundreds","Tens","Ones","Complete numeral"],
      rows: [
        ["1492","M","CD","XC","II","MCDXCII"],
        ["1666","M","DC","LX","VI","MDCLXVI"],
        ["1984","M","CM","LXXX","IV","MCMLXXXIV"],
        ["1999","M","CM","XC","IX","MCMXCIX"],
        ["2004","MM","None","None","IV","MMIV"],
        ["2026","MM","None","XX","VI","MMXXVI"],
      ],
    },
  },
  {
    tools: ["roman-numeral-converter"],
    id: "roman-chapters", title: "Why does a chapter list sort in the wrong order?",
    paragraphs: [
      "A table of contents lists chapters I, II, III, IV, V, VI, VII, VIII, IX and X. A plain alphabetical sort can put IX ahead of V because it compares letters from the left. For a reading list, convert each numeral to an integer, sort on that number, then keep the original label beside it. This also works when a preface has its own run of lowercase Roman page numbers.",
      "Check the sequence across a change of tens. Start at XXXVIII, which is 38. The next number combines thirty with nine to make XXXIX. At forty the three X symbols are replaced by XL. The numeral gets shorter as the number gets larger. Counting the letters would put those pages in the wrong order too.",
      "For a quick practice exercise, write the first page and the last page of a preface that runs from xiv through xxii. Enter the labels separately. They correspond to 14 and 22. The difference is eight, but the reader turns through nine numbered pages when both endpoints count. The same distinction applies when someone assigns chapters IV through IX.",
      "The converter accepts whole numbers from 1 through 3,999. Its largest supported group is MMMCMXCIX. An empty entry cannot stand in for zero. If the source uses a different convention, such as IIII on a clock face, you can preserve that spelling in a transcription and use the standard IV for the numeric lookup.",
    ],
    table: {
      caption: "Counting chapters with both endpoints included",
      headers: ["First chapter","Last chapter","Numeric range","Chapters to read"],
      rows: [
        ["IV","IX","4 through 9","6"],
        ["XIV","XXII","14 through 22","9"],
        ["XXXVIII","XL","38 through 40","3"],
      ],
    },
  },
];
