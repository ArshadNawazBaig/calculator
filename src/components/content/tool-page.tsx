import {MortgageStatePicker} from '@/components/mortgage/state-picker';
import {HealthSuite} from '@/components/content/health-suite';
import {healthSuiteSlugs} from '@/lib/health-suite';
import { mathSearchContent } from '@/data/math-search-content';
import {
  CalculatorGuideByline,
  CalculatorGuideArticleData,
  MathSearchAnswer,
  MathSearchContent,
} from '@/components/content/math-search-content';
import { calculatorApplicationData } from '@/lib/structured-data';
import type { Metadata } from 'next';
import { CalculatorExample } from '@/components/content/calculator-example';
import { CalculatorInsight } from '@/components/content/calculator-insight';
import { PregnancyVisual } from '@/components/content/pregnancy-visual';
import { CalculatorVisual } from '@/components/content/calculator-visual';
import { AdultBmiScreening } from '@/components/content/adult-bmi-screening';
import { MethodNavigation } from '@/components/content/method-navigation';
import { isStudentCalculator } from '@/lib/student-tools';
import { petDirectory } from '@/lib/pet-tools';
import { StudentTools } from '@/components/content/student-tools';
import { RelatedCalculatorAside } from '@/components/content/related-calculator-aside';
import {
  ToolkitSummary,
  ToolkitArticleData,
} from '@/components/content/toolkit-summary';
import { getCalculatorSeoTitle } from '@/lib/toolkit-editorial';
import { DirectoryGuidance } from '@/components/content/directory-guidance';
import { RelatedGuides } from '@/components/content/related-guides';
import { CalculatorGuidance } from '@/components/content/calculator-guidance';
import { PageHero } from '@/components/content/page-hero';
import { calculatorCardData } from '@/lib/calculator-cards';
import { CalculatorQuestions } from '@/components/content/calculator-questions';
import { StudyAnswer, CalculatorStudies } from '@/components/content/calculator-studies';
import Link from '@/components/document-link';
import { notFound } from 'next/navigation';
import {
  catalog,
  definitionMap,
  toolMap,
  blocked,
  isIndexableTool,
  noInitialExampleTools,
  sensitiveTools,
} from '@/lib/calculators/registry';
import { calculate } from '@/lib/calculators/engine';
import { defaults, type CatalogEntry } from '@/lib/calculators/types';
import { site, categories } from '@/lib/site';
import { calculatorShareData, pageMetadata } from '@/lib/metadata';
import { information } from '@/data/information';
import { InfoPage } from '@/components/content/info-page';
import { JsonLd } from '@/components/content/json-ld';
import { ToolDirectory } from '@/components/content/tool-directory';
import { CalculatorNavigation } from '@/components/calculators/calculator-navigation';
import { CalculatorShare } from '@/components/calculators/calculator-share';
import { CalculatorForm } from '@/components/calculators/calculator';
import { compactDefaultExample } from '@/lib/calculators/loan-schedule';
import { WorkedExample } from '@/components/content/worked-example';

function toolDescription(tool: CatalogEntry) {
  return definitionMap.get(tool.slug)?.description || blocked[tool.slug] || calculatorCardData(tool).description;
}

