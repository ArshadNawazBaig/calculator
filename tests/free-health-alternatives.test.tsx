import {describe, expect, it} from 'vitest';
import {calculate} from '@/lib/calculators/engine';
import {definitionMap} from '@/lib/calculators/registry';
import {runTalkTest} from '@/lib/calculators/talk-test';

const mode = definitionMap.get('target-heart-rate-calculator')!.modes.find(m => m.id === 'talk-test')!;

describe('CDC talk-test alternative', () => {
  it.each([
    ['conversation', 'Moderate relative intensity'],
    ['few-words', 'Vigorous relative intensity'],
    ['unsure', 'Not classified'],
  ])('reports the published speech pattern for %s without inventing a pulse', async (speech, expected) => {
    const result = await calculate('health', mode, {speech});
    expect(result.metrics[0].value).toBe(expected);
    expect(result.metrics.some(m => m.unit === 'beats/min' || typeof m.value === 'number')).toBe(false);
    expect(result.notes?.join(' ')).toContain('Source: CDC.');
    if (speech === 'unsure') expect(result.notes?.join(' ')).toContain('does not establish an intensity level');
  });
  it('rejects unknown responses through dispatch and direct evaluation', async () => {
    await expect(calculate('health', mode, {speech: 'unknown'})).rejects.toThrow();
    expect(() => runTalkTest({speech: 'constructor'})).toThrow('Choose a supported talk-test response.');
  });
});
