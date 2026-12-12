import {describe, expect, it} from 'vitest';
import {searchCalculators} from '@/lib/calculator-search';
import {calculate} from '@/lib/calculators/engine';
import {petDefinitions} from '@/lib/calculators/pet-definitions';
import {catalog, definitionMap, relatedTools, toolMap} from '@/lib/calculators/registry';
import {defaults, type Values} from '@/lib/calculators/types';
import {updateInputs} from '@/lib/calculators/input-display';
import {petDirectory} from '@/lib/pet-tools';
import {getPublicPagePaths} from '@/lib/public-paths';

async function run(name: string, changes: Values = {}, method?: string) {
  const definition = definitionMap.get(name + '-calculator')!;
  const mode = method ? definition.modes.find(m => m.id === method)! : definition.modes[0];
  const result = await calculate('everyday', mode, {...defaults(mode), ...changes});
  return Object.fromEntries(result.metrics.map(m => [m.label, m.value]));
}

describe('Pet care discovery', () => {
  it('publishes the pet collection and gives every calculator relevant neighbors', () => {
    const paths = getPublicPagePaths();
    const tools = catalog.filter(t => t.subcategory === petDirectory.name);
    expect(tools).toHaveLength(21);
    expect(paths).toContain(petDirectory.path);
    expect(tools.map(t => t.slug).sort()).toEqual(petDefinitions.map(d => d.slug).sort());
    for (const {slug} of petDefinitions) {
      expect(paths).toContain('/' + slug);
      expect(relatedTools(toolMap.get(slug)!).every(t => t.subcategory === petDirectory.name)).toBe(true);
    }
    expect(searchCalculators('pet first aid')[0].href).toBe(petDirectory.firstAid);
    expect(searchCalculators('pets', 'pets').filter(t => t.type !== 'reference')).toHaveLength(tools.length);
    expect(searchCalculators('first aid', 'pets')[0].href).toBe(petDirectory.firstAid);
    expect(searchCalculators('age', 'pets').every(t => t.subcategory === petDirectory.name)).toBe(true);
    expect(searchCalculators('mortgage', 'pets')).toEqual([]);
    expect(searchCalculators('dog years')[0].slug).toBe('dog-age-calculator');
    expect(searchCalculators('kitten age')[0].slug).toBe('cat-age-calculator');
    expect(searchCalculators('cat food cost').some(t => t.slug === 'pet-food-cost-calculator')).toBe(true);
  });
});

describe('Pet ages and measurements', () => {
  it.each([[20, 56], [20.1, 60], [50, 60], [51, 66], [100, 66], [101, 79]])('finds the right ten-year row at %i lb', async (lb, age) => {
    const input = {years: '10', adult: String(lb)};
    expect((await run('dog-age', input))['Approximate human age']).toBe(age);
    expect((await run('dog-age', {...input, adult: String(lb * .45359237), units: 'metric'}))['Approximate human age']).toBe(age);
  });
  it('interpolates between milestones and rejects unsupported ages', async () => {
    expect((await run('dog-age', {months: '6'}))['Approximate human age']).toBe(49);
    expect((await run('cat-age', {years: '0', months: '9'}))['Approximate human age']).toBe(12.5);
    expect((await run('cat-age', {years: '20'}))['Approximate human age']).toBe(96);
    await expect(run('dog-age', {years: '16', months: '1'})).rejects.toThrow(/16th/);
    await expect(run('dog-age', {years: '0'})).rejects.toThrow(/birthday/);
    await expect(run('cat-age', {years: '0'})).rejects.toThrow(/one month/);
    await expect(run('cat-age', {years: '2.5'})).rejects.toThrow(/whole number/);
  });
  it('preserves the reference interval regardless of the current measurement', async () => {
    expect(await run('dog-breed-size', {breed: 'golden', current: '61'})).toMatchObject({
      'Adult breed range': '55–75 lb', 'Range midpoint': 65, 'Current weight minus midpoint': -4,
    });
    expect((await run('dog-breed-size', {breed: 'lab', units: 'metric'}))['Upper reference']).toBeCloseTo(36.2873896);
    const mode = definitionMap.get('pet-weight-change-calculator')!.modes[0];
    const values = updateInputs(mode, defaults(mode), 'units', 'metric');
    expect(Number(values.before)).toBeCloseTo(10.88621688);
    expect((await run('pet-weight-change', values))['Percentage change']).toBeCloseTo(-100 / 24);
    expect((await run('pet-weight-change'))['Average change per week']).toBe(-0.25);
  });
});

