import Link from '@/components/document-link';
import {definitionMap, toolMap} from '@/lib/calculators/registry';
import {isFieldActive} from '@/lib/calculators/field-visibility';
import {defaults} from '@/lib/calculators/types';
import {displayField} from '@/lib/calculators/input-display';
import copy from '@/data/explanations.json';
import styles from './explanation.module.css';

export function ToolChooser({slugs}: {slugs: string[]}) {
  const text = copy;
  const tools = [...new Set(slugs)].flatMap(slug => {const definition = definitionMap.get(slug), tool = toolMap.get(slug); return definition && tool ? [{definition,tool}] : [];});
  if (!tools.length) return null;
  return <section className={styles.panel} data-tool-chooser>
    <h2>{text.comparison}</h2>
    <div className={styles.scroll} role="region" aria-label={text.comparison} tabIndex={0}><table className={styles.table}>
      <thead><tr><th scope="col">{text.choose}</th><th scope="col">{text.inputStep}</th><th scope="col">{text.methodStep}</th></tr></thead>
      <tbody>{tools.map(({definition,tool}) => {const mode = definition.modes[0], values = defaults(mode); return <tr key={tool.slug}>
        <th scope="row"><Link href={`/${tool.slug}#mode-${mode.id}`}>{tool.title}</Link><p>{mode.title}</p></th>
        <td><ul>{mode.fields.filter(field => isFieldActive(mode,field,values)).map(field => {const shown = displayField(mode,field,values); return <li key={field.key}>{shown.label}{shown.unit ? ` (${shown.unit})` : ''}</li>;})}</ul></td>
        <td><p dir="auto">{mode.formula}</p><Link className="text-link" href={`/${tool.slug}#method-${mode.id}`}>How it works</Link></td>
      </tr>;})}</tbody>
    </table></div>
  </section>;
}
