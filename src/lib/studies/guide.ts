import type {GuidanceSection} from '@/components/content/calculator-guidance';
import {studies} from '@/data/calculator-studies';
import {formatMetric} from '@/lib/calculators/format-metric';
import {randomTools} from '@/lib/calculators/registry';
import {exampleNotes, readableQuantity, studySeries, type Reading, type Series, type Trial} from './series';

const plain = (label: string) => (/^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label);
const join = (items: string[]) => new Intl.ListFormat('en', {style: 'long', type: 'conjunction'}).format(items);
const short = (s: string) => s.replaceAll('\n', ' / ');
const result = (t: Trial, index = 0) => short(t.readings[index].text);
const label = (t: Trial, index = 0) => plain(t.readings[index].label);
const same = (a: Reading, b: Reading) =>
  a.metric.format === b.metric.format && a.metric.unit === b.metric.unit && a.label === b.label;
const numeric = (v: number | string): v is number => typeof v === 'number' && Number.isFinite(v);
const fieldNames: Record<string, string> = {
  To: 'the destination unit',
  From: 'the starting unit',
  Value: 'the input value',
  Number: 'the number',
};
const field = (s: Series) => fieldNames[s.field] ?? plain(s.field);
const lines = (...items: (string | undefined)[]) => items.filter((line): line is string => !!line);

function amount(s: Series, r: Reading, n: number) {
  if (r.metric.format === 'percent')
    return (
      Math.abs(n).toLocaleString('en-US', {maximumFractionDigits: 4}) +
      (Math.abs(n) === 1 ? ' percentage point' : ' percentage points')
    );
  return readableQuantity(formatMetric({...r.metric, value: Math.abs(n), displayValue: undefined}, s.currency));
}

function difference(s: Series, a: Trial, b: Trial, index = 0) {
  const before = a.readings[index],
    after = b.readings[index];
  if (!before || !after || !same(before, after) || !numeric(before.value) || !numeric(after.value)) return '';
  if (before.text === after.text) return '';
  const delta = after.value - before.value;
  return `${delta > 0 ? 'an increase' : 'a decrease'} of ${amount(s, before, delta)}`;
}

function setup(s: Series) {
  const settings = s.settings
    .filter((item) => item.label !== s.anchor && item.value && !['0', '$0', '0%'].includes(item.value))
    .map((f) => `${plain(f.label).replace(/\?$/, '')} = ${short(f.value)}`);
  const note =
    s.mode.algorithm === 'macros'
      ? s.field === 'Carbohydrate share'
        ? 'Leave the protein share unchanged. Adjust the fat share to make the three percentages add up to 100% in each row.'
        : ['Protein share', 'Fat share'].includes(s.field)
          ? `As you change ${field(s)}, adjust the carbohydrate percentage to keep the split at 100%. Leave the third percentage alone.`
          : 'Keep the same percentages throughout. Together they account for all of the energy in each row.'
      : s.slug === 'credit-card-payoff-calculator'
        ? 'The first card has a $2,400 balance, 17% APR and an $80 minimum. The second has a $3,600 balance, 24% APR and a $120 minimum. Keep both minimum payments in the budget.'
        : exampleNotes[s.mode.algorithm];
  return [
    s.anchor ? `Keep “${s.anchor}” at ${s.setting}.` : '',
    settings.length ? `Use these settings for “${s.mode.title}” — ${join(settings)}.` : '',
    note,
  ]
    .filter(Boolean)
    .join(' ');
}

function table(s: Series, caption: string): NonNullable<GuidanceSection['table']> {
  return {
    caption,
    headers: [s.field, ...s.trials[0].readings.map((r) => (r.label === s.field ? r.label + ' (result)' : r.label))],
    rows: s.trials.map((t) => [t.label, ...t.readings.map((r) => short(r.text))]),
  };
}

