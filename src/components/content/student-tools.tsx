import {ArrowUpRight, GraduationCap} from 'lucide-react';
import Link from '@/components/document-link';
import {ToolIcon} from '@/components/ui/tool-icon';
import {studentTools, studentToolHref} from '@/lib/student-tools';
import styles from './student-tools.module.css';

export function StudentTools({compact = false, currentSlug}: {compact?: boolean; currentSlug?: string}) {
  if (compact) return <section id="student-calculators" className={styles.shortcuts} aria-label="Student tools">
    <nav aria-label="Student calculators">
      {studentTools.map(tool => <Link key={tool.slug} href={studentToolHref(tool)} aria-current={tool.slug === currentSlug ? 'page' : undefined}>{tool.title}</Link>)}
    </nav>
    <div className={styles.shortcutLinks}>
      <Link href="/calculators#student-calculators">All calculators</Link>
      <Link href="/grade-calculator#mode-points">Calculate a grade from earned and possible points</Link>
    </div>
  </section>;
  return <section id="student-calculators" className={styles.cluster} aria-labelledby="student-tools-title">
    <div className={styles.heading}>
      <div><span className="eyebrow"><GraduationCap size={17} aria-hidden="true"/> Student tools</span><h2 id="student-tools-title">Grades, finals &amp; GPA</h2></div>
    </div>
    <p className={styles.intro}>Check where you stand, work out what you need, and plan your next semester.</p>
    <nav aria-label="Student calculators" className={styles.grid}>
      {studentTools.map(tool => <Link key={tool.slug} href={studentToolHref(tool)} className={styles.card}>
        <span className={styles.icon}><ToolIcon slug={tool.slug} size={17}/></span>
        <div className={styles.copy}><h3 className={styles.title}>{tool.title}</h3><p className={styles.description}>{tool.description}</p></div>
        <ArrowUpRight className={styles.arrow} size={16} aria-hidden="true"/>
      </Link>)}
    </nav>
    {/* Native navigation emits hashchange when switching modes on the same calculator page. */}
    <p className={styles.points}><Link href="/grade-calculator#mode-points">Calculate a grade from earned and possible points</Link></p>
  </section>;
}
