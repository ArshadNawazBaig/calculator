import {CalculatorCard} from '@/components/calculators/calculator-card';
import {MethodologyNote} from '@/components/content/methodology-note';
import {calculatorCardData} from '@/lib/calculator-cards';
import {relatedTools, toolMap} from '@/lib/calculators/registry';

export function RelatedCalculatorAside({slug}: {slug: string}) {
  const tool = toolMap.get(slug);
  if (!tool) return null;
  return <aside className="related-tools">
    <span className="eyebrow">KEEP EXPLORING</span>
    <h2>Related calculators</h2>
    <div className="related-card-grid">{relatedTools(tool).map(item =>
      <CalculatorCard key={item.slug} tool={calculatorCardData(item)} size="compact"/>)}</div>
    <MethodologyNote/>
  </aside>;
}
