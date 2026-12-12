import type {Study} from './types';

export const petStudies: Record<string, Study> = {
  "dog-age-calculator": {
    question: "Why does a seven-year-old dog have more than one human age?",
    answer: "A 15 lb dog at seven maps to about 44 human years. A 75 lb dog of the same age maps to 50. Use the dog’s usual adult size to choose the column, then read across from the last birthday.",
    context: "Two littermates turn eight on the same day. One weighed 49 lb at the last visit and the other 51 lb. Check both results before attaching significance to the gap. A chart has to draw a boundary somewhere, even when actual dogs differ by very little.",
    experiments: [
      {key: "years", values: ["5", "7", "9", "11", "13"]},
      {key: "adult", values: ["15", "35", "60", "85", "120"]},
    ],
    connections: ["dog-breed-size-calculator", "cat-age-calculator", "pet-weight-change-calculator", "dog-crate-size-calculator", "dog-grooming-cost-calculator"],
  },
  "cat-age-calculator": {
    question: "How old is a two-year-old cat in human years?",
    answer: "The feline age chart puts a cat’s second birthday near 24 human years. The first year accounts for roughly 15 of those years. The next adds nine, and each full year after that adds about four.",
    context: "A shelter estimates that a kitten is somewhere between three and six months old. Keep both dates in the record. The difference looks much bigger in human years than it does on the calendar because the kitten milestones are close together.",
    experiments: [
      {key: "years", values: ["1", "2", "4", "8", "15"]},
      {key: "months", values: ["0", "2", "5", "8", "11"]},
    ],
    connections: ["dog-age-calculator", "pet-weight-change-calculator", "cat-litter-cost-calculator", "mixed-feeding-calculator", "pet-food-portion-calculator"],
  },
  "dog-breed-size-calculator": {
    question: "How big might my dog get as an adult?",
    answer: "Start with the adult range for a known breed. For a Labrador Retriever, the chart spans 55 to 80 lb. It offers two useful numbers for planning. An individual puppy can finish outside that interval, and a midpoint cannot predict a final weight.",
    context: "A foster home has a 42 lb Labrador puppy and wants to order equipment. Try the low and high ends of the reference range against the equipment limits. If a decision changes across that interval, wait for a measurement or choose adjustable equipment.",
    experiments: [
      {key: "breed", values: ["havanese", "cocker", "border", "lab", "dane"]},
      {key: "current", values: ["10", "25", "40", "65", "80"]},
    ],
    connections: ["dog-age-calculator", "pet-weight-change-calculator", "dog-crate-size-calculator", "pet-travel-cost-calculator", "pet-ownership-cost-calculator"],
  },
  "pet-weight-change-calculator": {
    question: "What percentage of my pet’s starting weight has changed?",
    answer: "Subtract the first weight from the second. Divide by the first weight and multiply by 100. A change from 24 to 23 lb is a decrease of about 4.17%. The number of days affects the weekly pace, while the total percentage stays the same.",
    context: "A scale in the lobby displays pounds and the veterinary record shows kilograms. Convert one reading before comparing them. It also helps to know whether someone weighed the pet in a carrier and then subtracted its empty weight.",
    experiments: [
      {key: "after", values: ["21", "22", "23", "24", "25"]},
      {key: "days", values: ["7", "14", "21", "28", "35"]},
    ],
    connections: ["dog-breed-size-calculator", "dog-age-calculator", "cat-age-calculator", "pet-food-portion-calculator", "pet-treat-calorie-calculator"],
  },
  "pet-food-cost-calculator": {
    question: "How much does it cost to feed a pet each day?",
    answer: "Divide the package price by the amount it contains, then multiply by the amount used in one day. An eight-ounce daily portion from a 20 lb bag priced at $48 costs $1.20. Multiply that by 30 for a $36 food budget.",
    context: "A family buys a large bag on the last day of one month and opens it the next morning. The card statement records the whole purchase at once. A feeding budget assigns a small part of that cost to every day the food is used.",
    experiments: [
      {key: "daily", values: ["4", "6", "8", "10", "12"]},
      {key: "price", values: ["30", "40", "48", "55", "65"]},
    ],
    connections: ["dog-food-bag-calculator", "pet-food-portion-calculator", "mixed-feeding-calculator", "cat-litter-cost-calculator", "pet-ownership-cost-calculator"],
  },
  "pet-food-portion-calculator": {
    question: "How many cups of food go in each bowl?",
    answer: "Subtract calories supplied by other foods from the daily target your veterinarian provided. Divide the remaining calories by the label’s calories per cup and then by the number of meals. Switch to the wet food calculation if your label lists calories per can.",
    context: "One person prepares breakfast and a second person fills the evening bowl. A note giving only a cup amount is easy to misread. Label one line with the daily total and a second with the amount for each meal.",
    experiments: [
      {key: "target", values: ["220", "300", "400", "540", "680"]},
      {key: "perCup", values: ["300", "330", "360", "390", "420"]},
    ],
    connections: ["mixed-feeding-calculator", "pet-treat-calorie-calculator", "pet-food-cost-calculator", "dog-food-bag-calculator", "pet-weight-change-calculator"],
  },
  "mixed-feeding-calculator": {
    question: "How do I divide calories between wet and dry food?",
    answer: "Pick a percentage of the available calories for wet food. Divide that share by calories per can. Divide the calories left over by calories per cup of kibble. Equal calorie shares can occupy very different amounts of space in the bowl.",
    context: "The household currently opens two cans a day and keeps dry food in a measured container. Before comparing prices, find out what portion of the day’s energy those cans actually provide. Use the same daily calorie budget in each comparison.",
    experiments: [
      {key: "wet", values: ["10", "25", "45", "60", "80"]},
      {key: "target", values: ["180", "240", "360", "400", "540"]},
    ],
    connections: ["pet-food-portion-calculator", "pet-food-cost-calculator", "pet-treat-calorie-calculator", "dog-food-bag-calculator", "pet-weight-change-calculator"],
  },
  "pet-treat-calorie-calculator": {
    question: "How many treats are left after a training session?",
    answer: "Count calories from treats already given, subtract them from the agreed daily ceiling and divide the remainder by calories per piece. Round down for whole pieces. WSAVA’s general guidance limits treats to at most 10% of a dog or cat’s daily calories.",
    context: "A trainer uses small rewards in the morning. Later a family member offers a chew with a much higher calorie count. Recording pieces alone makes those two extras look alike. A shared calorie tally makes their different sizes visible.",
    experiments: [
      {key: "piece", values: ["2", "4", "5", "7", "10"]},
      {key: "used", values: ["0", "5", "10", "15", "20"]},
    ],
    connections: ["pet-food-portion-calculator", "mixed-feeding-calculator", "pet-weight-change-calculator", "pet-food-cost-calculator", "dog-walking-cost-calculator"],
  },
  "dog-food-bag-calculator": {
    question: "How many days will a bag of dog food last?",
    answer: "Multiply the bag weight in pounds by 16 and divide by daily use in ounces. A 20 lb bag used at eight ounces per day covers 40 full days. Subtract delivery time and your desired reserve to find the reorder point.",
    context: "A delivery normally takes three days, but the next shipment overlaps a holiday. Changing the lead time moves the ordering reminder without changing the number of meals in storage. Run the longer delivery estimate before leaving home.",
    experiments: [
      {key: "bag", values: ["5", "10", "15", "20", "25"]},
      {key: "daily", values: ["4", "6", "8", "10", "12"]},
    ],
    connections: ["pet-food-cost-calculator", "pet-emergency-kit-calculator", "pet-food-portion-calculator", "mixed-feeding-calculator", "pet-travel-cost-calculator"],
  },
  "cat-litter-cost-calculator": {
    question: "How many packages of litter should I buy this month?",
    answer: "Multiply weekly use per box by the number of boxes and the number of weeks. Divide by the package weight and round up. Two boxes using five pounds apiece each week require 40 lb over four weeks, or two 20 lb packages.",
    context: "Two boxes in the same home need very different amounts of litter. Track the full household total for several weeks and divide by the number of boxes to enter a meaningful average. Include refills after cleaning as well as daily top-ups.",
    experiments: [
      {key: "boxes", values: ["1", "2", "3", "4", "5"]},
      {key: "weekly", values: ["2", "3", "4", "5", "6"]},
    ],
    connections: ["pet-ownership-cost-calculator", "pet-food-cost-calculator", "cat-age-calculator", "pet-emergency-kit-calculator", "pet-rent-calculator"],
  },
  "dog-walking-cost-calculator": {
    question: "What does a dog walker cost in an ordinary month?",
    answer: "Add the charge for each extra dog to the base visit price. Multiply by paid visits and weeks to get a yearly cost, then divide by twelve. For two dogs sharing five $27 walks a week over 48 weeks, the monthly average is $540.",
    context: "A walker invoices every Friday. Some months have five Fridays, while a family trip removes two full weeks in summer. Compare the annual commitment to the available budget and use actual visit dates to check the next invoice.",
    experiments: [
      {key: "visits", values: ["2", "3", "4", "5", "6"]},
      {key: "dogs", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["dog-daycare-cost-calculator", "pet-boarding-cost-calculator", "dog-grooming-cost-calculator", "pet-ownership-cost-calculator", "pet-travel-cost-calculator"],
  },
  "pet-boarding-cost-calculator": {
    question: "How much will I still owe when I collect my pet?",
    answer: "Add overnight charges, the premium for affected nights and one-time fees. Subtract only the deposit the facility credits toward the invoice. The total stay cost still includes that earlier payment.",
    context: "A reservation starts on Friday afternoon and ends on Monday morning. The pet visits the kennel on four calendar dates but spends three nights there. If Monday pickup runs late, a daycare charge could appear separately.",
    experiments: [
      {key: "nights", values: ["2", "3", "5", "7", "10"]},
      {key: "nightly", values: ["40", "50", "55", "65", "80"]},
    ],
    connections: ["pet-travel-cost-calculator", "dog-daycare-cost-calculator", "dog-walking-cost-calculator", "pet-emergency-kit-calculator", "pet-ownership-cost-calculator"],
  },
  "dog-daycare-cost-calculator": {
    question: "When is a dog daycare package cheaper than single visits?",
    answer: "Compare the price of a bundle against the days you can actually attend. At $35 per single day, eight visits cost $280 and nine cost $315. A $290 ten-day pass starts saving money on the ninth visit, even if the last credit expires.",
    context: "A work schedule changes each week. Put only confirmed daycare dates on the calendar first. Then add the two dates that might happen. The two totals tell you whether the package relies on visits you may never use.",
    experiments: [
      {key: "visits", values: ["4", "8", "9", "12", "19"]},
      {key: "bundle", values: ["240", "270", "290", "320", "360"]},
    ],
    connections: ["dog-walking-cost-calculator", "pet-boarding-cost-calculator", "dog-grooming-cost-calculator", "pet-ownership-cost-calculator", "pet-rent-calculator"],
  },
  "dog-grooming-cost-calculator": {
    question: "How often will I actually pay the groomer this year?",
    answer: "Start with the number of weeks until the next visit. Count each appointment before week 52. A six-week schedule starting today includes nine visits, while starting five weeks from now includes eight. Multiply by the full price of a visit.",
    context: "A grooming shop quotes one rate for a regular visit and a separate amount for an occasional service. Start with the repeating service only. Then price the less frequent work separately so it does not appear on every appointment.",
    experiments: [
      {key: "interval", values: ["4", "5", "6", "8", "10"]},
      {key: "service", values: ["45", "55", "65", "75", "85"]},
    ],
    connections: ["dog-walking-cost-calculator", "dog-daycare-cost-calculator", "pet-ownership-cost-calculator", "pet-boarding-cost-calculator", "dog-breed-size-calculator"],
  },
  "pet-insurance-calculator": {
    question: "How much will pet insurance reimburse on a vet bill?",
    answer: "For a deductible-first policy, start with eligible charges, subtract the remaining deductible and apply the reimbursement percentage. Then check the remaining payout limit. The amount you pay is the full bill less the actual benefit.",
    context: "Two visits happen before the policy renews. The first uses some of the deductible and possibly part of the benefit limit. Carry the remaining amounts from the claim statement into the second calculation, even if both invoices have the same total.",
    experiments: [
      {key: "bill", values: ["500", "750", "1200", "1800", "2500"]},
      {key: "rate", values: ["50", "60", "70", "80", "90"]},
    ],
    connections: ["pet-emergency-fund-calculator", "pet-ownership-cost-calculator", "pet-boarding-cost-calculator", "pet-travel-cost-calculator", "pet-emergency-kit-calculator"],
  },
  "pet-emergency-fund-calculator": {
    question: "How much should I set aside to meet a cash target?",
    answer: "Subtract the savings you already have from the amount you want available. Divide the gap by the months before your deadline. The calculator rounds the required deposit up to a cent so equal payments cover the gap.",
    context: "A clinic expects payment at discharge, while the insurance reimbursement arrives later. A household might have enough to cover the final cost but still lack cash on the day of the visit. Model those amounts separately.",
    experiments: [
      {key: "goal", values: ["1200", "1800", "2400", "3000", "3600"]},
      {key: "months", values: ["6", "9", "12", "18", "24"]},
    ],
    connections: ["pet-insurance-calculator", "pet-ownership-cost-calculator", "pet-emergency-kit-calculator", "pet-food-cost-calculator", "pet-rent-calculator"],
  },
  "pet-ownership-cost-calculator": {
    question: "How much does a dog or cat cost in the first year?",
    answer: "Add the one-time cost of bringing your pet home to twelve months of recurring care and any annual bills. Keep a second total without the initial setup. That figure helps you estimate the cost of a typical later year.",
    context: "An adoption fee includes services that would otherwise appear on a clinic estimate. Ask for the included items before adding costs. The first month can also include equipment purchases that last for years, so keep the receipts separate from regular supplies.",
    experiments: [
      {key: "food", values: ["30", "45", "55", "75", "100"]},
      {key: "years", values: ["1", "2", "3", "5", "10"]},
    ],
    connections: ["pet-food-cost-calculator", "pet-insurance-calculator", "pet-emergency-fund-calculator", "dog-grooming-cost-calculator", "pet-rent-calculator"],
  },
  "dog-crate-size-calculator": {
    question: "How do I measure my dog for an airline crate?",
    answer: "Measure from nose to tail base, floor to elbow, across the widest part of the body and from floor to the higher of the head or ears. Include bedding. The result gives estimated internal dimensions for one animal under the IATA measurement method.",
    context: "A crate’s label may give the outside shell size because those dimensions matter to a cargo hold. Inside, the tray, sloped sides and door can reduce clearance. Ask the seller for measurements of the usable interior before ordering.",
    experiments: [
      {key: "length", values: ["18", "22", "26", "28", "34"]},
      {key: "elbow", values: ["5", "7", "9", "11", "13"]},
    ],
    connections: ["dog-breed-size-calculator", "pet-travel-cost-calculator", "pet-boarding-cost-calculator", "pet-emergency-kit-calculator", "dog-age-calculator"],
  },
  "pet-travel-cost-calculator": {
    question: "How much extra will it cost to bring a pet on a trip?",
    answer: "Count the travel legs that carry a pet fee. Multiply by pets and price per leg, then add hotel pet charges and one-time trip costs. Keep your own fare and room price out of the comparison if they are the same either way.",
    context: "One airline quote lists a fee each way and the hotel quotes a flat pet fee for the whole stay. Enter the two flight charges as legs and put the hotel fee under one-time expenses. Leave the nightly pet fee at zero.",
    experiments: [
      {key: "legs", values: ["0", "1", "2", "3", "4"]},
      {key: "pets", values: ["1", "2", "3", "4", "5"]},
    ],
    connections: ["pet-boarding-cost-calculator", "dog-crate-size-calculator", "pet-emergency-kit-calculator", "dog-food-bag-calculator", "pet-emergency-fund-calculator"],
  },
  "pet-rent-calculator": {
    question: "What is the difference between pet rent and a deposit?",
    answer: "Pet rent repeats for each billed month. A one-time fee stays in the cost of the lease. A refundable deposit affects how much cash you need at move-in and may come back later. The calculation shows both totals.",
    context: "A renter is comparing a lower monthly pet charge with a larger upfront fee. Multiply the monthly difference by the expected time in the apartment. A short lease can favor a different offer from a longer one.",
    experiments: [
      {key: "rent", values: ["10", "20", "25", "40", "50"]},
      {key: "months", values: ["3", "6", "9", "12", "18"]},
    ],
    connections: ["pet-ownership-cost-calculator", "pet-emergency-fund-calculator", "cat-litter-cost-calculator", "dog-walking-cost-calculator", "pet-food-cost-calculator"],
  },
  "pet-emergency-kit-calculator": {
    question: "How much food and water are missing from the emergency kit?",
    answer: "Multiply the household’s daily supplies by the number of days to cover. Convert dry ounces to pounds and US fluid ounces to gallons separately. Deduct usable stock in each category. The CDC pet disaster checklist uses a two-week supply as a planning reference.",
    context: "A go bag holds three unopened small bags of food and one jug of water. One food bag expires before the next planned check. Set that one aside for rotation and count only supplies that will be usable when needed.",
    experiments: [
      {key: "days", values: ["3", "5", "7", "10", "14"]},
      {key: "food", values: ["4", "6", "8", "12", "16"]},
    ],
    connections: ["dog-food-bag-calculator", "pet-travel-cost-calculator", "dog-crate-size-calculator", "pet-emergency-fund-calculator", "pet-food-cost-calculator"],
  },
};
