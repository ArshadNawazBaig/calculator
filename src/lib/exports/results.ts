import {csvCell} from '@/lib/calculators/record-csv';
import type {Result} from '@/lib/calculators/types';
import {formatMetric} from '@/lib/calculators/format-metric';
import {resultPresentation} from '@/lib/calculators/result-presentation';
import {currencyDigits,number} from '@/lib/format';
import {currencyText} from '@/lib/preferences';

type Options = {currency:string; currencyLabels:boolean; algorithm?:string; displayNumbers?:boolean};

/** Export the same result snapshot and display precision as the calculator. */
export function resultRows(result:Result, {currency,currencyLabels,algorithm='',displayNumbers=false}:Options) {
  const metrics = result.metrics.map(metric=>[
    metric.label,
    formatMetric(metric,currency),
  ]);
  const moneyColumns=displayNumbers&&currencyLabels?resultPresentation(result,algorithm).moneyColumns:[];
  const precision=result.table?.moneyDigits??currencyDigits(currency);
  const amounts=new Intl.NumberFormat('en-US',{minimumFractionDigits:precision,maximumFractionDigits:precision});
  const table = result.table && [
    result.table.headers.map(header=>currencyLabels?currencyText(header,currency):header),
    ...result.table.rows.map(row=>row.map((value,index)=>typeof value==='number'
      ? moneyColumns.includes(index)?amounts.format(Math.abs(value)<.5*10**(-precision)?0:value):number(value,undefined,'en-US',displayNumbers)
      : value)),
  ];
  return {metrics,table};
}

export function resultCsv(result:Result, options:Options):Blob {
  const {metrics,table} = resultRows(result,{...options,displayNumbers:false});
  const rows = table ?? [['Result','Value'],...metrics];
  if(options.currencyLabels)rows.unshift(['Currency',options.currency]);
  const cell = csvCell;
  return new Blob(['\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
}

/** Keep the URL alive for both the download and the visible save/retry link. */
export function downloadFile(url:string, name:string) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  anchor.target = '_blank';
  anchor.rel = 'noopener';
  anchor.hidden = true;
  document.body.append(anchor);
  try { anchor.click(); } finally { anchor.remove(); }
}

// An in-flight mobile download may still be reading a retired URL.
export function releaseDownload(url:string) {
  window.setTimeout(()=>URL.revokeObjectURL(url),60_000);
}
