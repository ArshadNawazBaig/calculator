import type {Lesson} from './types';

export const recordsLessons: Lesson[] = [
  {
    tools: ["body-surface-area-calculator", "gfr-calculator"],
    id: "surface-calculation", title: "Where the square meters in a report come from",
    paragraphs: [
      "A form has three entries beside one another. One gives height in centimeters. The second gives weight in kilograms. The third gives area in square meters. It is easy to look at the last entry and assume someone measured an area directly. In a body surface area calculation, an equation estimates that third quantity from the first two.",
      "Take an illustrative height of 180 centimeters and a mass of 80 kilograms. The Mosteller calculation multiplies 180 by 80 to get 14,400. Divide by 3,600 to get four and then take the square root to get 2.00 square meters. If you enter 1.8 in a field labeled centimeters, the height is smaller by a factor of 100. The square root makes the resulting area smaller by a factor of ten. A quick look at the input units can explain that large discrepancy.",
      "The unit m² can also appear in the denominator of a result. For example, a laboratory report may show an estimated filtration rate in mL/min/1.73 m². The 1.73 m² is a reference area used for reporting. It is a different quantity from a personal surface estimate such as the 2.00 m² above.",
      "Keep the value, unit and equation name together when copying information from a report. A clinician or pharmacist can determine which measure applies to a clinical decision. Avoid using a general calculator result to adjust a medication dose.",
    ],
    links: [{"label":"NIDDK guidance on glomerular filtration rate equations","href":"https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations"}],
  },
  {
    tools: ["army-body-fat-calculator", "body-type-calculator", "height-calculator", "body-fat-calculator", "shoe-size-conversion"],
    id: "tape", title: "How to compare measurements recorded in different units",
    paragraphs: [
      "One record says 5 feet 8 inches and another says 5.8 feet. They look nearly interchangeable. The first is 68 inches. The second is 69.6 inches because 0.8 foot is 9.6 inches. A decimal fraction of a foot and a count of extra inches describe different lengths.",
      "When a measurement goes into a ratio, convert both lengths to the same unit before dividing. A ratio of two lengths should stay the same when both are converted from inches to centimeters. If the result changes a great deal, look for a field that was left in its original unit.",
      "For measurements taken on separate days, also record where the tape was placed, the instructions you followed and the rounding used on the original record. Two methods can give different readings even with a perfect conversion. When a particular program requires its own measurement protocol, use the current instructions from that program before comparing results.",
    ],
  },
  {
    tools: ["anorexic-bmi-calculator", "healthy-weight-calculator", "bmi-calculator", "overweight-calculator"],
    id: "screening-scope", title: "What information is missing from an adult BMI result?",
    paragraphs: [
      "Imagine two adults with exactly the same recorded height and weight. The calculation gives them the same BMI. It has no entry for a recent unplanned change in weight, a change in eating habits, a medical condition or a concern someone has about their health. Those details may be the most important part of a conversation with a health professional.",
      "A screening range cannot confirm or rule out an eating disorder. Someone who is worried about food, eating or body image can ask for help at any size. If looking at numerical ranges makes the concern worse, you can skip the calculation and describe what has changed to a qualified health professional. No particular number is required to start that conversation.",
    ],
    links: [{"label":"Read about eating disorders at the National Institute of Mental Health","href":"https://www.nimh.nih.gov/health/topics/eating-disorders"}],
  },
  {
    tools: ["period-calculator", "ovulation-calculator", "conception-calculator"],
    id: "cycles", title: "What should go into the cycle length field?",
    paragraphs: [
      "Suppose a calendar shows a period starting on April 3 and the next one starting on May 1. The elapsed time from the first start to the next is 28 days. April 3 is day one of the first cycle. May 1 is day one of a new cycle. Counting May 1 in both cycles would add an extra day.",
      "If bleeding lasted five days, those five days describe a different field. Changing that entry can move an estimated end date while leaving the next projected start unchanged. Keep actual start dates separate from projected dates when reviewing a calendar. Otherwise a forecast can accidentally become part of the history used for the next forecast.",
      "A date calculated from previous intervals is an estimate. It cannot establish when ovulation occurred or whether pregnancy is possible on a particular day.",
    ],
  },
  {
    tools: ["one-rep-max-calculator"],
    id: "training-notes", title: "Can you compare two estimates from different training sessions?",
    paragraphs: [
      "A training log might record five repetitions with a single weight in one session and eight with a different weight in the next. For a meaningful comparison, keep the exercise, equipment, range of motion, unit of weight and estimation equation together on each line. A bar recorded separately from the plates can explain a large apparent change.",
      "If the two formulas give different answers for the very same set, that difference comes from the equations. It does not show that strength changed between calculations. Treat the estimates as descriptions of the logged sets. They cannot establish a safe weight to attempt.",
    ],
  },
  {
    tools: ["engine-horsepower-calculator", "horsepower-calculator"],
    id: "shaft-speed", title: "Why peak torque and peak power can occur at different speeds",
    paragraphs: [
      "A chart shows 300 pound-feet of torque at 3,000 revolutions per minute. The same chart shows 250 pound-feet at 5,000 revolutions per minute. The first operating point gives roughly 171 mechanical horsepower. The second gives about 238. Although torque has fallen, the increase in rotational speed more than offsets the drop.",
      "Keep both numbers on the same line of the chart. Combining the largest torque with the largest speed would create a third operating point. The original measurements provide no evidence that the engine ever produced that combination. The same caution applies when comparing readings taken at different points in a drivetrain.",
    ],
  },
];
