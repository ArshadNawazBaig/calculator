import {describe, expect, it} from 'vitest';
import {searchCalculators} from '@/lib/calculator-search';
import {calculate} from '@/lib/calculators/engine';
import {definitionMap, toolMap} from '@/lib/calculators/registry';
import {defaults, type Values} from '@/lib/calculators/types';

async function run(name: string, changes: Values = {}) {
  const slug = name + '-calculator';
  const mode = definitionMap.get(slug)!.modes[0];
  const result = await calculate(toolMap.get(slug)!.category, mode, {...defaults(mode), ...changes});
  const metrics = Object.fromEntries(result.metrics.map(item => [item.label, item.value]));
  return {metrics, rows: result.table!.rows, notes: result.notes};
}

describe('Home settlement and payment comparisons', () => {
  it('deducts the deposit once and applies credits only to charges', async () => {
    const {metrics, rows} = await run('closing-cost');
    expect(metrics).toMatchObject({'Cash to close': 42500, 'Closing costs after credits': 7500, 'Loan amount': 360000});
    expect(rows.slice(0, -1).reduce((sum, row) => sum + Number(row[1]), 0)).toBe(42500);
    const {metrics: cash} = await run('closing-cost', {down: '100', deposit: '0'});
    expect(cash['Cash to close']).toBe(407500);
    expect(cash['Loan amount']).toBe(0);
    await expect(run('closing-cost', {seller: '10000'})).rejects.toThrow(/credits/);
  });

  it('allows credits that cover charges to the exact cent', async () => {
    const charges = {lender: '200.20', services: '300.40', taxes: '0', prepaids: '0', escrow: '0', seller: '500.60', credit: '0'};
    const {metrics} = await run('closing-cost', charges);
    expect(metrics['Closing costs after credits']).toBe(0);
    expect(metrics['Cash to close']).toBe(35000);
    await expect(run('closing-cost', {...charges, credit: '0.01'})).rejects.toThrow(/credits/);
  });

  it('solves for the price needed after percentage fees and fixed payoffs', async () => {
    const {metrics} = await run('home-sale-proceeds', {liens: '5000'});
    expect(metrics['Net sale proceeds']).toBe(154500);
    const target = await run('home-sale-proceeds', {price: String(metrics['Sale price for target proceeds']), liens: '5000'});
    expect(target.metrics['Net sale proceeds']).toBeCloseTo(160000, 6);
    const shortfall = await run('home-sale-proceeds', {price: '250000', commission: '0'});
    expect(shortfall.metrics['Net sale proceeds']).toBe(-22500);
    expect(shortfall.notes?.[0]).toMatch(/shortfall/);
  });

  it('separates recast fees, the lump sum and the smaller last installment', async () => {
    const {metrics, rows} = await run('mortgage-recast', {balance: '12000', rate: '0', months: '12', lump: '2500', fee: '25'});
    expect(metrics['New monthly payment']).toBeCloseTo(9500 / 12, 6);
    expect(metrics['Recast interest savings after fee']).toBe(-25);
    expect(rows[2].slice(1)).toEqual([1000, 10, 0, 0]);
    const standard = await run('mortgage-recast');
    expect(standard.metrics['Monthly reduction']).toBeCloseTo(322.15, 2);
    expect(standard.rows[2][2]).toBe(209);
    expect(standard.rows[2][3]).toBeCloseTo(153213.95, 2);
    await expect(run('mortgage-recast', {lump: '300000'})).rejects.toThrow(/balance/);
  });

  it('accounts for different payoff balances before the payment-only break-even', async () => {
    const {metrics} = await run('mortgage-points');
    expect(metrics['Points cost']).toBe(3200);
    expect(metrics['Simple break-even']).toBe(62);
    expect(metrics['Payment savings at exit']).toBeCloseTo(3139.36, 2);
    expect(metrics['Net savings at exit']).toBeCloseTo(815.31, 2);
    const first = await run('mortgage-points', {horizon: '1'});
    expect(first.metrics['Net savings at exit']).toBeCloseTo(320000 * 0.25 / 1200 - 3200, 6);
    const equal = await run('mortgage-points', {quoteRate: '6.5', horizon: '360'});
    expect(equal.metrics['Simple break-even']).toBe('Not within loan term');
    expect(equal.metrics['Net savings at exit']).toBe(-3200);
    expect(equal.metrics['Difference in balances']).toBe(0);
    await expect(run('mortgage-points', {horizon: '361'})).rejects.toThrow(/loan term/);
  });

  it.each([1, 2, 3])('applies each stage of a %i-point temporary buydown for one year', async plan => {
    const {metrics, rows} = await run('mortgage-buydown', {plan: String(plan), rate: String(plan)});
    expect(rows).toHaveLength(plan + 1);
    expect(rows[0][2]).toBeCloseTo(320000 / 360);
    expect(rows.at(-1)![4]).toBe(0);
    for (const [i, row] of rows.entries()) {
      expect(row[1]).toBe(i);
      expect(Number(row[2]) + Number(row[4])).toBeCloseTo(Number(metrics['Full monthly payment']), 6);
      if (i > 0) expect(row[3]).toBeCloseTo(Number(row[2]) - Number(rows[i - 1][2]), 6);
    }
    expect(rows.reduce((sum, row) => sum + Number(row[5]), 0)).toBeCloseTo(Number(metrics['Total subsidy required']), 6);
  });
  it('requires a valid first-year rate and a full payment period', async () => {
    await expect(run('mortgage-buydown', {rate: '1.5'})).rejects.toThrow(/discount/);
    await expect(run('mortgage-buydown', {years: '2'})).rejects.toThrow(/term/);
  });
});

