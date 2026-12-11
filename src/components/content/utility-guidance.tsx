import copy from '@/data/utility-guidance.json';
import styles from './explanation.module.css';

export function UtilityGuidance({page}: {page:'search'|'workspace'}) {
  const note=copy[page];
  return <section className={`${styles.panel} ${styles.insight}`}><h2>{note.heading}</h2><p>{note.body}</p></section>;
}
