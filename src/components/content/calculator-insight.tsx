import {calculatorInsights} from '@/lib/editorial-insights';
import type {ReactNode} from 'react';
import copy from '@/data/explanations.json';
import styles from './explanation.module.css';

export function CalculatorInsight({slug, children}: {slug: string; children?: ReactNode}) {
  const insight = calculatorInsights[slug];
  if (!insight) return null;
  return <section id="interpretation" className={styles.panel} data-calculator-insight>
    <div className={`${styles.panel} ${styles.insight}`}>
      <span className={`eyebrow ${styles.eyebrow}`}>{copy.insight}</span>
      <h2>{insight.heading}</h2><p>{insight.body}</p>
    </div>
    {children}
  </section>;
}
