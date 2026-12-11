import type {Lesson} from './types';

export const measurementLessons: Lesson[] = [
  {
    tools: ["density-calculator", "mass-calculator", "weight-calculator", "conversion-calculator"],
    id: "crate", title: "How much of the reading belongs to the contents?",
    paragraphs: [
      "A packing bench has a scale and a supply of identical boxes. A full box weighs 2.75 kilograms. An empty one weighs 350 grams. The order sheet asks for the mass of the contents and the carrier wants the mass of the complete parcel. Which number should go on each form?",
      "Start by putting both readings in grams. The full box weighs 2,750 grams. Subtract 350 grams of packaging and the contents account for 2,400 grams, or 2.4 kilograms. The packing term for the empty container is tare. If the scale was zeroed with an empty box on it, the reading may already be the net amount. Subtracting the box again would understate the order.",
      "Now suppose the contents fill exactly three liters inside the box. That volume is 0.003 cubic meter. Divide 2.4 kilograms by 0.003 cubic meter and the average density comes to 800 kilograms per cubic meter. The same arithmetic in grams and milliliters gives 2,400 divided by 3,000, or 0.8 gram per milliliter. The two numbers describe the same material.",
      "To check the arithmetic, run the calculation in reverse. Multiply 800 kilograms per cubic meter by 0.003 cubic meter. The volume units cancel and leave 2.4 kilograms. Add back the 0.35 kilogram box and you recover the original 2.75 kilogram reading. That final addition matters when you are estimating a shipping weight.",
      "There is a catch if the product comes in loose pieces. The three liters may include air between the pieces. The result then describes the bulk contents as packed. It cannot tell you the density of the solid material inside an individual piece. If the box is shaken or filled differently, the same mass may occupy a different bulk volume.",
      "For an order of eight boxes, calculate the three totals separately. Eight lots of contents weigh 19.2 kilograms. Eight empty boxes weigh 2.8 kilograms. Put the two totals together and the scale should read about 22 kilograms before adding an outer carton or any extra packing material.",
    ],
    table: {
      caption: "Packing record for a three-liter box",
      headers: ["Quantity","One box","Eight boxes"],
      rows: [
        ["Contents alone","2.40 kg","19.20 kg"],
        ["Empty packaging","0.35 kg","2.80 kg"],
        ["Complete parcels","2.75 kg","22.00 kg"],
        ["Volume occupied by contents","3 L","24 L"],
        ["Average bulk density","800 kg per cubic meter","800 kg per cubic meter"],
      ],
    },
  },
  {
    tools: ["weight-calculator"],
    id: "mixed-weight", title: "How to enter pounds and ounces without losing the ounces",
    paragraphs: [
      "A parcel label reads 5 lb 8 oz. Typing 5.8 into a pounds field is an easy mistake. The digit after a decimal point represents tenths, while each ounce represents one sixteenth of a pound. Eight ounces is half a pound. Enter 5.5 pounds or convert the entire reading to 88 ounces first.",
      "Going the other direction, take a reading of 3.375 pounds. Set aside the three whole pounds. Multiply the remaining 0.375 by 16 to recover six ounces. A useful cross-check is to convert the whole reading to ounces in one step. You should get 54, the same as three groups of 16 plus the six ounces left over.",
      "Use the mass unit marked oz for this calculation. A label marked fl oz describes volume. You cannot convert an eight-fluid-ounce cup to a mass from the volume alone. The cup can hold different quantities of sugar and flour by weight even when filled to the same line.",
      "If a rounded result shows 16 ounces in the leftover part, carry one pound into the whole-number column and write zero ounces. This can happen when the original fractional reading sits just below the next pound. Keep the unrounded mass for totals and convert the final sum to a mixed label only once.",
    ],
    table: {
      caption: "Converting the second part of a parcel label",
      headers: ["Mixed label","Ounces alone","Decimal pounds"],
      rows: [
        ["2 lb 4 oz","36 oz","2.25 lb"],
        ["3 lb 6 oz","54 oz","3.375 lb"],
        ["5 lb 8 oz","88 oz","5.5 lb"],
        ["7 lb 12 oz","124 oz","7.75 lb"],
      ],
    },
  },
  {
    tools: ["molarity-calculator"],
    id: "quantity-units", title: "How to read the units on a concentration problem",
    paragraphs: [
      "Imagine a worksheet with three columns. The first gives a mass in grams, the second gives a molar mass in grams per mole and the third gives the final volume in liters. A fourth column asks for moles per liter. Before entering a number, use the units to decide which operations could produce that last column.",
      "Take a fictional substance with a molar mass of 80 grams per mole. An entry of 20 grams represents a quarter of a mole. That comes from dividing 20 grams by 80 grams per mole. The grams cancel, leaving a count expressed in moles. The intermediate answer is useful because it lets you check the first half of the problem separately.",
      "The volume column reads 500 milliliters. In a field that asks for liters the entry is 0.5. The final quotient is 0.25 mole divided by 0.5 liter, or 0.5 mole per liter. Entering 500 in the liters field would make the result a thousand times smaller. A calculator has no way to recognize that the value on the worksheet was written in a different unit.",
      "Now read a second row with the same 20 grams and the same final volume, but a molar mass of 160 grams per mole. The amount is now one eighth of a mole. Its concentration comes to 0.25 mole per liter. Equal values for grams per liter can correspond to different values for moles per liter because the mass assigned to one mole differs.",
      "To check a completed row, multiply the concentration by the volume in liters. The result should recover the intermediate mole amount. Multiply once more by the molar mass and you should get back to the original grams. If that final check fails, look at the unit labels and the placement of parentheses before changing a number.",
      "The figures here are a dimensional analysis exercise. The volume refers to the entire solution described on the worksheet. A statement giving only the starting liquid volume leaves that final quantity uncertain.",
    ],
    table: {
      caption: "Three fictional worksheet entries",
      headers: ["Mass","Molar mass","Final volume","Amount","Concentration"],
      rows: [
        ["20 g","80 g per mole","0.50 L","0.25 mol","0.50 mol/L"],
        ["20 g","160 g per mole","0.50 L","0.125 mol","0.25 mol/L"],
        ["20 g","80 g per mole","1.00 L","0.25 mol","0.25 mol/L"],
      ],
    },
  },
  {
    tools: ["circle-calculator", "tire-size-calculator"],
    id: "wheel", title: "How far does a wheel travel in one revolution?",
    paragraphs: [
      "A wheel rolls straight ahead without slipping. Mark the point that touches the floor, then roll it until that mark touches the floor again. The distance between the two points equals one circumference. If you know the outside diameter, multiply it by π to estimate that distance. Using the radius in its place cuts the answer in half.",
      "A tire size gives enough information to make a first estimate of the outside diameter. In 205/55R16, the first number gives a nominal section width of 205 millimeters. The second describes a sidewall height equal to 55 percent of that width, or 112.75 millimeters. The final 16 is a wheel diameter in inches. Multiply it by 25.4 to get 406.4 millimeters.",
      "A line across the entire circle passes through a sidewall at the top, the wheel in the middle and a second sidewall at the bottom. Add 112.75 twice to 406.4. The result is 631.9 millimeters. Multiply by π and the theoretical rolling distance is about 1,985 millimeters per turn. A thousand such turns would cover roughly 1.985 kilometers.",
      "Now compare a nominal 225/45R17. The larger wheel contributes 431.8 millimeters, while the two shorter sidewalls contribute 202.5 millimeters together. The outside diameter comes to 634.3 millimeters, only 2.4 millimeters larger. The circumference changes in the same proportion as the diameter because the factor π cancels when you divide the two circumferences.",
      "The model treats the outside shape as a perfect circle. An actual tire deforms under load and its dimensions depend on its construction and condition. A similar calculated circumference cannot establish that a tire fits a particular vehicle or meets its load and speed requirements. For replacement specifications, check the vehicle placard and owner’s manual.",
    ],
    table: {
      caption: "Two nominal circles compared before rounding",
      headers: ["Size","One sidewall","Wheel diameter","Outside diameter","Distance per turn"],
      rows: [
        ["205/55R16","112.75 mm","406.4 mm","631.9 mm","About 1.985 m"],
        ["225/45R17","101.25 mm","431.8 mm","634.3 mm","About 1.993 m"],
      ],
    },
    links: [{"label":"See NHTSA guidance on tire size and replacement","href":"https://www.nhtsa.gov/vehicle-safety/tires"}],
  },
  {
    tools: ["distance-calculator", "pythagorean-theorem-calculator", "slope-calculator", "speed-calculator"],
    id: "map", title: "How far apart are two points on a map?",
    paragraphs: [
      "On a map drawn in miles, a library sits at (2, 3) and a station at (8, 11). Someone looking at the numbers adds the differences and reports a distance of 14 miles. Someone else draws a straight line between the dots and gets ten. Which answer should go into a travel estimate?",
      "First find the horizontal change, eight minus two, or six miles. The vertical change is eleven minus three, or eight miles. A route made entirely of eastbound and northbound streets would cover six plus eight miles if there were a direct connection along both legs. That is where the 14 came from.",
      "The straight line is the hypotenuse of a triangle with legs six and eight. Squaring the two legs gives 36 and 64. Their sum is 100, and the square root of 100 is ten. That is the shortest possible distance on this flat map. A real route might include a detour or a bridge far from either point.",
      "The slope answers another question about the same line. Divide the vertical change by the horizontal change to get eight sixths, or four thirds. Move three miles east along the line and the corresponding point lies four miles north of the start. This locates the midpoint at (5, 7). The distance from either end to that midpoint is five miles.",
      "Reverse the trip as a final check. Both coordinate changes switch signs. The squares stay the same and so does the quotient of the two changes. Distance and slope are unchanged even though the traveler is moving in the opposite direction.",
    ],
    table: {
      caption: "What the same pair of points tells you",
      headers: ["Quantity","Calculation","Interpretation"],
      rows: [
        ["East-west separation","8 minus 2","6 miles"],
        ["North-south separation","11 minus 3","8 miles"],
        ["Direct distance","Square root of 36 plus 64 taken together","10 miles"],
        ["Street route along two legs","6 plus 8","14 miles"],
        ["Slope of the connecting line","8 divided by 6","4 units north for 3 east"],
        ["Midpoint","Average each coordinate separately","(5, 7)"],
      ],
    },
  },
  {
    tools: ["quadratic-formula-calculator"],
    id: "rectangular-garden", title: "A quadratic with two correct roots and only one usable length",
    paragraphs: [
      "A rectangular garden has an area of 84 square feet. Its length exceeds its width by five feet. Call the width x. The length is then x + 5. Multiplying width by length gives x(x + 5) = 84. Expand the product and move the area to the left to get x² + 5x − 84 = 0. Enter 1, 5 and negative 84 as the three coefficients.",
      "Before calculating, try two nearby widths. A width of six gives a length of eleven and an area of 66. A width of eight gives a length of thirteen and an area of 104. A positive solution somewhere between six and eight would fit the story. This rough check is particularly good at catching a lost minus sign on the constant.",
      "The discriminant is 5 squared minus four times one times negative 84. Subtracting a negative term brings the total to 361. Its square root is 19. Add 19 to negative five and divide by two to get seven. Subtract 19 from negative five and divide by two to get negative twelve.",
      "Both numbers pass the equation test. Seven times twelve is 84. Negative twelve times negative seven is also 84. The garden, however, needs positive dimensions. The usable result is a width of seven feet and a length of twelve feet. Reporting both roots without naming the variable would leave the reader wondering whether one root represented the length.",
      "For another check, factor the polynomial as (x − 7)(x + 12). The constant terms multiply to negative 84 and their sum is five. That recovers the original coefficients and explains why the signs in the factors appear reversed compared with the roots. Each factor must become zero at its corresponding solution.",
    ],
    table: {
      caption: "Checking the candidates in the original area problem",
      headers: ["Width used","Length after adding five","Product","Interpretation"],
      rows: [
        ["6 feet","11 feet","66 square feet","Too small"],
        ["7 feet","12 feet","84 square feet","Meets both conditions"],
        ["8 feet","13 feet","104 square feet","Too large"],
        ["Negative 12","Negative 7","84","Valid algebraic root outside the physical problem"],
      ],
    },
  },
  {
    tools: ["dew-point-calculator", "heat-index-calculator", "wind-chill-calculator"],
    id: "hourly-observations", title: "Why two readings from the same weather report can disagree",
    paragraphs: [
      "Open an hourly forecast and look for the air temperature, dew point and a value described as what it feels like outside. There is only one air temperature for the location and hour in that forecast. The other figures answer different questions. Copying the wrong one into a calculator can make two perfectly reasonable reports appear to disagree.",
      "Take a warm afternoon. The air temperature and relative humidity together provide the inputs for a heat index. Dew point describes how far the air would need to cool to reach saturation if its moisture content and pressure stayed the same. On a cold day, the wind chill calculation uses wind speed and air temperature to estimate the cooling effect on exposed skin.",
      "Keep the observation times together. An afternoon high and an early morning humidity reading may both appear on a daily forecast even though the two conditions never occur together. Use the pair from a single hour and station. When comparing a local reading with a weather app, check the time zone and the observation time before looking for a difference in formulas.",
    ],
    table: {
      caption: "Choosing inputs from one hourly observation",
      headers: ["Question","Use these observations","Leave this value out of the inputs"],
      rows: [
        ["When would air reach saturation?","Air temperature and relative humidity","Apparent temperature"],
        ["How does humidity affect apparent heat?","Air temperature and relative humidity","Wind chill"],
        ["How does wind affect apparent cold?","Air temperature and wind speed","The reported feels-like value"],
      ],
    },
    links: [{"label":"National Weather Service guide to dew point and humidity","href":"https://www.weather.gov/arx/why_dewpoint_vs_humidity"}],
  },
  {
    tools: ["dew-point-calculator"],
    id: "cooling-threshold", title: "Will a cold glass collect droplets?",
    paragraphs: [
      "Picture a glass on a table in a room at 25°C with relative humidity of 60%. The estimated dew point is about 16.7°C. If the outside of the glass cools to 12°C, the air right beside that surface can cool below its dew point. Water vapor can condense there. The entire room does not have to cool to 12°C for droplets to appear.",
      "Now keep the room at 25°C and raise the humidity to 80%. The estimated threshold rises to about 21.3°C. A glass at 19°C would be above the first threshold and below the second. That comparison is more useful than asking whether 19°C always counts as cold. The surrounding air sets the threshold.",
      "Try 100% as a check on the units. Under the approximation used here, the dew point should match the air temperature. Use the percentage input as written on the instrument. Entering 0.6 for a 60% reading describes an exceptionally different room.",
    ],
  },
  {
    tools: ["wind-chill-calculator"],
    id: "wind-speed", title: "What changes when the wind doubles?",
    paragraphs: [
      "At an air temperature of 20°F, a 5 mph wind gives a wind chill near 13°F. Increase the wind speed to 10 mph and the estimate falls to about 9°F. At 20 mph the result is around 4°F. The thermometer can still read 20°F in all three cases. Doubling the speed changes the estimate by several degrees each time, with no fixed number of degrees to subtract per mile per hour.",
      "Think about a metal bench beside the weather station. Moving air can help a warmer bench cool toward the surrounding air temperature more quickly. A wind chill of 4°F does not mean the wind alone will cool the bench to 4°F. Use the actual temperature when the question concerns the air around an object.",
      "The National Weather Service model used here requires a temperature no higher than 50°F and a wind speed greater than 3 mph. In calm conditions, substituting an invented minimum wind speed would describe a different observation. For a real outing, check current local warnings and conditions.",
    ],
  },
  {
    tools: ["heat-index-calculator"],
    id: "heat-pairs", title: "How large a difference can afternoon humidity make?",
    paragraphs: [
      "Suppose two shaded locations both report 90°F. The first has 40% relative humidity. The second has 70%. The calculated heat indices are about 91°F and 106°F. A change of thirty percentage points in humidity makes a difference of roughly fifteen degrees in this particular comparison. That relationship varies with air temperature.",
      "The calculation assumes shade and light wind. A pavement in direct sunlight and a shaded yard can feel quite different even if the nearest station supplies the same inputs. The estimate cannot tell you how long an individual can safely work or exercise outdoors. Use local heat alerts and public health guidance for decisions about exposure.",
    ],
  },
  {
    tools: ["ohms-law-calculator", "resistor-calculator", "voltage-drop-calculator"],
    id: "parallel-paths", title: "Check an equivalent resistance by adding the currents",
    paragraphs: [
      "A textbook circuit shows two ideal resistors, 100 ohms and 300 ohms. The drawing labels a potential difference of 12 volts across the pair. Before calculating anything, trace the two ends of each resistor on the diagram. Do the components share both endpoints, or does the same current pass through them in succession?",
      "In the series drawing the resistances add to 400 ohms. Divide 12 volts by 400 ohms to find 0.03 ampere. The voltage across the first resistor is 0.03 times 100, or 3 volts. Across the second it is 9 volts. The drops add to the original 12 volts, a useful check on the decimal place.",
      "In the parallel drawing each branch has the full 12 volts across it. Dividing by 100 gives 0.12 ampere in one branch. Dividing by 300 gives 0.04 ampere in the other. Add the branch currents to get 0.16 ampere. A single ideal resistor drawing that total current at 12 volts would have a resistance of 12 divided by 0.16, or 75 ohms.",
      "Check the parallel result a second way. Multiply 100 by 300 and divide the product by their sum, 400. The result is again 75 ohms. It makes sense that the equivalent value is below 100 ohms. The original 100-ohm path remains in the diagram and a second path carries additional current at the same voltage.",
      "These numbers describe an ideal model on paper. They leave out temperature changes, component tolerances and source resistance. A calculation of equivalent resistance by itself cannot specify a safe physical installation.",
    ],
    table: {
      caption: "Same two ideal resistances in two arrangements",
      headers: ["Quantity","Series drawing","Parallel drawing"],
      rows: [
        ["Equivalent resistance","400 ohms","75 ohms"],
        ["Current through 100 ohms","30 mA","120 mA"],
        ["Current through 300 ohms","30 mA","40 mA"],
        ["Total source current","30 mA","160 mA"],
        ["Total power at 12 volts","0.36 W","1.92 W"],
      ],
    },
  },
  {
    tools: ["tire-size-calculator"],
    id: "nominal-size", title: "Where does the speed estimate come from?",
    paragraphs: [
      "Suppose a display counts wheel revolutions and assumes the original circumference. For the same number of turns, the larger theoretical circle covers slightly more ground. Multiply the displayed speed by the new diameter divided by the old one. With diameters of 634.3 and 631.9 millimeters, an indicated 60 mph corresponds to roughly 60.23 mph in this simplified model. Reversing the order of the sizes reverses the direction of the correction.",
    ],
  },
  {
    tools: ["board-foot-calculator", "fence-calculator", "roofing-calculator", "paint-calculator", "wallpaper-calculator", "mulch-calculator", "stair-calculator"],
    id: "cut-list", title: "Where should the extra material go in the estimate?",
    paragraphs: [
      "A project includes two sections that each need 4.2 units of material. The supplier only sells whole units. If a partial unit left from one section can be used on the next, combine the two requirements first. The total is 8.4 units, so nine cover the job. If each section needs its own stock because the sizes, finish or pattern differ, round each section up separately. That gives five plus five, or ten.",
      "Make a note beside each quantity that caused a round up. An extra unit needed to complete a section is different from a spare set aside for damage or a future repair. If your supplier has already included an allowance in a quoted quantity, ask which loss it covers before adding a second allowance. A short list of cuts or sections often explains a difference between two estimates more clearly than a single percentage.",
    ],
  },
  {
    tools: ["pool-volume-calculator"],
    id: "pond-depth", title: "What if the deep end occupies only part of the pool?",
    paragraphs: [
      "A rectangular pool is 30 feet long and 12 feet wide. The first 20 feet have a flat depth of four feet. The remaining ten feet slope evenly from four feet to eight. The flat portion holds 960 cubic feet. The slope has an average depth of six feet, so that portion contributes 720 cubic feet.",
      "The combined volume is 1,680 cubic feet. Using the simple average of the shallowest and deepest measurements across the whole pool would give 2,160 cubic feet. That shortcut would spread the slope over a section that is actually flat. Divide the correct volume by the 360 square feet of surface to get an equivalent uniform depth of about 4.67 feet.",
    ],
  },
];
