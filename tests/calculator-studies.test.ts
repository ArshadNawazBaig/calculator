import {describe, expect, it} from 'vitest';
import counties from '@/data/mortgage-counties.json';
import {studies} from '@/data/calculator-studies';
import {countyComparisons} from '@/data/calculator-studies/state-comparisons';
import {lessonsFor} from '@/data/calculator-studies/lessons';
import {definitionMap, definitions} from '@/lib/calculators/registry';
import {calculate} from '@/lib/calculators/engine';
import {defaults} from '@/lib/calculators/types';
import {stateMortgageDefinition} from '@/lib/calculators/state-mortgage-definition';
import {stateBuyerGuide} from '@/lib/state-buyer-guide';
import {benchmarkPercent, mortgageStates} from '@/lib/mortgage-states';
import {studyGuide} from '@/lib/studies/guide';
import {readableQuantity, studySeries} from '@/lib/studies/series';

describe('Published calculator examples', () => {
  it('covers the catalog with distinct questions, answers and appropriate cross-links', () => {
    expect(Object.keys(studies).sort()).toEqual(definitions.map((d) => d.slug).sort());
    for (const key of ['question', 'answer', 'context'] as const) {
      const items = Object.values(studies)
        .map((item) => item[key])
        .filter(Boolean);
      expect(new Set(items).size).toBe(items.length);
      if (key !== 'context') expect(items).toHaveLength(definitions.length);
    }
    for (const [slug, entry] of Object.entries(studies)) {
      expect(new Set([slug, ...entry.connections]).size, slug).toBe(entry.connections.length + 1);
      for (const target of entry.connections) expect(definitionMap.has(target), target).toBe(true);
      for (const step of entry.experiments) expect(new Set(step.values).size, slug).toBe(step.values.length);
    }
  });

  it.each(Object.keys(studies))('%s has reproducible tables and working mode links', async (slug) => {
    const {sections, applications} = await studyGuide(slug);
    const chapters = [...lessonsFor(slug), ...sections, ...applications];
    expect(new Set(chapters.map((c) => c.id)).size).toBe(chapters.length);
    expect(JSON.stringify(chapters)).not.toMatch(/\b(?:undefined|Infinity|NaN)\b/);
    for (const chapter of chapters) {
      for (const {href} of chapter.links || []) {
        if (!href.startsWith('/')) continue;
        const [path, fragment] = href.slice(1).split('#mode-');
        expect(
          definitionMap.get(path)?.modes.some((m) => m.id === fragment),
          href,
        ).toBe(true);
      }
      if (!chapter.table) continue;
      const {headers, rows} = chapter.table;
      expect(new Set(headers).size).toBe(headers.length);
      expect(rows.every((r) => r.length === headers.length && r.every((cell) => cell.trim()))).toBe(true);
    }
    const [first, second, combined] = sections.map((s) => s.table!);
    if (sections[2].id === 'reverse-comparison') {
      expect(first.headers[1]).toBe(second.headers[1]);
      expect(combined.headers[0]).toBe(first.headers[1]);
    } else {
      expect(new Set(combined.rows.flatMap((r) => r.slice(1))).size).toBeGreaterThan(1);
    }
  });

  it('preserves exact and date outputs, and keeps random tools deterministic', async () => {
    expect(readableQuantity('1 years, 11 months, 1 days')).toBe('1 year, 11 months, 1 day');
    expect(readableQuantity('1.1 years')).toBe('1.1 years');
    const matrix = await studySeries('matrix-calculator', 0);
    expect(matrix.trials[0].readings[0].text).toBe('[6, 6] [7, 9]');
    const large = await studySeries('big-number-calculator', 0);
    expect(large.trials[1].readings[0].text).toBe('10000000000000001');
    const dates = await studySeries('period-calculator', 1);
    expect(dates.trials[0].readings[0].label).toBe('Estimated bleeding end');
    const dice = await studySeries('dice-roller', 1, '6');
    const twoDice = dice.trials.find((t) => t.input === '2')!;
    expect(twoDice.readings.find((r) => r.label === 'Ordered outcomes')?.value).toBe(36);
    const passwords = await studySeries('password-generator', 0);
    expect(passwords.trials.every((t) => t.readings.every((r) => typeof r.value === 'number'))).toBe(true);
  });
});

describe('State buyer guides', () => {
  it.each(mortgageStates)('uses the published calculator values for $name', async (state) => {
    const areas = counties[state.code as keyof typeof counties];
    const {summary, chapters} = stateBuyerGuide(state, areas);
    const loan = stateMortgageDefinition(state, areas).modes[0];
    const payment = await calculate('finance', loan, defaults(loan));
    const dollars = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
    expect(summary).toContain(state.name + ' mortgage calculator');
    expect(summary).toContain(dollars.format(Number(payment.metrics[0].value)));
    expect(JSON.stringify(chapters)).not.toMatch(/\b(?:NaN|Infinity|undefined)\b/);
    const rows = chapters.find((c) => c.id === 'county-payment')!.table!.rows;
    expect(rows.length).toBeGreaterThan(1);
    const ordered = areas
      .filter((a) => rows.some((r) => r[0] === a.name))
      .sort((a, b) => benchmarkPercent(a)! - benchmarkPercent(b)!);
    const low = ordered[0],
      high = ordered.at(-1)!;
    const values = [low.homeValue!, high.homeValue!, low.annualTax!, high.annualTax!];
    values.push(Math.abs(values[0] - values[1]), Math.abs(values[2] - values[3]), Math.abs(values[2] - values[3]) / 12);
    const observation = countyComparisons[state.code];
    expect(observation).toBeTruthy();
    for (const match of observation.matchAll(/\$([\d,]+)/g)) {
      expect(values, observation).toContain(Number(match[1].replaceAll(',', '')));
    }
    for (const [name, rate, monthly] of rows) {
      const area = areas.find((a) => a.name === name)!;
      const benchmark = benchmarkPercent(area);
      expect(benchmark).not.toBeNull();
      expect(rate).toBe(benchmark!.toFixed(3) + '%');
      expect(monthly).toBe(dollars.format((state.medianSalePrice * benchmark!) / 1200));
    }
    const down = chapters.find((c) => c.id === 'down-payment-options')!.table!.rows;
    expect(down.find((row) => row[0] === '10%')!.at(-1)).toBe(dollars.format(Number(payment.metrics[0].value)));
    expect(down.find((row) => row[0] === '20%')![4]).toBe('$0.00');
  });
});
