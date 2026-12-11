import {ArrowRight} from 'lucide-react';
import Link from '@/components/document-link';
import {CalculatorCard} from '@/components/calculators/calculator-card';
import {featuredTools} from '@/lib/home-content';
import styles from './not-found-content.module.css';

export function NotFoundContent() {
  return <section className={styles.page} data-system-page aria-labelledby="page-title">
    <div className={styles.content}>
      <p className={styles.code}>404</p>
      <h1 id="page-title" className={styles.title}>Page not found.</h1>
      <p className={styles.description}>This page may have moved. Browse the directory to find a calculator.</p>
      <div className={styles.actions}>
        <Link className="button button-primary" href="/calculators">
          Browse calculators<ArrowRight size={18} aria-hidden="true"/>
        </Link>
        <Link className="button button-secondary" href="/">Go home</Link>
      </div>
    </div>
    <section className={styles.popular} aria-labelledby="popular-calculators-title">
      <h2 id="popular-calculators-title">Popular calculators</h2>
      <div className={styles.grid}>
        {featuredTools.all.map(tool => <CalculatorCard key={tool.slug} tool={{...tool, favorite: false}} size="compact"/>)}
      </div>
    </section>
  </section>;
}