export function toolMetadata(slug: string): Metadata {
  const info = information[slug];
  if (info)
    return pageMetadata(
      (
        { about: 'About Finflo', methodology: 'Our methodology' } as Record<
          string,
          string
        >
      )[slug] || info.title,
      info.description,
      `/${slug}`,
    );
  const tool = toolMap.get(slug);
  if (!tool) notFound();
  return pageMetadata(
    getCalculatorSeoTitle(slug) || tool.title,
    toolDescription(tool),
    `/${slug}`,
    isIndexableTool(slug),
    tool.title,
  );
}
export async function ToolPage({slug, loanExample}: {slug: string; loanExample?: {href: string; title: string} | null}) {
  if (information[slug])
    return <InfoPage page={information[slug]} slug={slug} />;
  const tool = toolMap.get(slug);
  if (!tool) notFound();
  const category = categories.find((c) => c.id === tool.category)!;
  const def = definitionMap.get(slug);
  const description = toolDescription(tool);
  const share = <CalculatorShare {...calculatorShareData(`/${slug}`, tool.title, description)} />;
  const currency =
    slug === 'mortgage-calculator-uk'
      ? 'GBP'
      : slug === 'canadian-mortgage-calculator'
        ? 'CAD'
        : 'USD';
  if (!def)
    return (
      <>
        <PageHero
          eyebrow={category.name}
          title={tool.title}
          description={description}
          breadcrumbs={[
            { label: category.name, href: `/calculators/${tool.category}` },
            { label: tool.title },
          ]}
        >
          {share}
        </PageHero>
        <div className="container tool-page page-content">
          {blocked[slug] ? (
            <div className="availability-panel">
              <h2>Not available yet</h2>
              <p>{blocked[slug]}</p>
              <Link className="text-link" href="/calorie-calculator">
                Explore a related tool
              </Link>
            </div>
          ) : (
            <ToolDirectory
              tools={catalog.filter((t) =>
                [
                  'mortgage-calculator',
                  'rent-vs-buy-calculator',
                  'rental-property-calculator',
                  'refinance-calculator',
                  'house-affordability-calculator',
                  'down-payment-calculator',
                  'closing-cost-calculator',
                  'home-sale-proceeds-calculator',
                  'mortgage-recast-calculator',
                  'mortgage-points-calculator',
                  'mortgage-buydown-calculator',
                ].includes(t.slug),
              )}
              grouped={false}
            />
          )}
          {slug === 'real-estate-calculator' && (
            <>
              <p><Link href="/mortgage">Mortgage and property tax calculators for all 50 states</Link></p>
              <CalculatorVisual slug={slug} title={tool.title} />
              <CalculatorExample slug={slug} />
              <DirectoryGuidance path="/calculators/finance/mortgage-and-real-estate" />
            </>
          )}
        </div>
      </>
    );
  const illustratedReference = [
    'area-calculator',
    'volume-calculator',
    'surface-area-calculator',
  ].includes(slug);
  const isPet = tool.subcategory === petDirectory.name;
  const guide = mathSearchContent[slug];
  const referenceModes = new Set(
    illustratedReference ? guide?.rows.map((row) => row.id) : [],
  );
  const initial = noInitialExampleTools.has(slug)
    ? null
    : await calculate(tool.category, def.modes[0], defaults(def.modes[0]));
  return (
    <>
      <PageHero
        eyebrow={`${category.name} · FREE ONLINE TOOL`}
        title={tool.title}
        description={def.description}
        highlight={
          tool.title.includes('Calculator')
            ? tool.title.slice(tool.title.indexOf('Calculator'))
            : undefined
        }
        breadcrumbs={[
          { label: category.name, href: `/calculators/${tool.category}` },
          ...(isPet ? [{label: petDirectory.name, href: petDirectory.path}] : []),
          { label: tool.title },
        ]}
      >
        <CalculatorGuideByline
          publishedAt={guide?.publishedAt}
          modifiedAt={guide?.modifiedAt}
          showOperator={tool.category === 'finance'}
        />
        {share}
      </PageHero>
      <div className="container tool-page page-content">
        {isStudentCalculator(slug) && (
          <StudentTools compact currentSlug={slug} />
        )}
        {slug === 'pet-emergency-kit-calculator' && (
          <p className="mb-4">For urgent help, see the <Link className="text-link" href={petDirectory.firstAid}>pet first aid quick reference</Link>.</p>
        )}
        <CalculatorNavigation />
        <CalculatorForm
          key={slug}
          locationPicker={slug === 'mortgage-calculator' ? <MortgageStatePicker/> : undefined}
          definition={def}
          title={tool.title}
          category={tool.category}
          initial={compactDefaultExample(def.modes[0], initial)}
          currency={currency}
          privateInput={sensitiveTools.has(slug)}
        />
        <div className="tool-reading">
          <article className="document-body">
            {slug === 'mortgage-calculator' && <section><h2>Estimate mortgage payments by state</h2>
              <p>Choose a county, compare local property taxes and enter a PMI quote.</p>
              <nav aria-label="State mortgage calculators"><Link href="/mortgage/california">California mortgage calculator</Link> · <Link href="/mortgage/florida">Florida mortgage calculator with PMI</Link> · <Link href="/mortgage/texas#mode-property-tax">Texas property tax estimator</Link> · <Link href="/mortgage/georgia#mode-property-tax">Georgia property tax estimator</Link> · <Link href="/mortgage">All 50 states</Link></nav>
            </section>}
            {healthSuiteSlugs.has(slug) && <HealthSuite current={slug}/>}
            <MathSearchAnswer slug={slug} />
            <ToolkitSummary slug={slug} />
            <StudyAnswer definition={def} />
            <section id="how-it-works" tabIndex={-1}>
              <h2>How it works</h2>
              <MethodNavigation modes={def.modes} />
            </section>
            {slug === 'pregnancy-calculator' ? (
              <PregnancyVisual />
            ) : (
              <CalculatorVisual
                slug={slug}
                title={tool.title}
                modes={def.modes}
              />
            )}
            {slug !== 'volume-calculator' && (
              <CalculatorInsight slug={slug}>
                <CalculatorExample slug={slug} nested />
              </CalculatorInsight>
            )}
            {slug === 'overweight-calculator' && <AdultBmiScreening />}
            {!illustratedReference && (
              <CalculatorGuidance slug={slug} contents />
            )}
            <MathSearchContent slug={slug} />
            <RelatedGuides slug={slug} />
            {def.modes
              .filter((mode) => !referenceModes.has(mode.id))
              .map((mode) => (
                <section id={`method-${mode.id}`} key={mode.id}>
                  <h2>{mode.title}: formula and assumptions</h2>
                  <p className="formula-block">{mode.formula}</p>
                  <p>{mode.explanation}</p>
                  {mode.notes?.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                  <p>
                    <a className="text-link" href={`#mode-${mode.id}`}>
                      Use {mode.title}
                    </a>
                  </p>
                </section>
              ))}
            {initial && !illustratedReference && (
              <WorkedExample
                mode={def.modes[0]}
                result={initial}
                currency={currency}
              >
                {loanExample && (
                  <p>
                    <Link className="text-link" href={loanExample.href}>
                      {loanExample.title}
                    </Link>
                  </p>
                )}
              </WorkedExample>
            )}
            <CalculatorStudies definition={def} title={tool.title} />
            {def.notes && (
              <section id="limitations">
                <h2>What to keep in mind</h2>
                {def.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </section>
            )}
            {def.sources.length > 0 && (
              <section id="sources">
                <h2>Formula references</h2>
                <ul>
                  {def.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} rel="noreferrer" target="_blank">
                        {source.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p>
                  References explain the underlying methods; they do not imply
                  endorsement or individual professional review of Finflo.
                </p>
              </section>
            )}
            <CalculatorQuestions slug={slug} />
            <ToolkitArticleData definition={def} />
            <p className="editorial-note">
              See our{' '}
              <Link href="/methodology">methodology</Link> and{' '}
              <Link href="/editorial-policy">editorial policy</Link>.{' '}
              {tool.category === 'finance' || tool.category === 'health' ? (
                <Link href="/disclaimer">
                  Read the relevant professional-advice limitations.
                </Link>
              ) : null}
            </p>
          </article>
          <RelatedCalculatorAside slug={slug}/>
        </div>
        <CalculatorGuideArticleData
          slug={slug}
          title={getCalculatorSeoTitle(slug) || tool.title}
          description={def.description}
        />
        <JsonLd data={calculatorApplicationData(tool.title, '/' + slug, def)}/>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { name: 'Home', item: site.url },
              {
                name: category.name,
                item: `${site.url}/calculators/${tool.category}`,
              },
              ...(isPet ? [{name: petDirectory.name, item: site.url + petDirectory.path}] : []),
              { name: tool.title, item: `${site.url}/${slug}` },
            ].map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              ...item,
            })),
          }}
        />
      </div>
    </>
  );
}
