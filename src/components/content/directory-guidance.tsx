import {ToolChooser} from './tool-chooser';
import Link from '@/components/document-link';
import content from '@/data/directory-content.json';
import {guides} from '@/data/guides';

export const directoryContent = content as Record<string, {
  description: string;
  sections: {title: string; paragraphs: string[]; links: {href: string; label: string}[]}[];
  guides?: string[];
}>;

export function DirectoryGuidance({path}: {path: string}) {
  const entry = directoryContent[path];
  if (!entry) return null;
  const relatedGuides = (entry.guides || []).filter(slug => guides[slug]);
  const slugs = path === "/calculators" ? ["compound-interest-calculator", "bmi-calculator", "percent-calculator", "date-calculator"] : entry.sections.flatMap(section => section.links.map(link => link.href.slice(1)));
  return <article className="document-body directory-guidance">
    {entry.sections.map(section => <section key={section.title}>
      <h2>{section.title}</h2>
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <ul>{section.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
    </section>)}
    {!!relatedGuides.length && <section data-directory-guides>
      <h2>Guides</h2>
      <ul>{relatedGuides.map(slug => <li key={slug}>
        <Link href={`/guides/${slug}`}>{guides[slug].title}</Link>
        <p>{guides[slug].description}</p>
      </li>)}</ul>
    </section>}
    <ToolChooser slugs={slugs}/>
  </article>;
}
