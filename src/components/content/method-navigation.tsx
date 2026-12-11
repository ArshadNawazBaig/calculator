import type {Mode} from '@/lib/calculators/types';
import copy from '@/data/explanations.json';
import styles from './explanation.module.css';

export function MethodNavigation({modes}: {modes: Mode[]}) {
  return <nav className={styles.methodLinks} aria-label={copy.choose}>{modes.map(mode => <a key={mode.id} href={`#method-${mode.id}`}>{mode.title}</a>)}</nav>;
}
