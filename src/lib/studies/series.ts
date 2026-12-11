import {studies} from '@/data/calculator-studies';
import {defaults, metric, n, type Field, type Metric, type Mode, type Values} from '@/lib/calculators/types';
import {definitionMap, toolMap} from '@/lib/calculators/registry';
import {calculate} from '@/lib/calculators/engine';
import {isFieldActive} from '@/lib/calculators/field-visibility';
import {displayField} from '@/lib/calculators/input-display';
import {formatMetric} from '@/lib/calculators/format-metric';
import {resolveCalculatorCurrency} from '@/lib/calculators/currency-policy';

const rowLabels: Record<string, string> = {
  'boards.0.pieces': 'Pieces of the first board size',
  'boards.0.thickness': 'First board thickness (inches)',
  'expenses.0.amount': 'Hotel bill',
  'expenses.1.amount': 'Dinner bill',
  'runs.0.length': 'First fence run (feet)',
  'courses.0.credits': 'Mathematics credits',
  'categories.0.score': 'Homework score (%)',
  'categories.1.score': 'Midterm score (%)',
  'assets.0.amount': 'Cash and savings',
  'debts.0.amount': 'Mortgage balance',
  'subscriptions.0.cost': 'Monthly streaming cost',
  'subscriptions.1.cost': 'Monthly cloud storage cost',
};

function put(input: Values, path: string, value: string) {
  const [key, index, column] = path.split('.');
  if (!column) {
    input[key] = value;
    return;
  }
  const rows = JSON.parse(input[key]);
  rows[Number(index)][column] = value;
  input[key] = JSON.stringify(rows);
}

function balanceShares(input: Values, changed: string) {
  if (changed === 'carbs') input.fat = String(100 - +input.protein - +input.carbs);
  if (changed === 'protein' || changed === 'fat') input.carbs = String(100 - +input.protein - +input.fat);
}

// Use counts or a paper route for examples that cannot be reproduced by pressing Calculate.
// Never generate secrets, sample a random number or call an external service during page rendering.
function teachingModel(algorithm: string, v: Values): Metric[] | undefined {
  switch (algorithm) {
    case 'password':
      return [
        metric('Characters per password', +v.length),
        metric('Passwords requested', +v.count),
        metric('Total characters generated', +v.count * +v.length),
      ];
    case 'random-exact': {
      const choices = +v.max - +v.min + 1;
      return [
        metric('Integers in the interval', choices),
        metric('Chance of a particular integer on one draw', 100 / choices, 'percent'),
        metric('Possible ordered lists with replacement', String(BigInt(choices) ** BigInt(v.count))),
      ];
    }
    case 'dice':
      return [
        metric('Largest sum', +v.count * +v.sides),
        metric('Smallest sum', +v.count),
        metric('Ordered outcomes', (+v.sides) ** +v.count),
        metric('Expected sum', (+v.count * (+v.sides + 1)) / 2),
      ];
    case 'road-route':
      return [
        metric('Driving time without stops', (60 * +v.distance) / +v.speed, 'number', 'minutes'),
        metric('Round trip at the same speed', (120 * +v.distance) / +v.speed, 'number', 'minutes'),
        metric('One-way distance', +v.distance, 'number', 'miles'),
      ];
  }
}

export const exampleNotes: Record<string, string> = {
  matrix:
    'Each pair of brackets describes one row. When entering the matrix, put the numbers inside each pair on their own line and omit the brackets.',
  'debt-payoff':
    'Use two debts. The first has a $5,000 balance at 12% APR and a $150 minimum. The second has a $10,000 balance at 22% APR and a $250 minimum. Enter each debt on its own line.',
  'toolkit-invoice':
    'The invoice covers ten units of design work at $75 each. The subtotal before discounts is $750. Shipping and sales tax are both zero.',
  'road-route':
    'This paper exercise uses a hypothetical speed and distance. The live route finder takes places or coordinates instead. Divide the given miles by miles per hour and multiply by 60 for minutes. The round trip assumes the return takes just as long.',
  password:
    'Multiply the requested length by the number of passwords. The product counts characters across the batch. No passwords are displayed in this exercise.',
  'random-exact':
    'Count both endpoints of the integer range. For independent draws with replacement, raise the number of choices to the power of the draw count to count possible ordered lists.',
  dice: 'These are counts for fair, independent dice. Multiply the number of faces by itself once per die to count ordered outcomes. The expectation is the average face value multiplied by the number of dice.',
};

