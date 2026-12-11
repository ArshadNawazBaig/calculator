import Decimal from 'decimal.js';
import {integer, num} from './helpers';
import {parseRows, rowNumber} from './row-data';
import {metric, type Result, type Values} from './types';

const money = (label: string, value: number) => metric(label, value, 'money');
const measure = (label: string, value: number, unit: string) => metric(label, value, 'number', unit);

function paint(v: Values): Result {
  const length = new Decimal(v.length), width = new Decimal(v.width);
  const walls = length.plus(width).times(2).times(v.height);
  const openings = num(v, 'openings');
  if (walls.lt(openings)) throw Error('Door and window area cannot exceed the total wall area.');
  const ceiling = v.ceiling === 'yes' ? length.times(width) : new Decimal(0);
  const area = walls.minus(openings).plus(ceiling);
  if (area.isZero()) throw Error('Enter some surface area to paint.');
  const coats = integer(num(v, 'coats'), 1, 20);
  const coated = area.times(coats);
  const gallons = coated.times(new Decimal(v.waste).plus(100)).div(100).div(v.coverage);
  const cans = gallons.ceil().toNumber();
  return {
    metrics: [
      metric('Whole gallons to buy', cans), money('Estimated paint cost', cans * num(v, 'price')),
      measure('Paint needed with extra', gallons.toNumber(), 'gal'), measure('Area per coat', area.toNumber(), 'ft²'),
      measure('Area across all coats', coated.toNumber(), 'ft²'),
    ],
    table: {
      headers: ['Surface', 'Area per coat (ft²)', 'All coats (ft²)'],
      rows: [['Walls', walls.toNumber(), walls.times(coats).toNumber()], ['Openings', -openings, -openings * coats],
        ['Ceiling', ceiling.toNumber(), ceiling.times(coats).toNumber()], ['Total', area.toNumber(), coated.toNumber()]],
    },
  };
}

function wallpaper(v: Values): Result {
  const strips = new Decimal(v.width).times(12).div(v.rollWidth).ceil().toNumber();
  const spares = integer(num(v, 'spares'), 0, 10000);
  const cut = new Decimal(v.height).times(12).plus(v.trim);
  const roll = new Decimal(v.rollLength).times(12);
  if (roll.lt(cut)) throw Error('The roll is too short for one full strip including trim.');
  // Only the gap between consecutive strip starts has to be a multiple of the repeat.
  const pitch = num(v, 'repeat') === 0 ? cut : cut.div(v.repeat).ceil().times(v.repeat);
  const perRoll = roll.minus(cut).div(pitch).floor().plus(1).toNumber();
  const rolls = Math.ceil((strips + spares) / perRoll);
  return {
    metrics: [
      metric('Rolls to buy', rolls), money('Estimated wallpaper cost', rolls * num(v, 'price')),
      metric('Strips for the wall', strips), metric('Full strips per roll', perRoll),
      measure('Cut length with trim', cut.toNumber(), 'in'), measure('Distance between strip starts', pitch.toNumber(), 'in'),
      metric('Spare strips after covering the wall', rolls * perRoll - strips),
    ],
    table: {
      headers: ['Cut plan', 'Length (in)'],
      rows: [['Wall height', cut.minus(v.trim).toNumber()], ['Trim per strip', num(v, 'trim')],
        ['Pattern gap between cuts', pitch.minus(cut).toNumber()],
        ['Unused end of a fully cut roll', roll.minus(cut).minus(pitch.times(perRoll - 1)).toNumber()]],
    },
  };
}

