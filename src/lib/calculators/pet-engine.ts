import {breedWeights, dogAgeBands} from '@/data/pet-benchmarks';
import {metric, type Mode, type Result, type Values} from './types';

const cash = (label: string, value: number) => metric(label, value, 'money');
const amount = (label: string, value: number, unit: string) => metric(label, value, 'number', unit);
const remaining = (target: number, used: number) => Math.max(0, target - used);
// Avoid rounding an exact package boundary such as 0.3 ÷ 0.1 down to two.
const ratio = (a: number, b: number) => Number((a / b).toPrecision(14));
const parts = (entries: [string, number][]) => entries.map(([label, value]) => ({label, value}));

function dogBand(v: Values) {
  const pounds = v.units === 'metric' ? ratio(+v.adult, 0.45359237) : +v.adult;
  return dogAgeBands.find(b => pounds <= b.max);
}

function ageComparison(v: Values, dog: boolean): Result {
  const months = 12 * +v.years + +v.months;
  const band = dog ? dogBand(v) : undefined;
  const points = band
    ? band.years.map((y, i) => [(i + 1) * 12, y])
    : [[1, 1], [3, 4], [6, 10], [12, 15], ...Array.from({length: 19}, (_, i) => [(i + 2) * 12, 24 + 4 * i])];
  if (months < points[0][0] || months > points.at(-1)![0]) {
    throw new Error(dog ? 'The dog chart covers the first birthday through the 16th birthday.' : 'The cat chart covers one month through the 20th birthday.');
  }
  const index = points.findIndex(([m]) => m >= months);
  const [end, high] = points[index];
  const [start, low] = points[Math.max(0, index - 1)];
  const years = end === months ? high : low + (high - low) * (months - start) / (end - start);
  return {
    metrics: [amount('Approximate human age', years, 'years'), amount('Actual age in months', months, 'months'),
      ...(band ? [metric('Adult size group', band.name)] : [])],
    table: {headers: [dog ? 'Dog age (months)' : 'Cat age (months)', 'Human years'], rows: points},
    notes: [end === months ? 'This age is a chart milestone.' : 'The estimate falls between the chart entries at ' + start + ' and ' + end + ' months.'],
  };
}

function foodPrice(daily: number, size: number, price: number): Result {
  // Price each period directly. Rounding the daily rate to cents can distort a full year.
  const cost = (days: number) => price * daily * days / size;
  return {
    metrics: [cash('Daily food cost', cost(1)), cash('Cost for 30 days', cost(30)), cash('Cost for 365 days', cost(365)),
      amount('Supply per package', size / daily, 'days')],
    table: {headers: ['Days', 'Food used ($)', 'Whole packages to buy', 'Shopping bill ($)'], rows: [7, 30, 90, 365].map(days => {
      const packs = Math.ceil(ratio(daily * days, size));
      return [days, cost(days), packs, price * packs];
    })},
    notes: ['Each row starts with no stock. Leftovers account for the difference between the cost of food used and the shopping bill.'],
  };
}

