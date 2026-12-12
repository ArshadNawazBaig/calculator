import {breedWeights} from '@/data/pet-benchmarks';
import descriptions from '@/data/tool-descriptions.json';
import {mode, n, s, type Definition, type Field, type Mode} from './types';

const ref = (title: string, url: string) => ({title, url});
const dogYears = ref('American Kennel Club dog age chart by weight', 'https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/');
const catYears = ref('AAFP feline life stages and age chart', 'https://catvets.com/wp-content/uploads/2024/01/AAFP_LifeStages.pdf');
const breeds = ref('American Kennel Club breed weight chart', 'https://www.akc.org/expert-advice/nutrition/breed-weight-chart/');
const weight = ref('AAHA nutritional assessment guidelines', 'https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/weight-management/nutritionalassessmentguidelines.pdf');
const calories = ref('AAFCO guide to calorie content on food labels', 'https://www.aafco.org/consumers/understanding-pet-food/calories/');
const storage = ref('FDA guidance on storing pet food and treats', 'https://www.fda.gov/animal-veterinary/animal-health-literacy/proper-storage-pet-food-treats');
const costs = ref('ASPCA guide to managing pet expenses', 'https://www.aspca.org/pet-care/general-pet-care/cutting-pet-care-costs');
const travel = ref('ASPCA travel safety tips', 'https://www.aspca.org/pet-care/general-pet-care/travel-safety-tips');
const boarding = ref('AKC boarding kennel checklist', 'https://www.akc.org/expert-advice/health/dog-boarding-tips/');
const insurance = ref('NAIC overview of pet insurance', 'https://content.naic.org/cipr_topics/topic_pet_insurance.htm');
const kit = ref('CDC pet disaster preparedness kit', 'https://www.cdc.gov/healthy-pets/emergency-preparedness/preparedness-kit.html');
const money = (key: string, label: string, value: number) => n(key, label, value, '$', 0, 1e8);
const qty = (key: string, label: string, value: number, unit?: string) => n(key, label, value, unit, 0.01, 1e6);
const count = (key: string, label: string, value: number, max = 1000, min = 1): Field =>
  ({...n(key, label, value, undefined, min, max), step: '1'});
const massUnits = () => s('units', 'Weight unit', [['us', 'Pounds (lb)'], ['metric', 'Kilograms (kg)']]);
const age = (max: number) => [count('years', 'Completed years', 7, max, 0), count('months', 'Additional months', 0, 11, 0)];
const energy = () => ({...qty('target', 'Daily calorie budget', 400, 'kcal'), hint: 'Use a daily target set with your veterinarian. Include all foods and treats.'});
const serving = () => qty('perCup', 'Calories per cup', 360, 'kcal');
const can = () => qty('perCan', 'Calories per can', 90, 'kcal');
const meals = () => count('meals', 'Meals per day', 2, 24);
const bag = () => qty('bag', 'Bag weight', 20, 'lb');
const food = () => qty('daily', 'Food used per day', 8, 'oz');
const priceNote = 'Prices are editable examples. Use an itemized local quote in a single currency.';
const dietNote = 'Use the current food label and an individual feeding plan. Ask your veterinarian before changing a therapeutic diet or feeding a growing, pregnant or nursing pet.';
function pet(name: string, sources: Definition['sources'], modes: Mode[], note: string): Definition {
  const slug = (name + '-calculator') as keyof typeof descriptions;
  return {slug, description: descriptions[slug], sources, modes, notes: [note]};
}