// Preserve exact numeric strings and inflect only the units on quantities.
const singular: Record<string, string> = {
  years: 'year',
  months: 'month',
  weeks: 'week',
  days: 'day',
  hours: 'hour',
  minutes: 'minute',
  seconds: 'second',
  degrees: 'degree',
  miles: 'mile',
  inches: 'inch',
  feet: 'foot',
};
export function readableQuantity(text: string) {
  return text.replace(
    /(^|\s)1 (years|months|weeks|days|hours|minutes|seconds|degrees|miles|inches|feet)\b/g,
    (_, prefix, unit) => prefix + '1 ' + singular[unit],
  );
}

const units: Record<string, string> = {
  'room-area': 'ft²',
  'selected unit': '',
  measurement: '',
  'km or miles': 'km',
  mm2: 'mm²',
};

const resultNames: Record<string, string> = {
  'basic-calculator': 'Expression value',
  'scientific-calculator': 'Expression value',
  'big-number-calculator': 'Integer value',
  'exponent-calculator': 'Value of the power',
  'percent-calculator': 'Calculated share',
  'matrix-calculator': 'Matrix sum',
  'url-encode-decode': 'Encoded URL component',
  'base64-encode-decode': 'Base64 text',
};

function matrixRows(text: string) {
  return text
    .trim()
    .split('\n')
    .map(
      (row) =>
        '[' +
        row
          .trim()
          .split(/[,\s]+/)
          .join(', ') +
        ']',
    )
    .join(' ');
}

function describe(field: Field, raw: string, mode: Mode, input: Values, currency: string) {
  const value = field.options?.find((o) => o.value === raw)?.label;
  if (value) return value;
  if (mode.algorithm === 'matrix' && raw.includes('\n')) return matrixRows(raw);
  if (field.type !== 'number')
    return raw.includes(',') ? '“' + raw.replaceAll('\n', ' / ') + '”' : raw.replaceAll('\n', ' / ');
  const unit = field.unit || '';
  if (['$', 'CAD', '£', 'USD'].includes(unit)) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 4,
    }).format(+raw);
  }
  if (unit === '%') return raw + '%';
  if (unit === 'selected unit') return raw + ' ' + (input.unit === 'mg' ? 'mg/dL' : input.unit);
  if (unit === 'measurement') return raw + ' ' + input.measurementUnit;
  if (unit === 'kg or lb') return raw + (input.units === 'us' ? ' lb' : ' kg');
  if (unit === 'cm or inches') return raw + (input.units === 'us' ? ' in' : ' cm');
  if (mode.algorithm === 'currency' && field.key === 'amount') return raw + ' ' + input.from;
  return readableQuantity([raw, units[unit] ?? unit].filter(Boolean).join(' '));
}

function experimentFields(mode: Mode) {
  return mode.algorithm === 'road-route'
    ? [n('distance', 'One-way distance', 60, 'miles'), n('speed', 'Average speed', 40, 'mph')]
    : mode.fields;
}

export type Reading = {value: number | string; text: string; label: string; metric: Metric};
export type Trial = {input: string; label: string; readings: Reading[]};
export type Series = {
  tool: string;
  slug: string;
  mode: Mode;
  field: string;
  anchor: string;
  setting: string;
  settings: {label: string; value: string}[];
  trials: Trial[];
  currency: string;
};

const varied = (trials: Trial[], i: number) => new Set(trials.map((t) => t.readings[i]?.text)).size > 1;

// Only fixed, published examples are cached. This map never holds a visitor's input.
const cache = new Map<string, Promise<Series>>();
export function studySeries(slug: string, axis: number, setting?: string): Promise<Series> {
  const id = JSON.stringify([slug, axis, setting]);
  const ready = cache.get(id);
  if (ready) return ready;
  const promise = evaluate(slug, axis, setting);
  cache.set(id, promise);
  return promise;
}

