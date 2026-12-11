import Image from 'next/image';
import copy from '@/data/pregnancy-visuals.json';
import styles from './pregnancy-visual.module.css';

const imageSrc = '/illustrations/pregnancy/pregnancy-dating.webp';

/** The bars share an endpoint and illustrate the usual 28-day-cycle convention. */
export function PregnancyVisual() {
  const text = copy;
  return <section className={styles.section} aria-labelledby="pregnancy-dating-visual-title" data-pregnancy-visual>
    <h2 id="pregnancy-dating-visual-title">{text.title}</h2>
    <Image className={styles.image} src={imageSrc} overrideSrc={imageSrc} width={1200} height={675}
      alt={text.alt} sizes="auto, (max-width: 860px) calc(100vw - 36px), 820px" loading="lazy"/>
    <figure className={styles.chart}>
      <figcaption className={styles.caption}>{text.example}</figcaption>
      <div className={styles.row}>
        <div className={styles.labels}><span>{text.period}</span><strong>{text.gestation}</strong></div>
        <div className={`${styles.bar} ${styles.gestationalBar}`} aria-hidden="true"/>
      </div>
      <div className={styles.row}>
        <div className={styles.labels}><span>{text.conception}</span><strong>{text.conceptionDuration}</strong></div>
        <div className={`${styles.bar} ${styles.conceptionBar}`} aria-hidden="true"/>
      </div>
      <div className={styles.end}>{text.due}</div>
      <p className={styles.note}>{text.note}</p>
      <a className={styles.source} href="https://www.acog.org/clinical/guidance/committee-opinion/2017/05/methods-for-estimating-the-due-date">{text.source}</a>
    </figure>
  </section>;
}