export const petDefinitions: Definition[] = [
  pet('dog-age', [dogYears], [
    mode('age', 'Dog years to human years', 'pet-dog-age', [...age(16), massUnits(),
      {...qty('adult', 'Adult weight', 40, 'kg or lb'), hint: 'Use expected adult size for a young dog. The chart covers ages 1 through 16.'}],
    'Choose the adult weight band, then interpolate between adjacent birthdays for partial years.',
    'The AKC chart uses four size bands. Finflo places exactly 20, 50 and 100 lb in the lighter band at each boundary. Months between birthdays are approximate.'),
  ], 'The comparison describes a broad aging pattern. It cannot estimate remaining lifespan or determine when an individual dog needs a checkup.'),
  pet('cat-age', [catYears], [
    mode('age', 'Cat years to human years', 'pet-cat-age', age(20),
      'Use kitten milestones through age two, then add four human years per cat year after 24.',
      'The first milestones are 1, 3, 6, 12 and 24 months. Finflo interpolates between the chart entries and stops at 20 years.'),
  ], 'A human-age comparison is an illustration. Keep using the cat’s actual birth date for veterinary records and care.'),
  pet('dog-breed-size', [breeds, weight], [
    mode('range', 'Adult dog weight by breed', 'pet-breed', [
      s('breed', 'Dog breed', Object.entries(breedWeights).map(([id, [name]]) => [id, name]), 'lab'),
      massUnits(), qty('current', 'Current weight', 42, 'kg or lb')],
    'Reference midpoint = (lower breed weight + upper breed weight) ÷ 2.',
    'Compare a current reading with the published adult range for the selected breed. The midpoint is the center of two endpoints, independent of age and current weight.'),
  ], 'The adult range is a reference for planning. A veterinarian can assess individual growth and body condition, particularly for puppies and mixed breeds.'),
  pet('pet-weight-change', [weight], [
    mode('trend', 'Weight change over time', 'pet-weight', [massUnits(), qty('before', 'Earlier weight', 24, 'kg or lb'),
      qty('after', 'Latest weight', 23, 'kg or lb'), count('days', 'Days between weigh-ins', 28, 36500)],
    'Percentage change = (latest − earlier) ÷ earlier × 100. Weekly change = difference × 7 ÷ days.',
    'Both weights must be in the same unit. The weekly figure averages the change over the measured period.'),
  ], 'Unexpected changes in weight deserve a veterinary assessment. This record does not set a safe weight-loss rate.'),
  pet('pet-food-cost', [calories, storage, costs], [
    mode('weight', 'Dry food by weight', 'pet-food-cost', [food(), bag(), money('price', 'Price per bag', 48)],
      'Daily cost = daily ounces × bag price ÷ (bag pounds × 16).',
      'Enter the combined daily amount if pets share a bag. A 30-day estimate and a 365-day total use the unrounded daily cost.'),
    mode('cups', 'Dry food by the cup', 'pet-food-cups', [qty('cups', 'Cups per day', 2), qty('grams', 'Grams per cup', 100, 'g'), bag(), money('price', 'Price per bag', 48)],
      'Daily cost = cups × grams per cup × bag price ÷ (pounds × 453.59237).',
      'Use the grams per level cup of this recipe. A cup measures volume and different foods can have different weights.'),
    mode('cans', 'Cans or pouches', 'pet-food-cans', [qty('cans', 'Cans or pouches per day', 2.5), count('pack', 'Containers per case', 24), money('price', 'Price per case', 36)],
      'Daily cost = containers per day × case price ÷ containers per case.',
      'Include fractions of a container when portions carry over safely. Count any discarded food in the amount used each day.'),
  ], priceNote),
  pet('pet-food-portion', [calories, weight], [
    mode('dry', 'Dry food per meal', 'pet-portion', [energy(), n('other', 'Calories from other foods', 40, 'kcal', 0, 1e6), serving(), meals()],
      'Cups per meal = (daily budget − other calories) ÷ calories per cup ÷ meals.',
      'Subtract treats and any other food once for the whole day. The remaining calories are split evenly across meals.'),
    mode('wet', 'Wet food per meal', 'pet-wet-portion', [energy(), n('other', 'Calories from other foods', 40, 'kcal', 0, 1e6), can(), meals()],
      'Cans per meal = (daily budget − other calories) ÷ calories per can ÷ meals.',
      'Use the calories for one entire container. A fraction of a can is a portion of that specific can size.'),
  ], dietNote),
  pet('mixed-feeding', [calories, weight], [
    mode('split', 'Wet and dry food portions', 'pet-mixed', [
      {...energy(), label: 'Daily calories for these two foods', hint: 'Use the remaining calorie allowance after treats and other food.'},
      n('wet', 'Wet food share of calories', 45, '%', 0, 100), can(), serving(), meals()],
    'Wet calories = food budget × wet percentage ÷ 100. Dry calories = food budget − wet calories.',
    'Divide each share by the energy per can or cup. Use equally sized meals or work from the daily totals.'),
  ], dietNote),
  pet('pet-treat-calorie', [
    ref('WSAVA guidance on treats for dogs', 'https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf'),
    ref('WSAVA guidance on treats for cats', 'https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-cat-v2.pdf'),
  ], [
    mode('treats', 'Daily treat allowance', 'pet-treat', [energy(), n('share', 'Treat calorie ceiling', 10, '%', 0, 10),
      qty('piece', 'Calories per treat', 7, 'kcal'), n('used', 'Treat calories already given', 5, 'kcal', 0, 1e6)],
    'Whole treats remaining = round down the remaining treat calories ÷ calories per piece.',
    'The selected ceiling cannot exceed 10% of the daily calorie budget. Count extras from everyone in the household. There is no need to use the full allowance.'),
  ], dietNote),
  pet('dog-food-bag', [storage, calories], [
    mode('supply', 'Bag duration and reorder timing', 'pet-bag', [bag(), food(), count('lead', 'Delivery time in days', 3, 365, 0), count('buffer', 'Extra days of supply', 2, 365, 0)],
      'Full days = round down (pounds × 16 ÷ ounces per day). Reorder after full days − delivery time − buffer.',
      'Count complete daily portions from the current supply. If delivery time plus your buffer reaches or exceeds the days left, reorder now.'),
  ], 'Use the remaining net weight for an open bag. Storage conditions and the manufacturer’s use-by advice can limit how long a bag stays suitable.'),
  pet('cat-litter-cost', [ref('ASPCA cat care and litter box maintenance', 'https://www.aspca.org/pet-care/cat-care/general-cat-care')], [
    mode('litter', 'Litter purchases and usage', 'pet-litter', [count('boxes', 'Litter boxes', 2, 100), qty('weekly', 'Weekly use per box', 5, 'lb'),
      qty('size', 'Weight per package', 20, 'lb'), money('price', 'Price per package', 18), count('weeks', 'Weeks to cover', 4, 520)],
    'Pounds used = boxes × weekly pounds per box × weeks. Round up to whole packages for the shopping bill.',
    'Include top-ups and full changes in the weekly average. Unused pounds carry over to the next shopping period.'),
  ], priceNote),

  pet('dog-walking-cost', [costs], [
    mode('walks', 'Weekly and annual walking costs', 'pet-walk', [money('rate', 'Base price per walk', 22), count('dogs', 'Dogs on each walk', 2, 50),
      money('extra', 'Charge per additional dog', 5), count('visits', 'Walks per week', 5, 70), count('weeks', 'Paid weeks per year', 48, 52)],
    'Visit cost = base price + extra dog charge × (dogs − 1). Annual cost = visit cost × weekly walks × paid weeks.',
    'The first dog is included in the base fee. The monthly average spreads the year’s bookings over twelve months.'),
  ], priceNote),
  pet('pet-boarding-cost', [boarding], [
    mode('stay', 'Overnight boarding bill', 'pet-board', [count('nights', 'Billable nights', 5, 365), money('nightly', 'Nightly rate for the booking', 55),
      count('peak', 'Nights with a surcharge', 2, 365, 0), money('surcharge', 'Extra per peak night', 10),
      money('extras', 'One-time fees', 15), money('prepaid', 'Deposit credited to the stay', 50)],
    'Total = nightly rate × nights + peak surcharge × peak nights + fees. Subtract the credited deposit for the balance.',
    'Use a combined nightly rate for pets on one booking. Count peak nights within the stay and enter a pickup fee only if the facility charges one.'),
  ], priceNote),
  pet('dog-daycare-cost', [ref('AKC guide to choosing a dog daycare', 'https://www.akc.org/expert-advice/advice/choosing-a-doggy-daycare/')], [
    mode('passes', 'Day passes or a package', 'pet-daycare', [count('visits', 'Planned daycare days', 12, 365),
      money('single', 'Single day price', 35), count('pack', 'Days per package', 10, 365), money('bundle', 'Package price', 290)],
    'Compare single days, whole packages plus singles, and an extra package that covers the last few days.',
    'Pick the lowest cash cost for visits before the passes expire. Ties favor fewer packages. Leftover visits are valued at zero.'),
  ], priceNote),
  pet('dog-grooming-cost', [ref('AKC guide to professional dog grooming', 'https://www.akc.org/expert-advice/health/why-its-worth-having-your-dog-groomed-professionally/')], [
    mode('appointments', 'Grooming schedule and budget', 'pet-groom', [money('service', 'Base grooming price', 65), money('addons', 'Add-ons per appointment', 10),
      n('tip', 'Optional tip', 0, '%', 0, 100), count('interval', 'Weeks between visits', 6, 104), count('first', 'Weeks until first visit', 0, 104, 0)],
    'Count appointments in weeks 0 through 51, starting at the first visit and repeating at the selected interval.',
    'A visit exactly 52 weeks away belongs to the next period. The tip applies to the base service and add-ons together.'),
  ], priceNote),
  pet('pet-insurance', [insurance], [
    mode('claim', 'Insurance reimbursement', 'pet-claim', [money('bill', 'Total veterinary bill', 1200), money('excluded', 'Charges outside coverage', 100),
      money('deductible', 'Deductible still owed', 250), n('rate', 'Reimbursement rate', 80, '%', 0, 100),
      money('limit', 'Remaining payout limit', 5000)],
    'Payout = smaller of the remaining limit and (eligible charges after the deductible × reimbursement rate).',
    'This model applies the deductible first and caps the insurer payment. For unlimited benefits, enter a limit at least as high as the bill.'),
  ], 'Review exclusions, waiting periods, deductible order and the insurer’s allowed charges. Only your insurer can determine an actual claim. Premiums are separate.'),
  pet('pet-emergency-fund', [ref('CFPB emergency savings guide', 'https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/'), insurance], [
    mode('reserve', 'Savings for an unexpected bill', 'pet-fund', [money('goal', 'Upfront cash target', 2400), money('balance', 'Already saved', 600),
      count('months', 'Months to save', 12, 600), money('monthly', 'Planned monthly deposit', 100)],
    'Remaining target = upfront amount − current balance, with a minimum of zero. Divide by months and round up to cents.',
    'Compare the amount needed per month with your own deposit plan. The balance earns no interest and no insurance payment arrives before the bill.'),
  ], 'The figures illustrate a saving strategy. Ask your clinic about payment timing and your insurance provider about direct payments.'),
  pet('pet-ownership-cost', [costs], [
    mode('budget', 'First year and ongoing costs', 'pet-budget', [money('initial', 'Adoption and initial setup', 450), money('food', 'Monthly food and treats', 55),
      money('care', 'Monthly supplies and care', 45), money('premium', 'Monthly insurance premium', 30),
      money('annual', 'Yearly routine expenses', 300), count('years', 'Years to budget', 5, 50)],
    'Yearly recurring cost = 12 × monthly items + yearly expenses. Add setup once to the total across all years.',
    'Use today’s prices. Include scheduled services in either the monthly or annual field. Choose the planning period yourself.'),
  ], 'Exclude any emergency savings transfer from routine spending. Future prices, medical needs and lifespan are uncertain.'),
  pet('dog-crate-size', [ref('IATA travel container measurements for one animal', 'https://www.iata.org/en/programs/cargo/live-animals/pets?tab=2'), travel], [
    mode('space', 'Internal travel crate dimensions', 'pet-crate', [
      s('units', 'Measurement unit', [['us', 'Inches'], ['metric', 'Centimeters']]),
      qty('length', 'Nose to base of tail', 28, 'cm or inches'), qty('elbow', 'Floor to elbow', 10, 'cm or inches'),
      qty('width', 'Widest body measurement', 9, 'cm or inches'), qty('standing', 'Floor to top of head or ears', 23, 'cm or inches'),
      n('bedding', 'Bedding thickness', 1, 'cm or inches', 0, 100),
      s('snub', 'Snub-nosed breed', [['no', 'No'], ['yes', 'Yes, allow 10% extra']])],
    'Internal length = body length + half the elbow height. Width = twice the widest point. Height = standing height + bedding.',
    'For one dog, use the higher of ear tips and head. The optional adjustment adds 10% to each dimension before rounding up to the next whole unit.'),
  ], 'Check the carrier’s internal dimensions and confirm route and breed restrictions with the airline. The calculation cannot certify fitness to fly or carrier acceptance.'),
  pet('pet-travel-cost', [travel], [
    mode('trip', 'Pet fees for a trip', 'pet-travel', [count('pets', 'Pets traveling', 1, 20), count('legs', 'Paid travel legs per pet', 2, 100, 0),
      money('fare', 'Fee per pet per leg', 125), count('nights', 'Hotel nights', 3, 365, 0), money('nightly', 'Nightly pet fee per room', 25),
      money('extras', 'Other pet expenses for the trip', 40)],
    'Extra trip cost = pets × paid legs × fee per pet + nights × pet fee per room + one-time expenses.',
    'Use the number of charges on the booking. Hotel fees in this example apply once per room per night regardless of the number of pets.'),
  ], 'Enter confirmed charges from each provider. Check carrier, health document, accommodation and destination rules before booking.'),
  pet('pet-rent', [ref('Humane World for Animals guide for renters with pets', 'https://www.humaneworld.org/en/resources/tenant-information-renters-pets')], [
    mode('lease', 'Pet rent, fees and deposits', 'pet-rent', [count('pets', 'Pets charged rent', 2, 100), money('rent', 'Monthly rent per pet', 25),
      count('months', 'Months in lease', 12, 120), money('fee', 'One-time household pet fee', 200), money('deposit', 'Refundable household deposit', 300)],
    'Recurring rent = monthly price × pets × months. Add the household fee once. Show the refundable deposit separately.',
    'Move-in cash includes the first month of pet rent, the fee and the deposit. The lease cost assumes the deposit is returned in full.'),
  ], 'Use the written terms that apply to your home. Local rules vary and assistance animals may have different protections.'),
  pet('pet-emergency-kit', [kit, storage], [
    mode('supplies', 'Emergency food and water supplies', 'pet-kit', [
      count('days', 'Days of supplies', 14, 365), qty('food', 'Household food per day', 8, 'oz'),
      {...qty('water', 'Household water per day', 48, 'US fl oz'), hint: 'Enter a supply amount for all pets, including extra water for care. This is a packing example.'},
      n('stock', 'Food already packed', 2, 'lb', 0, 1e6), n('stored', 'Water already packed', 1, 'US gal', 0, 1e6)],
    'Food in pounds = daily ounces × days ÷ 16. Water in US gallons = daily fluid ounces × days ÷ 128.',
    'Subtract usable stock from each total separately. Round up water only when counting whole gallon containers.'),
  ], 'This is a supply checklist. Enter your pets’ actual needs with an appropriate reserve. Never use the example quantities to ration water or determine a feeding amount.'),
];
