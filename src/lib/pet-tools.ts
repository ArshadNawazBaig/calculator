const path = '/calculators/everyday/pet-care';

export const petDirectory = {
  path,
  name: 'Pet care',
  title: 'Pet Care Calculators for Dogs and Cats',
  firstAid: path + '#first-aid',
} as const;

export const petCategory = {
  id: 'pets',
  name: petDirectory.name,
  href: petDirectory.path,
  icon: 'pets',
  description: 'Compare dog and cat ages, plan meals and budget for pet care.',
  links: [
    {name: 'Dog Age Calculator', slug: 'dog-age-calculator'},
    {name: 'Cat Age Calculator', slug: 'cat-age-calculator'},
  ],
} as const;