describe('Food, treats and supplies', () => {
  it('normalizes bags, scoops and cases before pricing food', async () => {
    expect(await run('pet-food-cost')).toMatchObject({'Daily food cost': 1.2, 'Cost for 30 days': 36, 'Cost for 365 days': 438});
    expect((await run('pet-food-cost', {grams: '113.3980925'}, 'cups'))['Daily food cost']).toBeCloseTo(1.2);
    expect((await run('pet-food-cost', {}, 'cans'))['Cost for 30 days']).toBeCloseTo(112.5);
    const thirds = await run('pet-food-cost', {cans: '1', pack: '3', price: '5'}, 'cans');
    expect(thirds['Cost for 30 days']).toBe(50);
    expect(thirds['Cost for 365 days']).toBeCloseTo(608.333333);
    await expect(run('pet-food-cost', {bag: '0'})).rejects.toThrow(/Bag weight/);
  });
  it('splits a known budget without counting treats twice', async () => {
    expect((await run('pet-food-portion'))['Food per meal']).toBe(0.5);
    expect((await run('pet-food-portion', {}, 'wet'))['Food per meal']).toBe(2);
    await expect(run('pet-food-portion', {other: '401'})).rejects.toThrow(/exceed/);
    const mix = await run('mixed-feeding');
    expect(mix['Wet food per day']).toBe(2);
    expect(Number(mix['Dry food per meal']) * 720 + Number(mix['Wet food per day']) * 90).toBeCloseTo(400);
    expect((await run('mixed-feeding', {wet: '100'}))['Dry food per day']).toBe(0);
    expect((await run('pet-treat-calorie', {used: '9'}))['Whole treats remaining']).toBe(4);
    expect(await run('pet-treat-calorie', {used: '41'})).toMatchObject({'Whole treats remaining': 0, 'Above selected ceiling': 1});
    await expect(run('pet-treat-calorie', {share: '11'})).rejects.toThrow(/at most 10/);
  });
  it('counts complete days and rounds purchases up after subtracting stock', async () => {
    expect(await run('dog-food-bag', {bag: '5', daily: '6'})).toMatchObject({'Complete days of food': 13, 'Food left after full days': 2, 'Reorder after': 8});
    expect(await run('dog-food-bag', {bag: '1'})).toMatchObject({'Reorder after': 0, 'Shortfall against reserve': 3});
    expect(await run('cat-litter-cost', {weekly: '5.25'})).toMatchObject({'Shopping bill': 54, 'Leftover litter': 18});
    expect(await run('pet-emergency-kit')).toMatchObject({'Food still to pack': 5, 'Water still to pack': 4.25, 'Extra whole gallon jugs': 5});
    expect((await run('pet-emergency-kit', {stored: '8'}))['Extra whole gallon jugs']).toBe(0);
  });
});

describe('Pet care quotes, household bills and travel', () => {
  it('uses the right billing unit and credits the deposit once', async () => {
    expect(await run('dog-walking-cost')).toMatchObject({'Annual walking cost': 6480, 'Monthly average': 540});
    expect(await run('pet-boarding-cost')).toMatchObject({'Total stay cost': 310, 'Balance due': 260});
    await expect(run('pet-boarding-cost', {peak: '6'})).rejects.toThrow(/Peak nights/);
    expect((await run('dog-grooming-cost', {first: '5'}))['Appointments']).toBe(8);
    expect((await run('dog-grooming-cost', {first: '52'}))['Appointments']).toBe(0);
    expect((await run('dog-grooming-cost', {tip: '12'}))['Cost for 52 weeks']).toBe(756);
  });
  it('agrees with a full enumeration of package combinations', async () => {
    for (let days = 1; days <= 35; days++) {
      const expected = Math.min(...[0,1,2,3,4].map(n => n * 290 + Math.max(days - 10 * n, 0) * 35));
      expect((await run('dog-daycare-cost', {visits: String(days)}))['Lowest booking cost']).toBe(expected);
    }
    expect((await run('dog-daycare-cost', {bundle: '350'}))['Packages to buy']).toBe(0);
  });
  it('checks exclusions, deductions, benefit caps and savings deadlines', async () => {
    expect(await run('pet-insurance')).toMatchObject({'Estimated reimbursement': 680, 'Your share of the bill': 520});
    expect(await run('pet-insurance', {limit: '500'})).toMatchObject({'Estimated reimbursement': 500, 'Reduction from limit': 180});
    expect(await run('pet-insurance', {bill: '200'})).toMatchObject({'Estimated reimbursement': 0, 'Remaining deductible': 150});
    await expect(run('pet-insurance', {bill: '20'})).rejects.toThrow(/Excluded/);
    expect((await run('pet-emergency-fund', {goal: '1100', months: '3'}))['Monthly deposit needed']).toBe(166.67);
    expect((await run('pet-emergency-fund', {balance: '2500'}))['Monthly deposit needed']).toBe(0);
    expect(await run('pet-ownership-cost', {years: '3'})).toMatchObject({'First year cost': 2310, 'Total over selected years': 6030});
  });
  it('computes usable crate dimensions and separates per-pet and household costs', async () => {
    expect(await run('dog-crate-size')).toMatchObject({'Length inside crate': 33, 'Width inside crate': 18, 'Height inside crate': 24});
    expect(await run('dog-crate-size', {snub: 'yes'})).toMatchObject({'Length inside crate': 37, 'Width inside crate': 20, 'Height inside crate': 27});
    await expect(run('dog-crate-size', {elbow: '26'})).rejects.toThrow(/Elbow/);
    expect(await run('pet-travel-cost', {pets: '2'})).toMatchObject({'Extra trip cost': 615, 'Hotel pet fees': 75});
    expect(await run('pet-rent')).toMatchObject({'Lease cost after deposit return': 800, 'Move-in cash for pets': 550, 'Cash paid before deposit return': 1100});
  });
});

