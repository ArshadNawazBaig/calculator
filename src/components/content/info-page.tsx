import {InformationInsight} from './information-insight';
import {AboutTeam} from './about-team';
import {PublisherListings} from './publisher-listings';
import {GuideIllustration} from './guide-illustration';
import Link from '@/components/document-link';
import type {InfoPage as Content} from '@/data/information';
import {SocialLinks} from '@/components/ui/social-links';
import {PageHero} from './page-hero';
import styles from './explanation.module.css';

export function InfoPage({page, guide=false, highlight, slug, tools=[]}:{page:Content;guide?:boolean;highlight?:string;slug?:string;tools?:{label:string;href:string}[];}){
  const [lead = page.description, ...introParagraphs] = page.paragraphs ?? [];
  const isAbout = !guide && slug === 'about';
  return <>
    <PageHero eyebrow={guide?'THE FINFLO GUIDE':'FINFLO · CLEAR BY DESIGN'} title={page.title} description={lead} highlight={isAbout ? 'Finflo' : highlight} breadcrumbs={[...(guide?[{label:'Guides',href:'/guides'}]:[]),{label:page.title}]}>
      {isAbout && <SocialLinks headingId="about-social-title" contextHeadingId="page-title"/>}
    </PageHero>
    <div className="container document-page page-content">
      {page.team && <AboutTeam team={page.team}/>}
      {isAbout && <PublisherListings/>}
      <article className="document-body">
        {introParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {guide&&<p className="editorial-note"><Link href="/about">Prepared by Finflo.</Link> <Link href="/methodology">Our methodology</Link> · <Link href="/editorial-policy">Editorial policy</Link></p>}
        {guide&&tools.length>0&&<nav className={styles.methodLinks} aria-label="Calculators for this guide">{tools.map(tool=><Link key={tool.href} href={tool.href}>{tool.label}</Link>)}</nav>}
        {guide&&slug&&<GuideIllustration slug={slug}/>}
        {!guide && slug && (
          <InformationInsight slug={slug}>
            {isAbout && <Link className="text-link mt-3" href="/volume-calculator#tapered-planter">See the planter example</Link>}
          </InformationInsight>
        )}
        {guide&&<nav aria-label="In this guide" className={styles.panel}><strong>In this guide</strong><ul>{page.sections.map((section,index)=><li key={section.title}><a href={`#guide-section-${index+1}`}>{section.title}</a></li>)}</ul></nav>}
        {page.sections.map((s,i)=><section key={i} id={guide?`guide-section-${i+1}`:s.id}>
          <h2>{s.title}</h2>{s.paragraphs.map((p,j)=><p key={j}>{p}</p>)}
          {s.table&&<div className={styles.scroll} role="region" aria-label={s.table.caption} tabIndex={0}>
            <table className={styles.table}>
              <caption>{s.table.caption}</caption>
              <thead><tr>{s.table.headers.map(header=><th key={header} scope="col">{header}</th>)}</tr></thead>
              <tbody>{s.table.rows.map((row,rowIndex)=><tr key={rowIndex}>{row.map((cell,columnIndex)=>columnIndex===0?<th key={columnIndex} scope="row">{cell}</th>:<td key={columnIndex}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>}
          {s.links&&<ul>{s.links.map(l=><li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>}
        </section>)}
      </article>
    </div>
  </>;
}