function endpoints(s: Series) {
  const a = s.trials[0],
    b = s.trials.at(-1)!;
  const delta = difference(s, a, b);
  if (result(a) === result(b)) {
    const other = s.trials.find((t) => result(t) !== result(a));
    return other
      ? `At both ends of this comparison, ${label(a)} comes to ${result(a)}. Inside the range, ${other.label} gives ${result(other)}. Looking only at the endpoints would miss that change.`
      : `The displayed result for ${label(a)} stays at ${result(a)} throughout this set. Changing ${field(s)} alone makes no visible difference to this output at the precision shown.`;
  }
  return `At ${a.label}, the result for ${label(a)} is ${result(a)}. Replace the entry for ${field(s)} with ${b.label} and the result becomes ${result(b)}${delta ? ', ' + delta : ''}.`;
}

// Comparing adjacent increments is meaningful only for equal steps in a single unit.
function spacing(s: Series) {
  const rows = s.trials;
  const x = rows.map((t) => Number(t.input));
  const y = rows.map((t) => t.readings[0]);
  if (rows.length < 3 || !x.every(Number.isFinite) || !y.every((v) => numeric(v.value) && same(v, y[0]))) return '';
  const intervals = x.slice(1).map((v, i) => v - x[i]);
  if (intervals.some((v) => v <= 0 || Math.abs(v - intervals[0]) > 1e-8)) return '';
  const changes = y.slice(1).map((v, i) => Number(v.value) - Number(y[i].value));
  const deltas = changes.map(Math.abs);
  const max = Math.max(...deltas),
    min = Math.min(...deltas);
  if (max < 1e-7) return '';
  const amounts = (n: number) => amount(s, y[0], n);
  if (max - min < max * 1e-7 && (changes.every((v) => v > 0) || changes.every((v) => v < 0))) {
    return `The steps from ${rows[0].label} to ${rows[1].label} and from ${rows.at(-2)!.label} to ${rows.at(-1)!.label} are equally wide. Each moves ${label(rows[0])} by about ${amounts(max)}. That regular spacing gives a quick check on a value copied from the middle of the table.`;
  }
  const big = deltas.indexOf(max),
    small = deltas.indexOf(min);
  if (amounts(max) === amounts(min) || y[big].text === y[big + 1].text) return '';
  return `The size of each input step stays the same, but its effect varies. The step from ${rows[big].label} to ${rows[big + 1].label} moves ${label(rows[0])} by about ${amounts(max)}. Between ${rows[small].label} and ${rows[small + 1].label} the difference is ${amounts(min)}. Applying one fixed adjustment to every row would miss that pattern.`;
}

function secondReading(s: Series) {
  const start = s.trials[0],
    end = s.trials.at(-1)!;
  if (start.readings.length < 2) return '';
  const idx = start.readings.findIndex((r, i) => i > 0 && r.text !== end.readings[i].text);
  if (idx < 0)
    return `One detail stays the same at both ends. The figure for ${label(start, 1)} is ${result(start, 1)} with either ${start.label} or ${end.label} entered for ${field(s)}. Checking that column alone would leave the two cases indistinguishable.`;
  const diff = difference(s, start, end, idx);
  return `Compare the same rows under “${start.readings[idx].label}”. The entry for ${start.label} shows ${result(start, idx)}, while the one for ${end.label} shows ${result(end, idx)}${diff ? ', ' + diff : ''}. That gives you a second way to check which result belongs to which input.`;
}

function checkpoint(s: Series) {
  const rows = s.trials;
  const test = rows[Math.floor(rows.length / 2)];
  const matches = rows.filter((t) => result(t) === result(test));
  if (matches.length > 1) {
    const other = matches.find((t) => t !== test)!;
    return `Could you recover the original entry from the result alone? In this set, ${test.label} and ${other.label} both give ${result(test)} for ${label(test)}. The displayed answer leaves more than one possibility. Save the original inputs if you need to reproduce the calculation later.`;
  }
  const detail = test.readings.slice(1, 3).map((_, i) => `${label(test, i + 1)} of ${result(test, i + 1)}`);
  return `Try reading the comparison backward. Which of the listed entries gives ${result(test)} for ${label(test)}? Only ${test.label} produces that displayed result in this set.${detail.length ? ' The same row also shows ' + join(detail) + '.' : ''} That identifies a match among the examples. Values between the listed entries have not been tested here.`;
}

