import type {ReactNode} from 'react';
import notes from '@/data/insights/information.json';
import type {Locale} from '@/lib/i18n/config';
import type {Insight} from '@/lib/editorial-insights';
import styles from './explanation.module.css';

export function InformationInsight({slug, locale='en', children}: {slug:string; locale?:Locale; children?:ReactNode}) {
  const note=(notes as Record<string,Record<Locale,Insight>>)[slug]?.[locale];
  return note ? (
    <section className={`${styles.panel} ${styles.insight}`} data-information-insight>
      <h2>{note.heading}</h2>
      <p>{note.body}</p>
      {children}
    </section>
  ) : null;
}
