import Image from 'next/image';
import Link from '@/components/document-link';
import {ChevronRight} from 'lucide-react';
import {guides} from '@/data/guides';
import {homeGuideImages} from '@/data/home-guide-images';
import {SectionHeading} from './section-heading';
import styles from './home.module.css';

const featuredGuides = [
  {slug: 'understanding-mortgage-payments', topic: 'Finance', number: '01'},
  {slug: 'compound-interest-and-contributions', topic: 'Finance', number: '02'},
  {slug: 'bmi-as-a-screening-tool', topic: 'Health & fitness', number: '03'},
] as const;

export function LearningGuides() {
  return <section className={`container ${styles.section}`} aria-labelledby="guides-title">
    <SectionHeading id="guides-title" eyebrow="Guides" title="A little knowledge goes further." description="Practical guides to the ideas behind the numbers." link={{href: '/guides', label: 'Explore all guides'}}/>
    <div className={styles.guideGrid}>{featuredGuides.map(item => {
      const image = homeGuideImages[item.slug];
      return <article className={styles.guide} key={item.slug}>
        <Image className={styles.guideImage} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 600px) calc(100vw - 36px), (max-width: 1344px) 30vw, 392px" loading="lazy"/>
        <div className={styles.guideMeta}><span>{item.topic}</span><span aria-hidden="true">{item.number}</span></div>
        <h3><Link href={`/guides/${item.slug}`}>{guides[item.slug].title}</Link></h3>
        <p>{guides[item.slug].description}</p><Link className={styles.sectionLink} href={`/guides/${item.slug}`} aria-label={`Read the guide: ${guides[item.slug].title}`}>Read the guide<ChevronRight size={16} aria-hidden="true"/></Link>
      </article>;
    })}</div>
  </section>;
}
