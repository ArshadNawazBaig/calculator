export const healthSuite = [
  {slug: 'bmi-calculator', title: 'BMI', question: 'How does my weight compare with my height?'},
  {slug: 'bmr-calculator', title: 'BMR', question: 'How much energy would my body use at rest?'},
  {slug: 'tdee-calculator', title: 'TDEE', question: 'How does activity change my estimated daily energy use?'},
  {slug: 'body-fat-calculator', title: 'Body fat', question: 'What can tape measurements estimate about body composition?'},
  {slug: 'ideal-weight-calculator', title: 'Ideal weight', question: 'How do four historical height-based formulas compare?'},
];

export const healthSuiteSlugs = new Set(healthSuite.map(tool => tool.slug));
