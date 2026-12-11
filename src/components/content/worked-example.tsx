import copy from '@/data/explanations.json';
import type {ReactNode} from 'react';
import explanationStyles from './explanation.module.css';
import {defaults, type Field, type Mode, type Result} from '@/lib/calculators/types';
import {isFieldActive} from '@/lib/calculators/field-visibility';
import {displayField} from '@/lib/calculators/input-display';
import {formatMetric} from '@/lib/calculators/format-metric';
import {parseRows} from '@/lib/calculators/row-data';
import styles from './worked-example.module.css';

function ExampleRows({field}: {field: Field}) {
  const rows = parseRows(field.default, field.label), columns = field.rowColumns || [];
  if (!rows.length) return 'None';
  return <div className={styles.tableScroll} role="region" aria-label={field.label} tabIndex={0}>
    <table>
      <caption className="sr-only">{field.label}</caption>
      <thead><tr>{columns.map(column => <th key={column.key} scope="col">{column.label}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => {
        const value = row[column.key];
        const label = column.options?.find(option => option.value === String(value))?.label;
        return <td key={column.key} dir="auto">{value === undefined || value === null || String(value).trim() === ''
          ? <span className={styles.blank}>Not entered</span>
          : label ? label : String(value)}</td>;
      })}</tr>)}</tbody>
    </table>
  </div>;
}

export function WorkedExample({mode, result, currency, children}: {
  mode: Mode; result: Result; currency: string; children?: ReactNode;
}) {
  const values = defaults(mode);
  return <section id="example">
    <h2>Worked example</h2>
    {(result.metrics.some(metric => metric.format === 'money') || mode.fields.some(field => /\$|£|USD|CAD/.test(field.unit || ''))) &&
      <p>{`Reference example currency: ${currency}. These fixed examples do not change with your calculator preferences.`}</p>}
    <p>{`Using the ${mode.title} example:`}</p>
    <div className={explanationStyles.step}><span aria-hidden="true">1</span>{copy.inputStep}</div>
    <dl className="worked-inputs">{mode.fields.filter(field => isFieldActive(mode, field, values)).map(field => {
      const displayed = displayField(mode, field, values);
      const options = displayed.options?.filter(option => field.type === 'multiselect'
        ? field.default.split(',').includes(option.value) : option.value === field.default);
      const value = options?.length
        ? options.map(option => option.label).join(' · ')
        : field.default ? field.default : 'Not entered';
      return <div key={field.key} className={field.type === 'rows' ? styles.rowGroup : undefined}>
        <dt>{displayed.label}{displayed.unit ? ` (${displayed.unit})` : ''}</dt>
        <dd dir="auto">{field.type === 'rows' ? <ExampleRows field={displayed}/> : value}</dd>
      </div>;
    })}</dl>
    <div className={explanationStyles.step}><span aria-hidden="true">2</span>{copy.methodStep}</div>
    <p>Use the <a href={'#method-' + mode.id}>{mode.title} formula and assumptions</a> to check how the example produces {result.metrics[0].label.toLowerCase()}.</p>
    <div className={explanationStyles.step}><span aria-hidden="true">3</span>{copy.outputStep}</div>
    <h3>Example result</h3>
    <div className="example-answer">{result.metrics.map(metric => <p key={metric.label}>
      {metric.label}: <strong dir="auto">{formatMetric(metric, currency, 'en-US')}</strong>
    </p>)}</div>
    {result.explanation && <p>{result.explanation}</p>}
    {!!result.notes?.length && <ul className={styles.notes}>{result.notes.map(note => <li key={note}>{note}</li>)}</ul>}
    <p>These are illustrative inputs. Change the values to explore a different scenario.</p>
    {children}
  </section>;
}
