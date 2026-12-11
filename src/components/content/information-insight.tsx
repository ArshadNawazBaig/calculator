import type {ReactNode} from 'react';
import notes from '@/data/insights/information.json';
import type {Insight} from '@/lib/editorial-insights';
import styles from './explanation.module.css';

export function InformationInsight({slug, children}: {slug:string; children?:ReactNode}) {
  const note=(notes as Record<string,Insight>)[slug];
  return note ? (
    <section className={`${styles.panel} ${styles.insight}`} data-information-insight>
      <h2>{note.heading}</h2>
      <p>{note.body}</p>
      {children}
    </section>
  ) : null;
}
