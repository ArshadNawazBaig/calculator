import {bodyMeasurementBounds} from './body-measurements';
import {parseRows} from './row-data';
import type {ExpressionContext} from './expression-engine';
import {prepareMathInputs,mathOutputUnits} from './math-inputs';
import {isFieldActive} from "./field-visibility";
import type {CategoryId} from "@/lib/site";
import type {Mode,Result,Values} from "./types";
export async function calculate(category:CategoryId,mode:Mode,values:Values,context:ExpressionContext={}):Promise<Result>{
 values={...values};if(mode.algorithm==='molecular-weight'&&values.preset&&values.preset!=='custom')values.formula=values.preset;for(const original of mode.fields){const field=bodyMeasurementBounds(original,values.units);if(!isFieldActive(mode,field,values)){values[field.key]=field.default;continue;}const v=values[field.key]??"";if(!field.optional&&!v.trim())throw new Error(`${field.label} is required.`);if(field.type==='rows')for(const row of parseRows(v,field.label)){if(Object.values(row).some(value=>!['string','number','boolean'].includes(typeof value)))throw Error(`${field.label} rows must contain simple text or numeric values.`);}if(field.type==="number"&&v.trim()){const n=Number(v);if(!Number.isFinite(n))throw new Error(`${field.label} must be a finite number.`);if(field.min!==undefined&&n<field.min)throw new Error(`${field.label} must be at least ${field.min}.`);if(field.max!==undefined&&n>field.max)throw new Error(`${field.label} must be at most ${field.max}.`);}if(field.options&&field.type==="multiselect"&&v.split(",").filter(Boolean).some(value=>!field.options!.some(o=>o.value===value)))throw new Error(`Select valid ${field.label.toLowerCase()}.`);if(field.options&&field.type!=="multiselect"&&!field.options.some(o=>o.value===v))throw new Error(`Select a valid ${field.label.toLowerCase()}.`);}
 if(mode.algorithm==='state-mortgage'||mode.algorithm==='state-property-tax')return (await import('./state-mortgage')).calculateStateScenario(mode,values);
 if(mode.algorithm==='road-route')return (await import('./road-route')).runRoadRoute(values);
 if(category==='everyday'&&['base64','base64-charset'].includes(mode.algorithm))return (await import('./base64-codec')).runBase64Text(values);
 const r=mode.algorithm.startsWith('pet-')
  ? (await import('./pet-engine')).runPet(mode,values)
  : mode.algorithm.startsWith('toolkit-')
  ? (await import('./toolkit-engine')).runToolkit(mode.algorithm,values)
  : await (category==="math"?await import("./math-engine"):category==="finance"?await import("./finance-engine"):category==="health"?await import("./health-engine"):await import("./everyday-engine")).run(mode.algorithm,category==="math"?prepareMathInputs(mode,values):values,context);
 if(r.metrics.some(metric=>metric.numericText&&/NaN|Infinity/.test(String(metric.value))))throw new Error("These inputs do not produce a finite result. Check the values and formula limits.");
 for(const value of [...r.metrics.map(m=>m.value),...(r.table?.rows.flat()||[]),...(r.chart?.map(p=>p.value)||[])])if(typeof value==="number"&&!Number.isFinite(value))throw new Error("These inputs do not produce a finite result. Check the values and formula limits.");
 if(mode.primaryMetrics){const preferred=mode.primaryMetrics.flatMap(label=>r.metrics.filter(metric=>metric.label===label));r.metrics=[...preferred,...r.metrics.filter(metric=>!mode.primaryMetrics!.includes(metric.label))];}
 return category==="math"?mathOutputUnits(r,values.outputUnit):r;
}