function fence(v: Values): Result {
  const runs = parseRows(v.runs, 'Fence runs and gates');
  if (!runs.length) throw Error('Add at least one fence run.');
  const span = new Decimal(v.panelWidth);
  let panels = 0, gates = 0, total = 0;
  const rows = runs.map(({kind, length}, index) => {
    const size = rowNumber(length, `Section ${index + 1} length`, 0.01, 100000);
    total += size;
    if (kind === 'gate') {
      gates++;
      return [`Gate ${index + 1}`, size, 0, '—'];
    }
    if (kind !== 'run') throw Error('Choose a fence run or a gate for each section.');
    const count = new Decimal(size).div(span).ceil().toNumber();
    panels += count;
    return [`Run ${index + 1}`, size, count, new Decimal(size).minus(span.times(count - 1)).toNumber()];
  });
  if (!panels) throw Error('Include a fence run in addition to any gates.');
  if (v.layout === 'closed' && runs.length < 3) throw Error('Add each side of the closed loop as a separate run.');
  const posts = panels + gates + (v.layout === 'open' ? 1 : 0);
  const chart = [
    {label: 'Panels', value: panels * num(v, 'panelCost')},
    {label: 'Posts', value: posts * num(v, 'postCost')},
    {label: 'Gates', value: gates * num(v, 'gateCost')},
  ];
  return {
    metrics: [
      metric('Panels', panels), metric('Posts', posts), metric('Gates', gates),
      money('Total material cost', chart.reduce((sum, item) => sum + item.value, 0)),
      measure('Length including gates', total, 'ft'),
    ],
    table: {headers: ['Section', 'Length (ft)', 'Panels', 'Last panel (ft)'], rows},
    chart: chart.some(item => item.value > 0) ? chart : undefined,
  };
}

function boardFoot(v: Values): Result {
  const boards = parseRows(v.boards, 'Lumber list');
  if (!boards.length) throw Error('Add at least one lumber size.');
  const price = num(v, 'price');
  let total = 0, pieces = 0;
  const rows = boards.map((row, index) => {
    const dimension = (field: string) => rowNumber(row[field], `Row ${index + 1} ${field}`, 0.001, 100000);
    const thickness = dimension('thickness'), width = dimension('width'), length = dimension('length');
    const count = integer(rowNumber(row.pieces, `Row ${index + 1} pieces`), 1);
    const each = thickness * width * length / 12;
    total += count * each;
    pieces += count;
    return [`${thickness} × ${width} × ${length}`, count, each, count * each, count * each * price];
  });
  const extra = total * num(v, 'waste') / 100;
  return {
    metrics: [
      measure('Board feet to order', total + extra, 'bf'), money('Estimated lumber cost', (total + extra) * price),
      measure('Board feet before extra', total, 'bf'), measure('Extra stock', extra, 'bf'), metric('Pieces listed', pieces),
    ],
    table: {headers: ['Size (in × in × ft)', 'Pieces', 'Each (bf)', 'Total (bf)', 'Base cost ($)'], rows},
  };
}

function poolVolume(v: Values): Result {
  const shallow = num(v, 'shallow'), deep = num(v, 'deep');
  if (shallow > deep) throw Error('The deep end must be at least as deep as the shallow end.');
  const area = v.shape === 'round' ? Math.PI * (num(v, 'diameter') / 2) ** 2
    : num(v, 'length') * num(v, 'width') * (v.shape === 'oval' ? Math.PI / 4 : 1);
  const depth = (shallow + deep) / 2;
  const volume = area * depth, gallons = volume * 1728 / 231;
  const hours = gallons / num(v, 'flow') / 60;
  const cost = gallons * num(v, 'price') / 1000;
  return {
    metrics: [
      measure('Pool capacity', gallons, 'US gal'), measure('Water volume', gallons * 3.785411784, 'L'),
      measure('Fill time', hours, 'hours'), money('Water cost', cost), measure('Average depth', depth, 'ft'),
      measure('Surface area', area, 'ft²'), measure('Volume in cubic feet', volume, 'ft³'),
    ],
    table: {
      headers: ['Share of volume added', 'US gallons', 'Fill hours', 'Water cost ($)'],
      rows: [0.25, 0.5, 0.75, 1].map(f => [`${f * 100}%`, gallons * f, hours * f, cost * f]),
    },
  };
}

export const homeProjectCalculators = new Map<string, (values: Values) => Result>([
  ['paint', paint], ['wallpaper', wallpaper], ['fence', fence], ['board-foot', boardFoot], ['pool-volume', poolVolume],
]);