function comparisonIntro(s: Series) {
  const values = join(s.trials.map((t) => t.label));
  if (s.mode.algorithm === 'road-route')
    return `After the Mileage Calculator finds a route, how can you check whether its estimated travel time looks reasonable? Take five sample distances — ${values}. The first table uses a constant average speed to give you a rough travel time for each distance.`;
  if (randomTools.has(s.slug))
    return `What can you predict about the ${s.tool} before using it? Compare ${field(s)} at ${values}. These examples count what the settings allow. You can work through them on paper without generating a single result or expecting a particular draw.`;
  return `In the ${s.tool}, choose “${s.mode.title}” and load the example values. Try these entries for ${field(s)} one at a time — ${values}. The table keeps the original results in view while you try your own numbers above.`;
}

function firstStudy(s: Series): GuidanceSection {
  return {
    id: 'worked-comparison',
    title: `How does the result change with ${field(s)}?`,
    paragraphs: lines(comparisonIntro(s), setup(s), endpoints(s), spacing(s), secondReading(s)),
    table: table(s, `${s.tool} examples by ${field(s)}`),
    links: [{label: 'Return to the inputs', href: '#calculator-inputs'}],
  };
}

function secondStudy(s: Series, first: Series): GuidanceSection {
  const a = s.trials[0],
    last = s.trials.at(-1)!;
  const mid = s.trials[Math.floor(s.trials.length / 2)];
  const shared = first.field === s.field;
  const delta = difference(s, a, last);
  return {
    id: 'checking-the-result',
    title: shared ? `A second set of examples for ${s.tool}` : `What happens when you change ${field(s)} instead?`,
    paragraphs: lines(
      shared
        ? `Consider a different set of entries for “${s.field}”. Try the case with ${mid.label} before looking at the results. What would you expect to see under “${mid.readings[0].label}”?`
        : `Return to the original settings before starting this comparison. In the first table you changed ${field(first)}. Here the question is how ${label(a)} responds when you change ${field(s)}. Keep “${s.anchor}” at ${s.setting}.`,
      `For the row beginning with ${a.label}, look for ${result(a)} under “${a.readings[0].label}”. At the other end of the table, ${last.label} gives ${result(last)}.${delta ? ' Across the two entries that is ' + delta + '.' : ''}`,
      s.mode.algorithm === 'macros' ? setup(s) : '',
      spacing(s),
      checkpoint(s),
    ),
    table: table(s, `${s.tool} · second comparison of ${label(a)}`),
  };
}

