import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {catalog, definitionMap, relatedTools, toolMap} from '@/lib/calculators/registry';
import {calculatorFamilies, relatedCalculatorSlugs} from '@/data/calculator-relationships';
import {guides, guideCalculators} from '@/data/guides';
import {RelatedGuides} from '@/components/content/related-guides';

import {breadcrumbData, guideData} from '@/lib/structured-data';
import {pageMetadata} from '@/lib/metadata';
import {calculate} from '@/lib/calculators/engine';
import {defaults} from '@/lib/calculators/types';
import {getCalculatorSeoTitle} from '@/lib/toolkit-editorial';
import content from '@/data/calculator-content.json';
import {practicalGuides} from '@/data/practical-guides';
import {information} from '@/data/information';

describe('calculator discovery', () => {
  it('opens the card tool with a card payoff example without mutating shared loan fields',async()=>{
    const card=definitionMap.get('credit-card-calculator')!;
    const loan=definitionMap.get('loan-calculator')!;
    expect(card.modes[0].id).toBe('payoff');
    expect(defaults(card.modes[0])).toMatchObject({principal:'5000',rate:'20',payment:'200'});
    expect(card.modes[0].fields.find(field=>field.key==='principal')?.label).toBe('Balance');
    expect(defaults(loan.modes[0])).toMatchObject({principal:'250000',rate:'6.5',years:'30'});
    expect(loan.modes[0].fields.find(field=>field.key==='principal')?.label).toBe('Loan amount');
    // Independent month-by-month ledger: $5,000 at 20% / 12, $200 payments.
    const result=await calculate('finance',card.modes[0],defaults(card.modes[0]));
    const values=Object.fromEntries(result.metrics.map(metric=>[metric.label,metric.value]));
    expect(result.table?.rows).toHaveLength(33);
    expect(values['Total interest']).toBeCloseTo(1522.1026920391578,8);
  });
  it('links worked guides to real tools, modes, and information pages',async()=>{
    for(const guide of Object.values(practicalGuides))for(const section of guide.sections)for(const link of section.links||[]){
      if(!link.href.startsWith('/'))continue;
      const [path,fragment]=link.href.split('#'),slug=path.slice(1);
      expect(definitionMap.has(slug)||Boolean(information[slug])||path==='/calculators/students',link.href).toBe(true);
      if(fragment)expect(definitionMap.get(slug)?.modes.some(mode=>`mode-${mode.id}`===fragment),link.href).toBe(true);
    }
    expect(renderToStaticMarkup(<RelatedGuides slug="grade-calculator"/>)).toContain('/guides/weighted-grades-and-final-exam-targets');

  }, 20_000);
  it('omits brand suffixes from search and social titles', async () => {
    for (const [title, expected] of [['Loan Calculator', 'Loan Calculator'], ['Loan Calculator | Finflo', 'Loan Calculator'], ['About Finflo', 'About Finflo']]) {
      const metadata = pageMetadata(title, 'Description', '/loan-calculator');
      const absolute = (metadata.title as {absolute: string}).absolute;
      expect(absolute).toBe(expected);
      expect(metadata.openGraph?.title).toBe(absolute);
      expect(metadata.twitter?.title).toBe(absolute);
    }
    const slugs = ['compound-interest-calculator','interest-calculator','savings-calculator','future-value-calculator','investment-calculator','loan-calculator','mortgage-calculator','retirement-calculator','date-calculator','time-duration-calculator','percent-calculator','discount-calculator'];
    for (const slug of slugs) {
      const title = getCalculatorSeoTitle(slug)!;
      expect(title).toBeTruthy();

    }
  }, 20_000);

  it('reproduces the distinct interest, savings and lump-sum examples in the page copy', async () => {
    const cases: {slug: string; inputs: Record<string, string>; balance: number}[] = [
      {slug: 'interest-calculator', inputs: {initial:'1000',contribution:'0',rate:'5',years:'1',frequency:'1',taxRate:'20',inflation:'0'}, balance:1040},
      {slug: 'savings-calculator', inputs: {initial:'1000',contribution:'100',contributionFrequency:'12',rate:'0',years:'1',frequency:'12',taxRate:'0',inflation:'0'}, balance:2200},
      {slug: 'future-value-calculator', inputs: {initial:'10000',contribution:'0',rate:'5',years:'10',frequency:'1',taxRate:'0',inflation:'0'}, balance:16288.95},
    ];
    for (const example of cases) {
      const mode = definitionMap.get(example.slug)!.modes[0];
      const result = await calculate('finance', mode, {...defaults(mode), ...example.inputs});
      expect(result.metrics[0].value).toBeCloseTo(example.balance, 2);
      const article = content[example.slug as keyof typeof content];
      expect(article.sections.flatMap(section => section.paragraphs).join(' ')).toContain(example.balance.toLocaleString('en-US'));
    }
  });
  it('keeps every related link functional, distinct, and relevant to the main tasks', () => {
    for (const slug of [...calculatorFamilies.flat(), ...Object.keys(relatedCalculatorSlugs), ...Object.values(relatedCalculatorSlugs).flat()]) expect(toolMap.has(slug), slug).toBe(true);
    for (const tool of catalog) {
      const related = relatedTools(tool);
      expect(related).toHaveLength(6);
      expect(new Set(related.map(item=>item.slug)).size).toBe(6);
      for (const item of related) {
        expect(item.slug).not.toBe(tool.slug);
        expect(definitionMap.has(item.slug)).toBe(true);
      }
    }
    const bmi = relatedTools(toolMap.get('bmi-calculator')!).map(tool=>tool.slug);
    expect(bmi).toContain('healthy-weight-calculator');
    expect(bmi).not.toContain('anorexic-bmi-calculator');
    const percent = relatedTools(toolMap.get('percent-calculator')!).map(tool=>tool.slug);
    expect(percent).toContain('discount-calculator');
    expect(percent).toContain('fraction-calculator');
    const salary = relatedTools(toolMap.get('salary-calculator')!).map(tool=>tool.slug);
    expect(salary).toContain('take-home-pay-calculator');
    expect(salary).toContain('time-card-calculator');
    const duration = relatedTools(toolMap.get('time-duration-calculator')!).map(tool=>tool.slug);
    expect(duration).toContain('time-card-calculator');
    expect(duration).toContain('time-zone-calculator');
    expect(relatedTools(toolMap.get('apr-calculator')!).map(tool=>tool.slug)).toContain('interest-rate-calculator');
  });

  it('opens compound interest with growth inputs and preserves the rate converter', async () => {
    const definition = definitionMap.get('compound-interest-calculator')!;
    const mode = definition.modes[0];
    expect(mode.id).toBe('growth');
    const result = await calculate('finance', mode, {...defaults(mode),initial:'10000',contribution:'0',rate:'5',years:'10',frequency:'1'});
    expect(result.metrics[0].value).toBeCloseTo(10000 * 1.05 ** 10, 2);
    const equivalent = definition.modes.find(mode=>mode.id==='equivalent')!;
    expect(equivalent).toBeDefined();
    const converted = await calculate('finance', equivalent, {...defaults(equivalent),rate:'12',frequency:'12',target:'1'});
    expect(converted.metrics[0].value).toBeCloseTo(((1 + .12 / 12) ** 12 - 1) * 100, 4);
  });

  it('renders guide links in server HTML with valid destinations', async () => {
    for (const [slug, tools] of Object.entries(guideCalculators)) {
      expect(guides[slug]).toBeDefined();
      for (const tool of tools) expect(definitionMap.has(tool),tool).toBe(true);
    }
    const html = renderToStaticMarkup(<RelatedGuides slug="bmi-calculator"/>);
    expect(html).toContain(`href="/guides/bmi-as-a-screening-tool"`);
    expect(html).toContain(renderToStaticMarkup(guides['bmi-as-a-screening-tool'].title));
  });

  it('aligns guide authorship and breadcrumbs without invented review dates', () => {
    const data = guideData('Guide','Description','/guides/bmi-as-a-screening-tool');
    expect(data.author.name).toBe('Finflo');
    expect(data.author['@type']).toBe('Organization');
    expect(data.author.url).toBe('https://finflo.org/about');
    expect(data).not.toHaveProperty('dateModified');
    const crumbs = breadcrumbData([{name:'Home',path:'/'},{name:'Guides',path:'/guides'}]);
    expect(crumbs.itemListElement.map(item=>item.item)).toEqual(['https://finflo.org/','https://finflo.org/guides']);
    expect(pageMetadata('Free calculators','Description','/').title).toEqual({absolute:'Free calculators'});
  });

});
