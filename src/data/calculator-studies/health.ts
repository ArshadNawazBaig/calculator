import type {Study} from './types';

export const healthStudies: Record<string, Study> = {
  "anorexic-bmi-calculator": {
    question: "Can a BMI result rule out an eating disorder?",
    answer: "No. An eating disorder can be serious at any body size. A calculator cannot see distress around meals, changes in behavior or what is happening medically. If you are worried about yourself or someone close to you, you can speak with a qualified health professional regardless of the number on the screen.",
    context: "If a number in a health record looks unfamiliar, the first useful check may be as simple as reading the unit printed beside it. These arithmetic examples explain how transcription and rounding can affect a result. They cannot assess a person’s relationship with food or identify a need for care.",
    experiments: [
      {key: "height", values: ["172", "173", "174", "175", "176"]},
      {key: "age", values: ["25", "35", "45", "55", "65"]},
    ],
    connections: ["conversion-calculator", "weight-calculator", "rounding-calculator", "average-calculator", "percent-error-calculator"],
  },
  "army-body-fat-calculator": {
    question: "Why use the recorded measurements for an Army screening comparison?",
    answer: "A ratio has two inputs, and rounding either one can move a result near a boundary. Keep the official measurement record handy. A home measurement and a historical circumference estimate answer different questions. The applicable service procedure determines the official outcome.",
    context: "For a measurement taken with a tape, a small difference can enter the record before the formula is ever used. Start with the required measurement locations and units. Use repeated readings to check consistency only if the applicable instructions call for them, and keep the unrounded figures until the specified step.",
    experiments: [
      {key: "recordedHeightInches", values: ["64", "66", "68", "70", "72"]},
      {key: "recordedAverageWaistInches", values: ["32", "33", "34", "35", "36"]},
    ],
    connections: ["body-type-calculator", "conversion-calculator", "rounding-calculator", "average-calculator", "percent-error-calculator"],
  },
  "bac-calculator": {
    question: "Can this number tell me when I am safe to drive?",
    answer: "No. A model cannot measure impairment or establish a safe departure time. Even the amount poured and the alcohol percentage can be uncertain. The examples explain why estimates vary. If you have been drinking, use a sober ride. Do not use a calculation to make a driving decision.",
    context: "Bottle volume, alcohol percentage and time elapsed are very different quantities. The examples below explain the arithmetic behind units and intervals. A numerical estimate cannot establish sobriety or a safe departure time. Arrange a sober ride if alcohol is involved.",
    experiments: [
      {key: "volume", values: ["150", "250", "330", "355", "500"]},
      {key: "abv", values: ["2", "3", "4", "5", "6"]},
    ],
    connections: ["conversion-calculator", "percent-calculator", "volume-calculator", "time-duration-calculator", "rounding-calculator"],
  },
  "bmi-calculator": {
    question: "Why does a small height error affect adult BMI twice?",
    answer: "Height enters the denominator as a square. If the recorded height is too large, the result shifts downward even when the scale reading is correct. Confirm the measurement units before interpreting a category. BMI is a screening measure and cannot distinguish muscle, fat and other tissue.",
    context: "Several measurements can appear together in a health record. A value in kg/m², a surface area in m² and a percentage describe different quantities. Read the label and the equation beside each one before comparing a result from a clinic with one calculated at home.",
    experiments: [
      {key: "height", values: ["65", "66", "67", "68", "69"]},
      {key: "weight", values: ["150", "155", "160", "165", "170"]},
    ],
    connections: ["overweight-calculator", "body-surface-area-calculator", "body-fat-calculator", "body-type-calculator", "conversion-calculator"],
  },
  "bmr-calculator": {
    question: "Is a resting energy estimate a daily eating target?",
    answer: "No. The estimate describes energy expenditure under resting conditions. An ordinary day also involves movement, digestion and other demands. When two apps disagree, check the underlying equation and the activity adjustment before changing any inputs. A formula cannot observe an individual’s actual energy needs.",
    context: "If a fitness app shows both resting energy and total daily energy, check what the larger number includes. Some estimates already include typical movement. Adding every activity entry again can count the same movement twice. The distinction starts with the period and activity assumption used by each estimate.",
    experiments: [
      {key: "age", values: ["25", "35", "45", "55", "65"]},
      {key: "height", values: ["64", "66", "68", "70", "72"]},
    ],
    connections: ["tdee-calculator", "calorie-calculator", "lean-body-mass-calculator", "calories-burned-calculator", "bmi-calculator"],
  },
  "body-fat-calculator": {
    question: "Why can a tape estimate change without a change on the scale?",
    answer: "The circumference equation compares body measurements taken at specified locations. A different tape angle or tension changes the inputs even if weight is identical. Follow the measurement instructions for the selected method, and avoid treating differences between unrelated equations as evidence of a change in body composition.",
    context: "Two methods can produce different body composition estimates from the same person’s measurements. One may use circumferences while another uses a different combination of inputs. Keep the method name with each entry in a log. A change of method can otherwise look like a change over time.",
    experiments: [
      {key: "waist", values: ["32", "33", "34", "35", "36"]},
      {key: "neck", values: ["14", "14.5", "15", "15.5", "16"]},
    ],
    connections: ["lean-body-mass-calculator", "body-type-calculator", "bmi-calculator", "army-body-fat-calculator", "conversion-calculator"],
  },
  "body-surface-area-calculator": {
    question: "What do the square meters in a body surface estimate describe?",
    answer: "They represent an estimated area derived from measurements. The same units appear in several medical contexts, but a surface area estimate is only one quantity. Check whether a reported value has already been adjusted for size. Medication and clinical calculations need professional verification.",
    context: "The squared unit is a useful clue when checking a calculation. A length entered in the wrong unit changes the number inside the square root. A comparison with a correctly converted measurement can help distinguish a unit error from a difference between equations.",
    experiments: [
      {key: "height", values: ["155", "165", "175", "185", "195"]},
      {key: "weight", values: ["60", "65", "70", "75", "80"]},
    ],
    connections: ["bmi-calculator", "weight-calculator", "conversion-calculator", "root-calculator", "percent-error-calculator"],
  },
  "body-type-calculator": {
    question: "How can two people have the same waist-to-hip ratio?",
    answer: "A ratio preserves proportion while losing information about absolute size. A waist of 72 cm with hips of 90 cm gives the same quotient as 80 cm with 100 cm. A descriptive label cannot determine a person’s health, fitness or the clothing size that will fit.",
    context: "A tape records a length. Combining two lengths into a ratio removes the common unit. Combining those same readings with other measurements in a body composition equation produces a different kind of estimate. Keep the original measurements if you want to understand why two reports differ.",
    experiments: [
      {key: "waist", values: ["72", "76", "80", "84", "88"]},
      {key: "hip", values: ["92", "96", "100", "104", "108"]},
    ],
    connections: ["body-fat-calculator", "army-body-fat-calculator", "bmi-calculator", "conversion-calculator", "rounding-calculator"],
  },
  "calorie-calculator": {
    question: "Why do two people of the same weight get different energy estimates?",
    answer: "An equation can also use height, age and the selected sex input. An activity adjustment then affects the daily result. Keep the resting estimate and the adjusted estimate separate when reviewing a food log. Neither one measures what a specific person must eat on a given day.",
    context: "There are several ways to arrive at an energy estimate. A resting equation uses personal measurements, a daily estimate adds an activity assumption, and a food breakdown allocates energy among nutrients. These are different views of a day. Adding their headline results together would double count large parts of it.",
    experiments: [
      {key: "age", values: ["20", "30", "40", "50", "60"]},
      {key: "weight", values: ["60", "65", "70", "75", "80"]},
    ],
    connections: ["bmr-calculator", "tdee-calculator", "calories-burned-calculator", "macro-calculator", "protein-calculator"],
  },
  "calories-burned-calculator": {
    question: "Does a longer workout always use more energy?",
    answer: "Duration is only one part of the estimate. An activity’s assigned intensity and the person’s weight also enter the equation. Separate active minutes from long breaks. A tracker reporting active calories can disagree with a gross estimate that includes the energy used at rest during that time.",
    context: "For a walk recorded in both a fitness app and a daily activity log, match the distance and elapsed time before comparing calorie estimates. Some estimates include energy you would have used at rest during that same interval. Check the definition of each figure before combining them.",
    experiments: [
      {key: "minutes", values: ["15", "25", "35", "45", "60"]},
      {key: "met", values: ["2", "3", "4", "5", "6"]},
    ],
    connections: ["pace-calculator", "tdee-calculator", "target-heart-rate-calculator", "calorie-calculator", "bmr-calculator"],
  },
  "carbohydrate-calculator": {
    question: "How do carbohydrate grams follow from an energy percentage?",
    answer: "On an illustrative 2,000 calorie label, 50% means 1,000 calories assigned to carbohydrate. At four calories per gram that is 250 grams. The percentage applies to energy, so it cannot be read directly as the percentage of food weight. These examples are arithmetic, not individual dietary prescriptions.",
    context: "A food record in grams and an energy split in percentages can describe the same day. First find the energy assigned to each nutrient. When one percentage rises, another must fall if total energy stays fixed. The gram amounts respond differently because fat supplies more energy per gram.",
    experiments: [
      {key: "calories", values: ["1800", "1900", "2000", "2100", "2200"]},
      {key: "carbs", values: ["40", "45", "50", "55", "60"]},
    ],
    connections: ["macro-calculator", "fat-intake-calculator", "protein-calculator", "calorie-calculator", "percent-calculator"],
  },
  "conception-calculator": {
    question: "Can a calendar identify the exact day conception occurred?",
    answer: "A calendar can suggest a possible interval based on assumed cycle timing. It cannot observe ovulation or fertilization. If cycle lengths vary, compare the dates suggested by shorter and longer cycles to see the uncertainty. The result cannot establish parentage or reliably prevent pregnancy.",
    context: "When comparing two calendar estimates, note which date each one treats as its starting point. A period start, an estimated ovulation date and a clinical due date represent different events. Calculating backward from one estimate can reproduce its assumptions without providing any new evidence of what happened.",
    experiments: [
      {key: "cycle", values: ["26", "27", "28", "29", "30"]},
      {key: "luteal", values: ["12", "13", "14", "15", "16"]},
    ],
    connections: ["ovulation-calculator", "period-calculator", "pregnancy-conception-calculator", "due-date-calculator", "date-calculator"],
  },
  "due-date-calculator": {
    question: "Why can a due date differ from a date on a scan report?",
    answer: "The inputs may be anchored to different events. Menstrual dating starts from the beginning of the last period. A scan can provide an estimate based on measurements taken at the visit. Check the date and source of each estimate and use the timeline agreed with your maternity care team.",
    context: "A due date in a calendar is a reference point for planning. Record the date and method used to obtain it. A calculator starting with a menstrual date can disagree with an estimate based on clinical dating, even if the calendar arithmetic in both is correct.",
    experiments: [
      {key: "cycle", values: ["26", "27", "28", "29", "30"]},
      {key: "date", values: ["2026-06-22", "2026-06-25", "2026-06-28", "2026-07-01", "2026-07-04"]},
    ],
    connections: ["pregnancy-calculator", "pregnancy-conception-calculator", "conception-calculator", "date-calculator", "day-of-the-week-calculator"],
  },
  "fat-intake-calculator": {
    question: "Why does the same energy share produce fewer grams of fat?",
    answer: "The usual calculation assigns nine calories to a gram of fat and four to a gram of carbohydrate or protein. Dividing the same energy allowance by nine produces a smaller mass. Read the serving count on the package before comparing its grams with a full-day illustration.",
    context: "A label may list fat in grams while a daily summary displays a share of total energy. Start by checking how many servings the entry represents. Then compare nutrient amounts for the same quantity of food and use the same energy total for all three percentage shares.",
    experiments: [
      {key: "calories", values: ["1800", "1900", "2000", "2100", "2200"]},
      {key: "fat", values: ["20", "25", "30", "35", "40"]},
    ],
    connections: ["macro-calculator", "carbohydrate-calculator", "protein-calculator", "calorie-calculator", "percent-calculator"],
  },
  "gfr-calculator": {
    question: "What should I check before comparing two eGFR results?",
    answer: "Use the collection dates, laboratory units and equation names on the reports. A creatinine value in micromoles per liter cannot go directly into a field expecting milligrams per deciliter. A single estimate does not diagnose kidney disease. A clinician can review the trend alongside the other findings.",
    context: "A laboratory value can come with a unit, a reference interval and an equation name. Keep those labels with the number, especially if two reports came from different laboratories. Converting a unit can resolve a transcription question. Interpreting a change in kidney function needs clinical context.",
    experiments: [
      {key: "age", values: ["30", "40", "50", "60", "70"]},
      {key: "creatinine", values: ["0.8", "0.9", "1", "1.1", "1.2"]},
    ],
    connections: ["body-surface-area-calculator", "weight-calculator", "conversion-calculator", "rounding-calculator", "percent-error-calculator"],
  },
  "healthy-weight-calculator": {
    question: "Why does a reference interval change with height?",
    answer: "The calculation works backward from an adult screening range and the square of height. Its endpoints come from the selected convention. They are not personalized targets. A clinician can put a measurement in context with medical history, body composition and changes over time.",
    context: "Reference ranges from different equations can have different endpoints even when every measurement is entered accurately. Read the stated population and purpose of each method. A number calculated from height alone leaves out much of the information a health professional uses in an individual assessment.",
    experiments: [
      {key: "height", values: ["155", "165", "175", "185", "195"]},
      {key: "age", values: ["25", "35", "45", "55", "65"]},
    ],
    connections: ["bmi-calculator", "ideal-weight-calculator", "body-surface-area-calculator", "body-type-calculator", "conversion-calculator"],
  },
  "ideal-weight-calculator": {
    question: "Why do the historical formulas disagree at the same height?",
    answer: "Each equation starts with its own reference figure and applies its own adjustment for height. The resulting spread illustrates model choice. Averaging the answers does not discover an individual’s ideal size. Use the comparison to understand the formulas and discuss personal health questions with a qualified clinician.",
    context: "Different formulas labeled ideal weight can give different values for the same height. They reflect the definitions and measurements chosen by their authors. If you are comparing results, identify the method behind each one and avoid treating their average as a personal health target.",
    experiments: [
      {key: "height", values: ["63", "65", "67", "69", "71"]},
      {key: "sex", values: ["female", "male"]},
    ],
    connections: ["healthy-weight-calculator", "bmi-calculator", "body-surface-area-calculator", "lean-body-mass-calculator", "conversion-calculator"],
  },
  "lean-body-mass-calculator": {
    question: "Does lean mass mean muscle mass?",
    answer: "Lean mass in this subtraction model includes much more than muscle. Water, bone and other tissues contribute. The estimate also inherits uncertainty from the body fat percentage. Compare measurements collected under similar conditions before trying to interpret a change.",
    context: "Lean mass is calculated from total mass and a body fat estimate. If the body fat percentage came from another equation, the uncertainty in that calculation carries forward. Keep the original unit, measurement date and method together before using the value in another estimate.",
    experiments: [
      {key: "weight", values: ["60", "65", "70", "75", "80"]},
      {key: "fat", values: ["16", "18", "20", "22", "24"]},
    ],
    connections: ["body-fat-calculator", "bmi-calculator", "bmr-calculator", "body-surface-area-calculator", "weight-calculator"],
  },
  "macro-calculator": {
    question: "Can a set of macro percentages add to 100 while the grams do not?",
    answer: "Yes. The percentages partition energy. Converting each portion into grams uses different factors for fat and for protein or carbohydrate. To check the split, turn grams back into calories and add those values. Small discrepancies can come from rounded serving information.",
    context: "Picture three columns in a food diary. Each has a quantity in grams and an energy contribution. Adding the grams tells you very little about how energy is divided. Convert each entry to the same energy unit before comparing its share of the day’s total.",
    experiments: [
      {key: "calories", values: ["1800", "1900", "2000", "2100", "2200"]},
      {key: "protein", values: ["15", "20", "25", "30", "35"]},
    ],
    connections: ["carbohydrate-calculator", "fat-intake-calculator", "protein-calculator", "calorie-calculator", "tdee-calculator"],
  },
  "one-rep-max-calculator": {
    question: "How reliable is a maximum estimated from a set of repetitions?",
    answer: "An equation extrapolates from the load and completed repetitions. It has no record of technique, fatigue or how much effort remained. Compare like exercises under similar conditions. Treat the output as a training log estimate, never as an instruction to attempt a particular load.",
    context: "A log of estimated strength is easiest to compare when the exercise, repetition count and recording method stay consistent. A percentage change depends on which session you choose as the baseline. An energy estimate for the same session answers a separate question and cannot validate the strength estimate.",
    experiments: [
      {key: "reps", values: ["2", "3", "4", "5", "6"]},
      {key: "weight", values: ["40", "50", "60", "70", "80"]},
    ],
    connections: ["calories-burned-calculator", "rounding-calculator", "percent-calculator", "average-calculator", "percent-error-calculator"],
  },
  "overweight-calculator": {
    question: "What does crossing an adult screening threshold mean?",
    answer: "A category can change after a very small measurement difference near a boundary. Health does not change abruptly at that line. Check the underlying value and measurement quality. A screening category is one piece of information for a conversation about health, not a diagnosis.",
    context: "Several adult screening methods use height or weight, but their results can have different meanings and units. A BMI category alone says little about a person’s body composition, medical history or well-being. If a result raises concerns, a clinician can help interpret it alongside more relevant information.",
    experiments: [
      {key: "height", values: ["165", "170", "175", "180", "185"]},
      {key: "weight", values: ["70", "75", "80", "85", "90"]},
    ],
    connections: ["bmi-calculator", "healthy-weight-calculator", "body-type-calculator", "body-fat-calculator", "body-surface-area-calculator"],
  },
  "ovulation-calculator": {
    question: "Why can a predicted ovulation day move between cycles?",
    answer: "The calculator counts back from an estimated next period. Changing the expected cycle length or the assumed interval after ovulation moves the date. Even a careful calendar cannot confirm what happened in a specific cycle. Avoid using a prediction as a contraceptive method.",
    context: "A calendar program can project a window by counting back from an expected period. If the next period begins on a different date, the original projection may shift too. Keep observed dates and calculated dates separate. Two tools using the same calendar assumptions cannot independently confirm ovulation.",
    experiments: [
      {key: "luteal", values: ["12", "13", "14", "15", "16"]},
      {key: "cycle", values: ["24", "26", "28", "30", "32"]},
    ],
    connections: ["period-calculator", "conception-calculator", "pregnancy-conception-calculator", "due-date-calculator", "date-calculator"],
  },
  "pace-calculator": {
    question: "Which pace describes the whole run?",
    answer: "Divide total time by total distance. Averaging the displayed pace of each segment works only when the segments cover equal distances. Compare moving time with elapsed time if a watch and a race clock disagree. A stop at a crossing can appear in one total and disappear from the other.",
    context: "A runner planning a 10K needs a target time and a pace for each kilometer. A friend arranging a ride also needs the expected start and finish times. Keep any breaks separate from moving pace so both plans agree about when the runner will actually arrive.",
    experiments: [
      {key: "distance", values: ["1", "3", "5", "10", "15"]},
      {key: "minutes", values: ["20", "30", "40", "50", "60"]},
    ],
    connections: ["speed-calculator", "time-duration-calculator", "calories-burned-calculator", "target-heart-rate-calculator", "fuel-cost-calculator"],
  },
  "period-calculator": {
    question: "Which dates belong in a cycle length calculation?",
    answer: "Count from the first day of one period to the first day of the next. The number of days of bleeding describes a different interval. Keep the dates you observed separate from projected dates, especially when a future estimate is based on several repetitions of the same cycle length.",
    context: "Two calendar records can disagree because one counts from the start of bleeding and the other records its end. Mark each observed start first and count the elapsed days between starts. A weekday check can help locate a mistaken date, but a regular calendar pattern cannot confirm a biological event.",
    experiments: [
      {key: "cycle", values: ["25", "27", "29", "31", "33"]},
      {key: "bleeding", values: ["3", "4", "5", "6", "7"]},
    ],
    connections: ["ovulation-calculator", "conception-calculator", "date-calculator", "day-counter", "day-of-the-week-calculator"],
  },
  "pregnancy-calculator": {
    question: "Where does the pregnancy week count start?",
    answer: "The conventional menstrual timeline starts on the first day of the last menstrual period. It can therefore include time before conception. Keep a record of the anchor date used by the care team and the date for which you want to know the week count.",
    experiments: [
      {key: "cycle", values: ["26", "27", "28", "29", "30"]},
      {key: "date", values: ["2026-06-20", "2026-06-24", "2026-06-28", "2026-07-02", "2026-07-06"]},
    ],
    connections: ["due-date-calculator", "pregnancy-conception-calculator", "pregnancy-weight-gain-calculator", "conception-calculator", "date-calculator"],
  },
  "pregnancy-conception-calculator": {
    question: "Why is the estimated conception date later than the start of pregnancy dating?",
    answer: "The gestational calendar and the biological event use different starting points. Working backward from a due date gives an approximate interval that depends on dating assumptions. A calendar cannot identify a specific encounter, establish paternity or replace clinical dating.",
    context: "An estimate worked backward from a due date inherits the assumptions used to assign that date. Comparing it with a calendar estimate can show where two methods differ. It cannot establish the precise day conception occurred or determine parentage. Keep the dating method beside the reported date.",
    experiments: [
      {key: "date", values: ["2026-06-12", "2026-06-19", "2026-06-26", "2026-07-03", "2026-07-10"]},
      {key: "cycle", values: ["25", "27", "29", "31", "33"]},
    ],
    connections: ["due-date-calculator", "pregnancy-calculator", "conception-calculator", "ovulation-calculator", "date-calculator"],
  },
  "pregnancy-weight-gain-calculator": {
    question: "Why do the starting measurements matter on a pregnancy chart?",
    answer: "The pre-pregnancy measurement determines which reference the chart uses. The current measurement is used to calculate change from that starting point. Entering today’s value twice erases the difference. Individual circumstances and the pattern over time matter, so discuss the chart with your maternity care team.",
    context: "A change recorded during pregnancy depends on a starting measurement, a current measurement and the date of each. Keep the same weight unit throughout and check the week recorded by the maternity team. An isolated difference between two dates cannot describe a whole pattern of growth.",
    experiments: [
      {key: "preweight", values: ["63", "64", "65", "66", "67"]},
      {key: "current", values: ["67", "68", "69", "70", "71"]},
    ],
    connections: ["pregnancy-calculator", "due-date-calculator", "date-calculator", "weight-calculator", "body-surface-area-calculator"],
  },
  "protein-calculator": {
    question: "How do you check a protein figure stated per kilogram?",
    answer: "First identify the unit on the scale. A factor in grams per kilogram must be applied to kilograms, even when the original measurement is in pounds. The calculation illustrates the conversion. It cannot choose the appropriate factor for a medical condition or an individual training plan.",
    context: "A protein estimate based on body mass and a protein share based on energy intake can give different gram amounts. Verify the mass unit and time period first. One method starts from a measurement and the other from a chosen energy split. Neither can determine an individual medical nutrition requirement.",
    experiments: [
      {key: "weight", values: ["55", "60", "65", "70", "75"]},
      {key: "factor", values: ["0.8", "0.9", "1", "1.1", "1.2"]},
    ],
    connections: ["macro-calculator", "carbohydrate-calculator", "fat-intake-calculator", "weight-calculator", "calorie-calculator"],
  },
  "target-heart-rate-calculator": {
    question: "Why can two training zone charts show different pulse ranges?",
    answer: "One method applies percentages to an estimated maximum. Another uses the interval between resting and maximum heart rate, then adds the resting value back. Check the method on your watch. An age-based estimate is not a personal safety limit, especially when a condition or medication affects pulse.",
    context: "A training note might contain a pulse reading, an exercise duration and a pace. Each describes a different aspect of the session. If a target range is expressed as a percentage, check what the percentage refers to. An estimated range cannot establish what intensity is medically appropriate for an individual.",
    experiments: [
      {key: "age", values: ["25", "35", "45", "55", "65"]},
      {key: "lower", values: ["40", "45", "50", "55", "60"]},
    ],
    connections: ["pace-calculator", "calories-burned-calculator", "bmr-calculator", "tdee-calculator", "percent-calculator"],
  },
  "tdee-calculator": {
    question: "Is the exercise session already counted in daily expenditure?",
    answer: "The activity factor represents a pattern across days. If that pattern already includes regular training, adding a full workout estimate again can count some activity twice. Compare the assumptions behind the figures before combining them. A daily estimate cannot capture every variation in an individual week.",
    context: "A daily expenditure estimate already includes an assumption about activity. If a tracker adds a separate workout total, check whether that movement was included in the original day. A resting estimate, a workout estimate and a full-day estimate refer to different amounts of time.",
    experiments: [
      {key: "weight", values: ["140", "150", "160", "170", "180"]},
      {key: "age", values: ["25", "35", "45", "55", "65"]},
    ],
    connections: ["bmr-calculator", "calorie-calculator", "calories-burned-calculator", "macro-calculator", "pace-calculator"],
  },
};
