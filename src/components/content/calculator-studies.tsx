import {studies} from '@/data/calculator-studies';
import {lessonsFor} from '@/data/calculator-studies/lessons';
import {mathSearchContent} from '@/data/math-search-content';
import type {Definition} from '@/lib/calculators/types';
import {guideData} from '@/lib/structured-data';
import {studyGuide} from '@/lib/studies/guide';
import {getToolkitEditorial} from '@/lib/toolkit-editorial';
import {GuideSections} from './calculator-guidance';
import {JsonLd} from './json-ld';
import styles from './explanation.module.css';

// These pages already have dedicated long-form coverage and worked references.
const independent = new Set([
  'area-calculator',
  'volume-calculator',
  'pregnancy-calculator',
  'ratio-calculator',
  'molecular-weight-calculator',
  'tax-calculator',
]);

export function StudyAnswer({definition}: {definition: Definition}) {
  const {slug} = definition;
  if (independent.has(slug) || getToolkitEditorial(slug) || mathSearchContent[slug]) return null;
  const {question, answer} = studies[slug];
  return (
    <section className="guide-summary" aria-labelledby="answer-heading">
      <h2 id="answer-heading">{question}</h2>
      <p>{answer}</p>
      <nav aria-label="Calculator reading shortcuts">
        <a className="text-link" href="#calculator-inputs">
          Use the calculator
        </a>
        <a className="text-link" href="#worked-comparisons">
          Compare examples
        </a>
        <a className="text-link" href="#common-questions">
          Common questions
        </a>
        {definition.sources.length > 0 && (
          <a className="text-link" href="#sources">
            Sources
          </a>
        )}
      </nav>
    </section>
  );
}

export async function CalculatorStudies({definition, title}: {definition: Definition; title: string}) {
  const {slug} = definition;
  const toolkit = getToolkitEditorial(slug);
  const guide = guideData(title, definition.description, '/' + slug);
  const structured =
    toolkit || mathSearchContent[slug]?.publishedAt ? null : (
      <JsonLd
        data={{
          ...guide,
          about: {'@id': guide.url + '#calculator'},
          citation: definition.sources.map((s) => s.url),
        }}
      />
    );
  if (independent.has(slug)) return structured;
  const {sections: comparisons, applications} = await studyGuide(slug);
  const sections = [...lessonsFor(slug), ...comparisons];
  const {question, answer} = studies[slug];
  return (
    <div data-calculator-studies>
      {structured}
      <section id="worked-comparisons" className={styles.panel}>
        <h2>{title} worked examples</h2>
        {(toolkit || mathSearchContent[slug]) && (
          <>
            <h3>{question}</h3>
            <p>{answer}</p>
          </>
        )}
        <nav className={styles.guideContents} aria-label="Worked example topics">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={'#' + s.id}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <GuideSections sections={sections} heading="h3" />
      </section>
      <section id="related-examples" className={styles.panel}>
        <h2>Related questions and worked answers</h2>
        <p>{studies[slug].context}</p>
        <p>
          Each example uses its own starting values. Read across from the first column to see the results for that case.
          The links take you to the corresponding tools.
        </p>
        <nav className={styles.guideContents} aria-label="Related example topics">
          <ul>
            {applications.map((s) => (
              <li key={s.id}>
                <a href={'#' + s.id}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <GuideSections sections={applications} heading="h3" />
      </section>
    </div>
  );
}
