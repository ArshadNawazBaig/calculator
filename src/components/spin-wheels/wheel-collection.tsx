import Link from '@/components/document-link';
import {ChevronRight} from 'lucide-react';
import {CalculatorCard} from '@/components/calculators/calculator-card';
import {calculatorCardData} from '@/lib/calculator-cards';
import {wheelListings} from '@/lib/tool-listings';
import {HomeSectionImage} from '@/components/home/home-section-image';
import {SectionHeading} from '@/components/home/section-heading';
import home from '@/components/home/home.module.css';
import feature from '@/components/home/collection-feature.module.css';

export function WheelCollection({homepage = false}: { homepage?: boolean}) {
  const tools = homepage ? wheelListings.filter(tool => ['wheel-of-names', 'yes-or-no-wheel', 'number-picker-wheel', 'what-to-eat-wheel'].includes(tool.slug)) : wheelListings;
  if (homepage) return <section id="spin-wheels" className={`container ${home.section}`} aria-labelledby="wheel-collection-title">
    <SectionHeading id="wheel-collection-title" eyebrow="Spin wheels" title="Leave a little to chance." description="Pick a name, settle a choice, or find your next idea with a spin." link={{href: '/spin-wheels', label: 'Explore spin wheels'}}/>
    <div className={feature.panel}>
      <div className={feature.media}><HomeSectionImage image="spin-wheels" className={feature.art} sizes="(max-width: 960px) calc(100vw - 36px), (max-width: 1344px) 44vw, 550px"/></div>
      <div className={feature.content}>
        <div className={feature.tools}>{tools.map(tool => {
          const title = tool.title;
          return <article className={feature.tool} data-calculator-card={tool.slug} data-category={tool.category} data-status="available" key={tool.slug}>
            <Link className={feature.toolLink} href={tool.href || `/${tool.slug}`} aria-label={title}>
              <div><h3>{title}</h3><p>{tool.description}</p></div><ChevronRight size={18} aria-hidden="true"/>
            </Link>
          </article>;
        })}</div>
      </div>
    </div>
  </section>;
  const heading = <div className={home.sectionHeading}>
      <div><span className={home.eyebrow}>Spin wheels</span><h2 id="wheel-collection-title">Leave a little to chance.</h2><p>Pick a name, settle a choice, or find your next idea with a spin.</p></div>
      <Link className={home.sectionLink} href="/spin-wheels">Explore spin wheels<ChevronRight size={16} aria-hidden="true"/></Link>
    </div>;
  return <section id="spin-wheels" className="category-directory" aria-labelledby="wheel-collection-title">
    {heading}
    <><div className="directory-grid">{tools.map(tool => <CalculatorCard key={tool.slug} tool={calculatorCardData(tool)} appearance="directory"/>)}</div></>
  </section>;
}
