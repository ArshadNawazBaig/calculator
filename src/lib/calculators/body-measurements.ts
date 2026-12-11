import {metric, type Definition, type Field} from './types';

export function bodyMassMetric(label: string, kilos: number, units: string) {
  return metric(label, units === 'us' ? kilos / .45359237 : kilos, 'number', units === 'us' ? 'lb' : 'kg');
}

function metricPerUS(unit?: string) {
  if (unit === 'kg or lb') return .45359237;
  if (unit === 'cm or inches') return 2.54;
}

export function changeBodyMeasurement(value: string, unit: string | undefined, toUS: boolean) {
  const factor = metricPerUS(unit);
  if (!factor || !value.trim() || !Number.isFinite(Number(value))) return value;
  return String(Number((toUS ? Number(value) / factor : Number(value) * factor).toPrecision(12)));
}

export function bodyMeasurementBounds(field: Field, units: string) {
  const factor = metricPerUS(field.unit);
  if (units !== 'us' || !factor) return field;
  return {...field, min: field.min === undefined ? undefined : Number((field.min / factor).toPrecision(12)),
    max: field.max === undefined ? undefined : Number((field.max / factor).toPrecision(12))};
}

export function applyUSBodyDefaults(definition: Definition) {
  definition.modes = definition.modes.map(mode => {
    if (!mode.fields.some(field => field.key === 'units' && field.default === 'metric')) return mode;
    return {...mode, fields: mode.fields.map(field => {
      if (field.key === 'units') return {...field, default: 'us'};
      if (!metricPerUS(field.unit)) return field;
      const value = Number(changeBodyMeasurement(field.default, field.unit, true));
      return {...field, default: String(Number(value.toFixed(1)))};
    })};
  });
}