describe('Home project quantities', () => {
  it('combines paint before rounding whole gallons and includes the optional ceiling', async () => {
    const {metrics} = await run('paint', {ceiling: 'yes'});
    expect(metrics).toMatchObject({'Area per coat': 651, 'Whole gallons to buy': 5, 'Estimated paint cost': 210});
    const exact = await run('paint', {length: '10', width: '10', height: '8', openings: '0', coverage: '352'});
    expect(exact.metrics['Whole gallons to buy']).toBe(2);
    await expect(run('paint', {coats: '1.5'})).rejects.toThrow(/whole/);
    await expect(run('paint', {openings: '505'})).rejects.toThrow(/wall area/);
  });

  it('fits a last strip without waste after its end and honors random matches', async () => {
    const matched = await run('wallpaper', {rollLength: '29', spares: '0'});
    expect(matched.metrics).toMatchObject({'Full strips per roll': 3, 'Rolls to buy': 3, 'Distance between strip starts': 120});
    const random = await run('wallpaper', {rollLength: '25', repeat: '0', spares: '0'});
    expect(random.metrics['Full strips per roll']).toBe(3);
    const exact = await run('wallpaper', {rollLength: '8', trim: '0'});
    expect(exact.metrics['Full strips per roll']).toBe(1);
    await expect(run('wallpaper', {rollLength: '8'})).rejects.toThrow(/too short/);
  });

  it('rounds each fence run separately and counts shared posts exactly once', async () => {
    const open = await run('fence');
    expect(open.metrics).toMatchObject({Panels: 8, Posts: 10, Gates: 1, 'Total material cost': 825});
    expect(open.rows.map(row => row[3])).toEqual([2, '—', 8]);
    const runs = JSON.stringify([9, 7, 9, 7].map(length => ({kind: 'run', length})));
    const loop = await run('fence', {layout: 'closed', runs});
    expect(loop.metrics).toMatchObject({Panels: 6, Posts: 6, Gates: 0});
    await expect(run('fence', {runs: '[]'})).rejects.toThrow(/run/);
    await expect(run('fence', {runs: '[{"kind":"gate","length":-1}]'})).rejects.toThrow(/length/);
  });

  it('adds board sizes using inch cross sections and foot lengths before overage', async () => {
    const {metrics, rows} = await run('board-foot');
    expect(rows.map(row => row[3])).toEqual([24, 20]);
    expect(metrics['Board feet to order']).toBeCloseTo(48.4);
    expect(metrics['Estimated lumber cost']).toBeCloseTo(314.6);
    const board = {thickness: 1.25, width: 6, length: 8};
    const custom = await run('board-foot', {boards: JSON.stringify([{...board, pieces: 3}]), waste: '0'});
    expect(custom.metrics['Board feet to order']).toBe(15);
    await expect(run('board-foot', {boards: JSON.stringify([{...board, pieces: 0.5}])})).rejects.toThrow(/whole/);
  });

  it('converts cubic feet to US gallons and liters, ignoring inactive dimensions', async () => {
    const {metrics} = await run('pool-volume', {diameter: ''});
    expect(metrics['Average depth']).toBe(5);
    expect(metrics['Pool capacity']).toBeCloseTo(19150.13, 2);
    expect(metrics['Water volume']).toBeCloseTo(72491.13, 2);
    expect(metrics['Water cost']).toBeCloseTo(95.75, 2);
    const round = await run('pool-volume', {shape: 'round', length: '', width: '', diameter: '16'});
    const oval = await run('pool-volume', {shape: 'oval', length: '16', width: '16'});
    expect(round.metrics['Pool capacity']).toBeCloseTo(Number(oval.metrics['Pool capacity']), 6);
    expect(round.metrics['Surface area']).toBeCloseTo(64 * Math.PI, 6);
    await expect(run('pool-volume', {deep: '2'})).rejects.toThrow(/deep end/);
  });
});

it.each([
  ['cash to close', 'closing-cost'], ['seller net sheet', 'home-sale-proceeds'], ['reamortization', 'mortgage-recast'],
  ['discount points', 'mortgage-points'], ['2-1 buydown', 'mortgage-buydown'], ['gallons of paint', 'paint'],
  ['pattern repeat', 'wallpaper'], ['fence post spacing', 'fence'], ['board feet', 'board-foot'], ['pool fill time', 'pool-volume'],
])('finds the new calculator for "%s"', (query, name) => {
  expect(searchCalculators(query)[0].slug).toBe(name + '-calculator');
});
