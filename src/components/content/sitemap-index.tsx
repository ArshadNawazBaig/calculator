import Link from '@/components/document-link';
import {Accordion,AccordionItem} from '@/components/ui/accordion';
import {information} from '@/data/information';
import {guides} from '@/data/guides';
import {catalog} from '@/lib/calculators/registry';
import {categorySlug} from '@/lib/catalog-paths';
import {categories} from '@/lib/site';
import styles from './explanation.module.css';

export function SitemapIndex() {
  return <section className={styles.panel} data-sitemap-index>
    <h2>Sitemap</h2>
    <nav aria-label="Sitemap">
      <ul className={styles.sitemapLinks}>{[['/','Home'],['/calculators','All calculators'],['/calculators/students','Student tools'],['/mortgage','Mortgage and property tax calculators by state'],['/guides','Guides'],['/faq','FAQs'],['/spin-wheels','Spin wheels'],['/time','Time & clocks']].map(([path,label])=><li key={path}><Link href={path}>{label}</Link></li>)}</ul>
      <h3>All calculators</h3>
      <Accordion>{categories.map(category=><AccordionItem key={category.id} title={category.label}><ul className={styles.sitemapLinks}>{[...new Set(catalog.filter(tool=>tool.category===category.id).map(tool=>tool.subcategory))].map(subcategory=><li key={subcategory}><Link href={`/calculators/${category.id}/${categorySlug(subcategory)}`}>{subcategory}</Link></li>)}</ul></AccordionItem>)}</Accordion>
      <h3>Guides</h3><ul className={styles.sitemapLinks}>{Object.entries(guides).map(([slug,guide])=><li key={slug}><Link href={`/guides/${slug}`}>{guide.title}</Link></li>)}</ul>
      <h3>About Finflo</h3><ul className={styles.sitemapLinks}>{Object.entries(information).map(([slug,page])=><li key={slug}><Link href={`/${slug}`}>{slug==='about'?'About Finflo':slug==='methodology'?'Our methodology':page.title}</Link></li>)}</ul>
    </nav>
  </section>;
}