async function evaluate(slug: string, axis: number, setting?: string): Promise<Series> {
  const tool = toolMap.get(slug)!;
  const mode = definitionMap.get(slug)!.modes[0];
  const {experiments} = studies[slug];
  const {key, values} = experiments[axis];
  const fixed = experiments[1 - axis].key;
  const fields = experimentFields(mode);
  const initial = mode.algorithm === 'road-route' ? {distance: '60', speed: '40'} : defaults(mode);
  if (slug === 'gpa-calculator') initial.previousGpa = '3.2';
  if (slug === 'ip-subnet-calculator') {
    initial.address = '192.0.2.130';
    if (axis === 1) initial.prefix = '26';
  }
  if (slug === 'credit-card-payoff-calculator' || slug === 'debt-payoff-calculator') {
    initial.debts =
      slug === 'credit-card-payoff-calculator' ? '2400, 17, 80\n3600, 24, 120' : '5000, 12, 150\n10000, 22, 250';
  }
  if (setting && fixed !== key) put(initial, fixed, setting);
  if (mode.algorithm === 'macros') balanceShares(initial, fixed);
  const currency = resolveCalculatorCurrency(slug, mode, 'USD');
  const info = (path: string, raw: string, input: Values) => {
    const field = fields.find((f) => f.key === path.split('.')[0])!;
    if (!field) throw Error(`Unknown study field ${slug}/${path}`);
    if (mode.algorithm === 'toolkit-invoice' && path === 'discount')
      return {label: 'Invoice discount', value: raw + '%'};
    if (rowLabels[path]) return {label: rowLabels[path], value: /\.(amount|cost)$/.test(path) ? '$' + raw : raw};
    const visible = displayField(mode, field, input);
    return {label: visible.label, value: describe(visible, raw, mode, input, currency)};
  };
  const settings = fields
    .filter(
      (f) =>
        f.key !== key &&
        initial[f.key] &&
        isFieldActive(mode, f, initial) &&
        !(mode.algorithm === 'macros' && f.key === (key === 'carbs' ? 'fat' : 'carbs') && key !== 'calories') &&
        f.type !== 'rows' &&
        !['business', 'customer', 'businessDetails', 'documentNumber', 'customerDetails', 'terms'].includes(f.key) &&
        !(mode.algorithm === 'debt-payoff' && f.key === 'debts'),
    )
    .map((f) => info(f.key, initial[f.key], initial));
  const anchor =
    fixed !== key
      ? info(
          fixed,
          setting ??
            (fixed.includes('.')
              ? String(JSON.parse(initial[fixed.split('.')[0]])[Number(fixed.split('.')[1])][fixed.split('.')[2]])
              : initial[fixed]),
          initial,
        )
      : undefined;
  const trials: Trial[] = [];
  for (const raw of values) {
    const inputs = {...initial};
    put(inputs, key, raw);
    if (mode.algorithm === 'macros') balanceShares(inputs, key);
    const model = teachingModel(mode.algorithm, inputs);
    const output = model ? {metrics: model, table: undefined} : await calculate(tool.category, mode, inputs);
    const metrics = [...output.metrics];
    if (mode.algorithm === 'cycle' && inputs.bleeding && output.table) {
      metrics.push(metric('Estimated bleeding end', String(output.table.rows[0].at(-1))));
    }
    const readings = metrics.map((metric) => ({
      value: metric.value,
      text:
        mode.algorithm === 'matrix'
          ? matrixRows(String(metric.value))
          : readableQuantity(formatMetric(metric, currency)),
      label: metric.label === 'Result' ? (resultNames[slug] ?? metric.label) : metric.label,
      metric,
    }));
    if (mode.algorithm === 'quadratic') {
      const discriminant = readings.pop()!;
      const value = readings.map((r) => r.text).join(' and ');
      readings.splice(0, readings.length, discriminant, {
        label: 'Roots',
        value,
        text: value,
        metric: metric('Roots', value),
      });
    }
    trials.push({input: raw, label: info(key, raw, inputs).value, readings});
  }
  // Keep one-field exercises on the same measure for both sets of examples.
  const inputLabel = info(key, values[0], initial).label;
  const indexes = trials[0].readings
    .map((_, i) => i)
    .filter((i) => trials.every((t) => t.readings[i]?.label === trials[0].readings[i].label))
    .filter((i) => trials[0].readings[i].label !== inputLabel || trials[0].readings.length === 1)
    .sort((a, b) => (fixed === key ? 0 : Number(varied(trials, b)) - Number(varied(trials, a))))
    .slice(0, 4);
  for (const trial of trials) trial.readings = indexes.map((i) => trial.readings[i]);
  return {
    tool: tool.title,
    slug,
    mode,
    field: inputLabel,
    settings,
    anchor: anchor?.label ?? '',
    setting: anchor?.value ?? '',
    trials,
    currency,
  };
}