function pairedStudy(low: Series, high: Series): GuidanceSection {
  const available = low.trials[0].readings.filter((r) =>
    high.trials.every((row) => row.readings.some((v) => v.label === r.label)),
  );
  const target =
    available.find(
      (r) =>
        new Set([...low.trials, ...high.trials].map((t) => t.readings.find((v) => v.label === r.label)?.text)).size > 1,
    ) ?? available[0];
  if (!target) throw Error('No common output for ' + low.slug);
  const rows = low.trials.map((t, i) => {
    const a = t.readings.find((r) => r.label === target.label)!;
    const b = high.trials[i].readings.find((r) => r.label === target.label)!;
    return {trial: t, left: a, right: b};
  });
  const title = plain(target.label);
  const a = rows[0],
    b = rows.at(-1)!;
  const changed = rows.filter((row) => row.left.text !== row.right.text);
  const outcome =
    changed.length === rows.length
      ? `The two columns give different answers for all ${rows.length} listed entries. In this example, choosing the right value for ${plain(low.anchor)} matters even if you know ${field(low)} exactly.`
      : changed.length === 0
        ? `The answers in these columns match at every listed value. Here the choice between ${low.setting} and ${high.setting} makes no visible difference to ${title}. That observation applies to this output under these settings. Other columns in the complete result can still differ.`
        : `Some pairs match and others do not. At ${changed[0].trial.label} the two results are ${changed[0].left.text} and ${changed[0].right.text}. A single matching example would have missed the difference.`;
  let detail = '';
  if (rows.every((r) => numeric(r.left.value) && numeric(r.right.value) && same(r.left, r.right)) && changed.length) {
    const gaps = rows.map((r) => Math.abs(Number(r.left.value) - Number(r.right.value)));
    const big = gaps.indexOf(Math.max(...gaps)),
      small = gaps.indexOf(Math.min(...gaps));
    const span = (i: number) => amount(low, rows[i].left, gaps[i]);
    detail =
      span(big) === span(small)
        ? `The absolute gap between the two settings is about ${span(big)} at each listed value of ${field(low)}. Read both columns down from the first row to the last to see what changes while that difference holds.`
        : `Among the entries shown, the largest absolute difference is about ${span(big)} at ${rows[big].trial.label}. The smallest is ${span(small)} at ${rows[small].trial.label}. The comparison uses the underlying figures before rounding for display.`;
  }
  return {
    id: 'paired-comparison',
    title: `Comparing ${plain(low.anchor)} and ${field(low)} together`,
    paragraphs: lines(
      `Suppose both inputs differ between two calculations. One uses ${a.trial.label} for ${field(low)} and ${low.setting} for ${plain(low.anchor)}. The other uses ${b.trial.label} and ${high.setting}, respectively. The result for ${title} goes from ${a.left.text} to ${b.right.text}. How much of that change belongs to each input?`,
      `First read down the column headed ${low.setting}. Moving from ${a.trial.label} to ${b.trial.label} takes the answer from ${a.left.text} to ${b.left.text}. Now move across that last row to ${high.setting}. The result there is ${b.right.text}. Each move changes just one of the two settings under study.`,
      `Try the same comparison in the other order. Stay on the first row and move from ${low.setting} to ${high.setting}. The intermediate answer is ${a.right.text}. Follow the new column down to ${b.trial.label} and you reach ${b.right.text} again. The corners describe the same starting and ending cases, while the intermediate values answer different questions.`,
      outcome,
      detail,
    ),
    table: {
      caption: `${target.label} at ${low.setting} and ${high.setting} for “${low.anchor}”`,
      headers: [low.field, low.setting, high.setting],
      rows: rows.map((r) => [r.trial.label, short(r.left.text), short(r.right.text)]),
    },
  };
}

function singleFieldStudy(s: Series, other: Series): GuidanceSection {
  const all = [...s.trials, ...other.trials];
  const exemplars = [...new Map(all.map((t) => [t.input, t])).values()];
  const rows = exemplars.map((t) => [result(t), t.label]);
  const matches = new Map<string, string[]>();
  for (const [out, value] of rows) matches.set(out, [...(matches.get(out) || []), value]);
  const ambiguous = [...matches].find(([, v]) => v.length > 1);
  const first = exemplars[0],
    last = exemplars.at(-1)!;
  return {
    id: 'reverse-comparison',
    title: `Can you identify the original ${field(s)} from the answer?`,
    paragraphs: lines(
      `If you know the result but have lost the original entry, try working backward. The two examples above contain ${exemplars.length} distinct entries for ${field(s)}. There are ${matches.size} different displayed answers for ${label(first)} among them.`,
      ambiguous
        ? `Take ${ambiguous[0]}. The possible entries include ${join(ambiguous[1])}. Seeing the same answer twice gives you a useful warning. Recording just the final result loses information about which calculation produced it.`
        : `Here, each answer points to a single entry in the example list. That is a property of this particular set. Other inputs may give the same answer, especially if you rounded the number or changed how you entered the problem.`,
      `Cover the input column and try two checks. Start with ${result(first)}, then try ${result(last)}. The first goes with ${first.label} and the second goes with ${last.label}. To check the match, enter the candidate value in the original calculation and compare all the reported information, including any units and signs.`,
    ),
    table: {
      caption: `Looking up the original entry in these ${s.tool} examples`,
      headers: [first.readings[0].label, s.field],
      rows: [...matches].map(([value, inputs]) => [value, join(inputs)]),
    },
  };
}

