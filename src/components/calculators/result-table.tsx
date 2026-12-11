'use client';
import {useEffect, useId, useState, type ReactNode} from 'react';
import {flushSync} from 'react-dom';
import {Table2,MoveHorizontal} from 'lucide-react';
import {currencyLabel} from '@/lib/preferences';
import {number,money,currencyDigits} from '@/lib/format';
import {useHydrated} from '@/lib/use-hydrated';
import {Button} from '@/components/ui/button';
import type {Result} from '@/lib/calculators/types';
import {ResultSection} from './result-section';
import styles from './result-table.module.css';

export function ResultDataTable({label, caption, children}: {label: string; caption: ReactNode; children: ReactNode}) {
  return <div className={`table-scroll ${styles.scroll}`} tabIndex={0} role="region" aria-label={label}>
    <table className={styles.table}><caption className="sr-only">{caption}</caption>{children}</table>
  </div>;
}

export function ResultTable({table,currency,currencyLabels,moneyColumns=[],previewRows}: {table:NonNullable<Result['table']>;currency:string;currencyLabels:boolean;moneyColumns?:number[];previewRows?:number}) {
  const titleId = useId();
  const hydrated = useHydrated();
  const [expanded, setExpanded] = useState(false);
  const [printing, setPrinting] = useState(false);
  const hasPreview = previewRows !== undefined && table.rows.length > previewRows;
  useEffect(() => {
    if (!hasPreview) return;
    // The browser takes its print snapshot before a batched React update commits.
    const beforePrint = () => flushSync(() => setPrinting(true));
    const afterPrint = () => setPrinting(false);
    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, [hasPreview]);
  const preview = hasPreview && !expanded && !printing;
  const rows = preview ? table.rows.slice(0, previewRows) : table.rows;
  const rowCount = number(table.rows.length, 0, 'en-US');
  const previewCount = number(rows.length, 0, 'en-US');
  const summary = preview ? `Showing ${previewCount} of ${rowCount} rows` : `All ${rowCount} rows`;
  const precision = table.moneyDigits ?? currencyDigits(currency,'en-US');
  const amountFormatter = new Intl.NumberFormat('en-US',{minimumFractionDigits:precision,maximumFractionDigits:precision});
  return <ResultSection id="calculation-table" titleId={titleId} title="Detailed breakdown" icon={<Table2 size={19} aria-hidden="true"/>}
    action={hasPreview ? <Button type="button" variant="secondary" disabled={!hydrated} aria-expanded={expanded} aria-controls={titleId+'-rows'} onClick={() => setExpanded(!expanded)}>
      {expanded ? `Show first ${number(previewRows, 0, 'en-US')} payments` : `Show all ${rowCount} payments`}
    </Button> : summary}
    description={<>{hasPreview ? summary : 'The complete calculation, row by row.'}{currencyLabels&&<> {`Amounts in ${currency}.`}</>}</>}
    hint={<><MoveHorizontal size={15} aria-hidden="true"/>Swipe or scroll horizontally for more columns.</>}>
    <ResultDataTable label="Detailed calculation results" caption={<>Detailed breakdown · {summary}</>}>
        <thead><tr>{table.headers.map((header,index)=><th key={index} scope="col" data-money={currencyLabels&&moneyColumns.includes(index)||undefined}>{currencyLabels?currencyLabel(header,currency):header}</th>)}</tr></thead>
        <tbody id={titleId+'-rows'}>{rows.map((row,rowIndex)=><tr key={rowIndex}>{row.map((cell,columnIndex)=>{
          const isMoney=typeof cell==='number'&&currencyLabels&&moneyColumns.includes(columnIndex);
          return <td key={columnIndex} data-numeric={typeof cell==='number'||undefined} data-money={isMoney||undefined} title={isMoney?money(cell as number,currency,precision,'en-US'):undefined}>{typeof cell==='number'?(isMoney?amountFormatter.format(Math.abs(cell)<.5*10**(-precision)?0:cell):number(cell,undefined,'en-US')):cell}</td>;
        })}</tr>)}</tbody>
    </ResultDataTable>
    {table.rows.length===0&&<p className={styles.empty}>No rows for these inputs.</p>}
  </ResultSection>;
}
