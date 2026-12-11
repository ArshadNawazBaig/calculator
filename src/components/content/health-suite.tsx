import Link from '@/components/document-link';
import {healthSuite} from '@/lib/health-suite';
import styles from './explanation.module.css';

export function HealthSuite({current}: {current?: string}) {
  return <section className={styles.panel} aria-labelledby="health-suite-heading" data-health-suite>
    <h2 id="health-suite-heading">Choose a body measurement or energy calculator</h2>
    <ul>{healthSuite.filter(tool => tool.slug !== current).map(tool =>
      <li key={tool.slug}><Link href={'/' + tool.slug}>{tool.title} calculator</Link> · {tool.question}</li>)}</ul>
  </section>;
}
