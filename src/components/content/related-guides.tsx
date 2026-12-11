import Link from '@/components/document-link';
import {guides, guideCalculators} from '@/data/guides';

export function RelatedGuides({slug}: {slug: string}) {
  const matches = Object.entries(guideCalculators).filter(([, calculators]) => calculators.includes(slug));
  if (!matches.length) return null;

  return <section id="related-guides">
    <h2>Guides</h2>
    <ul>{matches.map(([key]) => <li key={key}>
      <Link href={`/guides/${key}`}>{guides[key].title}</Link>
      <p>{guides[key].description}</p>
    </li>)}</ul>
  </section>;
}