export function runPet(mode: Mode, v: Values): Result {
  for (const field of mode.fields) {
    if (field.step === '1' && !Number.isInteger(Number(v[field.key]))) throw new Error(field.label + ' must be a whole number.');
  }
  switch (mode.algorithm) {
    case 'pet-dog-age':
    case 'pet-cat-age': return ageComparison(v, mode.algorithm === 'pet-dog-age');
    case 'pet-breed': {
      const [name, low, high] = breedWeights[v.breed as keyof typeof breedWeights];
      const factor = v.units === 'us' ? 1 : 0.45359237;
      const unit = v.units === 'us' ? 'lb' : 'kg';
      const mid = (high + low) * factor / 2;
      const fmt = (num: number) => Number((num * factor).toFixed(2));
      return {
        metrics: [metric('Adult breed range', fmt(low) + '–' + fmt(high) + ' ' + unit),
          amount('Range midpoint', mid, unit), amount('Current weight minus midpoint', +v.current - mid, unit),
          amount('Lower reference', low * factor, unit), amount('Upper reference', high * factor, unit)],
        table: {headers: [name, 'Pounds', 'Kilograms'], rows: [['Lower end', low, low * 0.45359237], ['Upper end', high, high * 0.45359237]]},
        notes: ['The difference from the midpoint is a comparison only. It cannot predict future growth or set a healthy weight goal.'],
      };
    }
    case 'pet-weight': {
      const difference = +v.after - +v.before, unit = v.units === 'us' ? 'lb' : 'kg';
      return {metrics: [metric('Percentage change', difference * 100 / +v.before, 'percent'),
        amount('Weight difference', difference, unit), amount('Average change per week', difference * 7 / +v.days, unit)],
        notes: ['A negative value means a decrease. Check unexpected changes with your veterinarian.']};
    }
    case 'pet-food-cost': return foodPrice(+v.daily, +v.bag * 16, +v.price);
    case 'pet-food-cups': return foodPrice(+v.cups * +v.grams, +v.bag * 453.59237, +v.price);
    case 'pet-food-cans': return foodPrice(+v.cans, +v.pack, +v.price);
    case 'pet-portion':
    case 'pet-wet-portion': {
      const dry = mode.algorithm === 'pet-portion', unit = dry ? 'cups' : 'cans';
      const available = +v.target - +v.other;
      if (available < 0) throw new Error('Other calories exceed the daily budget. Check the daily totals before dividing portions.');
      const daily = available / +(dry ? v.perCup : v.perCan);
      return {metrics: [amount('Food per meal', daily / +v.meals, unit), amount('Food per day', daily, unit),
        amount('Calories per meal from this food', available / +v.meals, 'kcal'), amount('Daily calories from this food', available, 'kcal')],
        notes: ['Use the unrounded daily portion when dividing small servings. Confirm any changes to the diet with your veterinarian.']};
    }
    case 'pet-mixed': {
      const wet = +v.target * (+v.wet / 100), dry = +v.target - wet;
      const cans = wet / +v.perCan, cups = dry / +v.perCup;
      return {metrics: [amount('Wet food per day', cans, 'cans'), amount('Dry food per day', cups, 'cups'),
        amount('Wet food per meal', cans / +v.meals, 'cans'), amount('Dry food per meal', cups / +v.meals, 'cups')],
        table: {headers: ['Food', 'Daily kcal', 'Kcal per meal'], rows: [['Wet', wet, wet / +v.meals], ['Dry', dry, dry / +v.meals]]}};
    }
    case 'pet-treat': {
      const ceiling = +v.target * +v.share / 100;
      const left = remaining(ceiling, +v.used);
      const whole = Math.floor(ratio(left, +v.piece));
      return {metrics: [metric('Whole treats remaining', whole), amount('Daily treat ceiling', ceiling, 'kcal'),
        amount('Remaining treat allowance', left, 'kcal'), amount('Above selected ceiling', remaining(+v.used, ceiling), 'kcal')],
        notes: ['All extras count toward the ceiling. Check that the treat and its size are suitable for your pet.']};
    }
    case 'pet-bag': {
      const duration = ratio(+v.bag * 16, +v.daily), full = Math.floor(duration), reserve = +v.lead + +v.buffer;
      return {metrics: [amount('Complete days of food', full, 'days'), amount('Reorder after', remaining(full, reserve), 'days'),
        amount('Shortfall against reserve', remaining(reserve, full), 'days'), amount('Food left after full days', remaining(+v.bag * 16, full * +v.daily), 'oz')],
        notes: [reserve >= full ? 'Reorder now. Check local availability if the remaining food will run out before delivery.' : 'Order by the start of the next day after the indicated number of complete days.']};
    }
    case 'pet-litter': {
      const weekly = +v.weekly * +v.boxes, pounds = weekly * +v.weeks;
      const packs = Math.ceil(ratio(pounds, +v.size));
      return {metrics: [cash('Shopping bill', packs * +v.price), metric('Packages needed', packs),
        amount('Total litter used', pounds, 'lb'), amount('Leftover litter', remaining(packs * +v.size, pounds), 'lb'),
        cash('Weekly cost of litter used', weekly / +v.size * +v.price)]};
    }
    case 'pet-walk': {
      const fee = +v.rate + (+v.dogs - 1) * +v.extra;
      const total = fee * +v.visits * +v.weeks;
      return {metrics: [cash('Annual walking cost', total), cash('Monthly average', total / 12),
        cash('Cost per paid week', fee * +v.visits), cash('Cost per walk', fee), metric('Annual walks', +v.visits * +v.weeks)]};
    }
    case 'pet-board': {
      if (+v.peak > +v.nights) throw new Error('Peak nights cannot exceed the number of billable nights.');
      const stay = +v.nights * +v.nightly, fees = +v.peak * +v.surcharge;
      const total = stay + fees + +v.extras;
      return {metrics: [cash('Total stay cost', total), cash('Balance due', remaining(total, +v.prepaid)),
        cash('Credit above total', remaining(+v.prepaid, total)), cash('Cost per night with fees', total / +v.nights)],
        chart: parts([['Nightly charges', stay], ['Peak fees', fees], ['One-time fees', +v.extras]])};
    }
    case 'pet-daycare': {
      const visits = +v.visits, pack = +v.pack;
      const options = [...new Set([0, Math.floor(visits / pack), Math.ceil(visits / pack)])].map(packs => {
        const singles = remaining(visits, packs * pack);
        return {packs, singles, cost: Math.round((packs * +v.bundle + singles * +v.single) * 100) / 100};
      });
      const best = options.reduce((a, b) => b.cost < a.cost ? b : a);
      return {metrics: [cash('Lowest booking cost', best.cost), metric('Packages to buy', best.packs),
        metric('Single days to buy', best.singles), metric('Unused package days', remaining(best.packs * pack, visits)),
        cash('Savings over singles', remaining(options[0].cost, best.cost))],
        table: {headers: ['Packages', 'Single days', 'Total ($)'], rows: options.map(o => [o.packs, o.singles, o.cost])}};
    }
    case 'pet-groom': {
      const visits = Math.ceil(remaining(52, +v.first) / +v.interval);
      const cost = Math.round((+v.service + +v.addons) * (100 + +v.tip)) / 100;
      return {metrics: [cash('Cost for 52 weeks', visits * cost), metric('Appointments', visits),
        cash('Cost per appointment', cost), cash('Monthly set-aside', visits * cost / 12)],
        ...(visits ? {table: {headers: ['Visit', 'Weeks from now', 'Cumulative cost ($)'],
          rows: Array.from({length: visits}, (_, i) => [i + 1, +v.first + i * +v.interval, (i + 1) * cost])}} : {})};
    }

    case 'pet-claim': {
      if (+v.excluded > +v.bill) throw new Error('Excluded charges cannot exceed the veterinary bill.');
      const eligible = +v.bill - +v.excluded, deductible = Math.min(eligible, +v.deductible);
      const benefit = Math.round((eligible - deductible) * +v.rate) / 100;
      const payout = Math.min(benefit, +v.limit);
      return {metrics: [cash('Estimated reimbursement', payout), cash('Your share of the bill', +v.bill - payout),
        cash('Deductible applied', deductible), cash('Remaining deductible', +v.deductible - deductible),
        cash('Reduction from limit', benefit - payout), cash('Remaining payout limit', +v.limit - payout)],
        chart: parts([['Owner', +v.bill - payout], ['Insurer', payout]])};
    }
    case 'pet-fund': {
      const gap = remaining(+v.goal, +v.balance), total = +v.balance + +v.months * +v.monthly;
      const monthly = Math.ceil(ratio(gap * 100, +v.months)) / 100;
      return {metrics: [cash('Monthly deposit needed', monthly), cash('Amount still needed today', gap),
        cash('Balance with planned deposits', total), cash('Shortfall at deadline', remaining(+v.goal, total)),
        cash('Above target at deadline', remaining(total, +v.goal))]};
    }
    case 'pet-budget': {
      const recurring = (+v.food + +v.care + +v.premium) * 12 + +v.annual;
      return {metrics: [cash('First year cost', recurring + +v.initial), cash('Ongoing annual cost', recurring),
        cash('Ongoing monthly average', recurring / 12), cash('Total over selected years', recurring * +v.years + +v.initial)],
        chart: parts([['Initial setup', +v.initial], ['Food', +v.food * 12], ['Supplies and care', +v.care * 12],
          ['Insurance', +v.premium * 12], ['Routine expenses', +v.annual]])};
    }
    case 'pet-crate': {
      if (+v.elbow > +v.standing) throw new Error('Elbow height cannot exceed standing height.');
      const unit = v.units === 'us' ? 'in' : 'cm';
      const extra = v.snub === 'yes' ? 1.1 : 1;
      const lengths = [+v.length + +v.elbow / 2, 2 * +v.width, +v.standing + +v.bedding].map(x => Number((extra * x).toPrecision(13)));
      const names = ['Length', 'Width', 'Height'];
      return {metrics: lengths.map((x, i) => amount(names[i] + ' inside crate', Math.ceil(x), unit)),
        table: {headers: ['Dimension', 'Before rounding (' + unit + ')', 'Rounded up (' + unit + ')'], rows: lengths.map((x, i) => [names[i], x, Math.ceil(x)])},
        notes: ['Use clear interior space. Confirm your dog can stand, turn and lie down naturally. Verify breed and carrier restrictions with the airline.']};
    }
    case 'pet-travel': {
      const fares = +v.pets * +v.legs * +v.fare, hotels = +v.nights * +v.nightly;
      return {metrics: [cash('Extra trip cost', fares + hotels + +v.extras), cash('Transport fees', fares), cash('Hotel pet fees', hotels),
        cash('Other expenses', +v.extras)], chart: parts([['Transport', fares], ['Hotel', hotels], ['Other', +v.extras]])};
    }
    case 'pet-rent': {
      const rent = +v.pets * +v.rent, total = rent * +v.months + +v.fee;
      return {metrics: [cash('Lease cost after deposit return', total), cash('Move-in cash for pets', rent + +v.fee + +v.deposit),
        cash('Monthly pet rent', rent), cash('Cash paid before deposit return', total + +v.deposit), cash('Effective monthly cost', total / +v.months)]};
    }
    case 'pet-kit': {
      const food = +v.days * +v.food / 16, water = +v.days * +v.water / 128;
      const gallons = remaining(water, +v.stored);
      return {metrics: [amount('Food still to pack', remaining(food, +v.stock), 'lb'), amount('Water still to pack', gallons, 'US gal'),
        metric('Extra whole gallon jugs', Math.ceil(Number(gallons.toPrecision(14)))), amount('Total food supply', food, 'lb'),
        amount('Total water supply', water, 'US gal')],
        notes: ['Include medication, copies of records, identification, bowls and a carrier. Rotate supplies before they expire.']};
    }
    default: throw new Error('Unknown pet calculation.');
  }
}
