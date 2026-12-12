// Weight ranges in pounds for breeds with numeric, combined-sex ranges in the AKC
// breed weight chart. Exclude upper-only limits and size varieties without a range.
export const breedWeights = {
  akita: ['Akita', 70, 130],
  malamute: ['Alaskan Malamute', 75, 85],
  cattle: ['Australian Cattle Dog', 35, 50],
  australian: ['Australian Shepherd', 40, 65],
  basset: ['Basset Hound', 40, 65],
  bernese: ['Bernese Mountain Dog', 70, 115],
  bichon: ['Bichon Frise', 12, 18],
  border: ['Border Collie', 30, 55],
  boston: ['Boston Terrier', 12, 25],
  brittany: ['Brittany', 30, 40],
  bulldog: ['Bulldog', 40, 50],
  cavalier: ['Cavalier King Charles Spaniel', 13, 18],
  cocker: ['Cocker Spaniel', 20, 30],
  collie: ['Collie', 50, 75],
  dalmatian: ['Dalmatian', 45, 70],
  doberman: ['Doberman Pinscher', 60, 100],
  englishCocker: ['English Cocker Spaniel', 26, 34],
  german: ['German Shepherd Dog', 50, 90],
  golden: ['Golden Retriever', 55, 75],
  dane: ['Great Dane', 110, 175],
  greyhound: ['Greyhound', 60, 70],
  havanese: ['Havanese', 7, 13],
  italian: ['Italian Greyhound', 7, 14],
  lab: ['Labrador Retriever', 55, 80],
  schnauzer: ['Miniature Schnauzer', 11, 20],
} as const;

// AKC dog age chart at each birthday, years 1–16. The chart overlaps at
// 100 lb. Keep 100 in the large group and use giant above that point.
export const dogAgeBands = [
  {name: 'Small', max: 20, years: [15,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80]},
  {name: 'Medium', max: 50, years: [15,24,28,32,36,42,47,51,56,60,65,69,74,78,83,87]},
  {name: 'Large', max: 100, years: [15,24,28,32,36,45,50,55,61,66,72,77,82,88,93,99]},
  {name: 'Giant', max: Infinity, years: [12,22,31,38,45,49,56,64,71,79,86,93,100,107,114,121]},
];

