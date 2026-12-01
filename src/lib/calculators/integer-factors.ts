import {gcd, integer, list, result} from './helpers';
import {metric, type Result} from './types';

const displayedRows = 20;

function breakdown(headers: string[], rows: (number | string)[][], total: number): Pick<Result, 'table' | 'notes'> {
  if (!rows.length) return {};
  return {
    table: {headers, rows},
    ...(total > rows.length && {notes: ['The table shows the first 20 rows. The answer uses all inputs.']}),
  };
}

function positiveFactors(value: number) {
  const small: number[] = [], large: number[] = [];
  for (let divisor = 1; divisor * divisor <= value; divisor++) {
    if (value % divisor !== 0) continue;
    small.push(divisor);
    const partner = value / divisor;
    if (partner !== divisor) large.push(partner);
  }
  return small.concat(large.reverse());
}

export function factorPairs(input: number): Result {
  const value = integer(input, 1, 1e12);
  const factors = positiveFactors(value);
  const pairs = Math.ceil(factors.length / 2);
  const rows = factors.slice(0, Math.min(pairs, displayedRows)).map(factor => [factor, value / factor]);
  return {
    ...result(metric('Factors', factors.join(', ')), metric('Factor count', factors.length)),
    ...breakdown(['Factor', 'Paired factor'], rows, pairs),
  };
}

function leastCommonMultiple(values: number[]): Result {
  if (values.includes(0)) {
    return {...result(metric('Least common multiple', 0)), explanation: 'A list containing zero has a least common multiple of zero.'};
  }
  let multiple = Math.abs(values[0]);
  const rows: (number | string)[][] = [];
  for (let i = 1; i < values.length; i++) {
    const value = Math.abs(values[i]);
    const divisor = gcd(multiple, value);
    const next = (multiple / divisor) * value;
    if (!Number.isSafeInteger(next)) throw new Error('Result exceeds exact integer range.');
    if (rows.length < displayedRows) rows.push([divisor, `(${multiple} ÷ ${divisor}) × ${value} = ${next}`]);
    multiple = next;
  }
  return {
    ...result(metric('Least common multiple', multiple)),
    ...breakdown(['Greatest common factor', 'Calculation'], rows, values.length - 1),
  };
}

export function commonIntegerResult(operation: 'lcm' | 'gcd' | 'common-factors', input: string): Result {
  const values = list(input).map(value => integer(value, -1e12, 1e12));
  if (!values.length) throw new Error('Enter numbers separated by commas or spaces.');
  if (operation === 'lcm') return leastCommonMultiple(values);

  const divisor = values.reduce(gcd, 0);
  const greatest = metric('Greatest common factor', divisor);
  if (operation === 'common-factors') {
    if (!divisor) throw new Error('Zero has infinitely many integer factors.');
    return result(metric('Common factors', positiveFactors(divisor).join(', ')), greatest);
  }
  if (!divisor) return result(greatest);
  const rows = values.slice(0, displayedRows).map(value => [value, divisor, value / divisor]);
  return {...result(greatest), ...breakdown(['Dividend', 'Divisor', 'Quotient'], rows, values.length)};
}