function relatedStudy(s: Series, position: number): GuidanceSection {
  const {question, answer} = studies[s.slug];
  const first = s.trials[0],
    last = s.trials.at(-1)!;
  const middle = s.trials[Math.floor(s.trials.length / 2)];
  const delta = difference(s, first, last);
  const focus = middle.readings.slice(0, 3).map((_, i) => `${label(middle, i)} = ${result(middle, i)}`);
  let explanation: string[];
  switch (position) {
    case 0:
      explanation = lines(
        `Take the case where ${field(s)} is ${middle.label}. Under the assumptions in this example, the figures to look for are ${join(focus)}.`,
        endpoints(s),
        secondReading(s) || spacing(s),
      );
      break;
    case 1:
      explanation = lines(
        `Start at the top of the table with ${first.label} in the field for ${field(s)}. The corresponding result for ${label(first)} is ${result(first)}. Work down to ${last.label} and the answer is ${result(last)}${delta ? ', ' + delta : ''}.`,
        spacing(s) || secondReading(s),
      );
      break;
    case 2:
      explanation = lines(
        `The worked comparison uses ${join(s.trials.map((t) => t.label))} for ${field(s)}. The first and last cases give ${result(first)} and ${result(last)}, respectively, for ${label(first)}.`,
        checkpoint(s),
      );
      break;
    case 3:
      explanation = lines(
        `For a concrete example, enter ${middle.label} for ${field(s)} and look at ${label(middle)}. The result is ${result(middle)}. If you used ${first.label} instead, the same calculation would give ${result(first)}. The remaining rows put those two answers in context.`,
        secondReading(s) || spacing(s),
      );
      break;
    default:
      explanation = lines(endpoints(s), spacing(s) || checkpoint(s));
  }
  return {
    id: 'application-' + s.slug,
    title: question,
    paragraphs: lines(answer, setup(s), ...explanation),
    table: table(s, `${s.tool} · ${s.mode.title}`),
    links: [{label: `Open the ${s.tool}`, href: '/' + s.slug + '#mode-' + s.mode.id}],
  };
}

export async function studyGuide(slug: string) {
  const {experiments, connections} = studies[slug];
  const [first, second] = await Promise.all([studySeries(slug, 0), studySeries(slug, 1)]);
  const sections = [firstStudy(first), secondStudy(second, first)];
  if (experiments[0].key !== experiments[1].key) {
    const values = experiments[1].values;
    sections.push(pairedStudy(await studySeries(slug, 0, values[0]), await studySeries(slug, 0, values.at(-1))));
  } else sections.push(singleFieldStudy(first, second));
  const applications = await Promise.all(
    connections.map(async (topic, position) => {
      const readers = audiences.get(topic)!;
      const index = readers.indexOf(slug);
      const axis = index % 2;
      const setup = studies[topic].experiments[1 - axis];
      const setting =
        setup.key === studies[topic].experiments[axis].key
          ? undefined
          : setup.values[Math.floor(index / 2) % setup.values.length];
      return relatedStudy(await studySeries(topic, axis, setting), position);
    }),
  );
  return {sections, applications};
}

// Walk through both variables and the available settings across the linked lessons.
const audiences = new Map<string, string[]>();
for (const [slug, study] of Object.entries(studies)) {
  for (const topic of study.connections) audiences.set(topic, [...(audiences.get(topic) || []), slug]);
}
