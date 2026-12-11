import {describe, expect, it} from 'vitest';
import {healthSuite} from '@/lib/health-suite';
import {definitionMap} from '@/lib/calculators/registry';
import {calculate} from '@/lib/calculators/engine';
import {defaults} from '@/lib/calculators/types';
import {displayField, updateInputs} from '@/lib/calculators/input-display';

describe('US and metric health calculations', () => {
  it.each(healthSuite)('opens $title in customary units and preserves a measurement across a switch', async tool => {
    const mode = definitionMap.get(tool.slug)!.modes[0];
    const us = defaults(mode);
    expect(us.units).toBe('us');
    expect(us.height).toBe('68.9');
    const metric = updateInputs(mode, us, 'units', 'metric');
    expect(Number(metric.height)).toBeCloseTo(68.9 * 2.54, 8);
    const back = updateInputs(mode, metric, 'units', 'us');
    expect(Number(back.height)).toBeCloseTo(68.9, 8);
    const height = mode.fields.find(field => field.key === 'height')!;
    expect(displayField(mode, height, us).unit).toBe('inches');
    const a = (await calculate('health', mode, us)).metrics[0];
    const b = (await calculate('health', mode, metric)).metrics[0];
    expect(Number(a.value) * (a.unit === 'lb' && b.unit === 'kg' ? .45359237 : 1)).toBeCloseTo(Number(b.value), 6);
  });

  it('keeps shared adult tools on their original units and shows fat mass in the selected weight unit', async () => {
    expect(defaults(definitionMap.get('calorie-calculator')!.modes[0]).units).toBe('metric');
    const mode = definitionMap.get('body-fat-calculator')!.modes[0];
    const example = {...defaults(mode), height: '70', weight: '180', waist: '36', neck: '16'};
    const result = await calculate('health', mode, example);
    expect(result.metrics[0].value).toBeCloseTo(19.429, 3);
    expect(result.metrics.find(item => item.label === 'Estimated fat mass')?.unit).toBe('lb');
    expect(updateInputs(mode, {...example, waist: ''}, 'units', 'metric').waist).toBe('');
  });
});
