import {notFound} from 'next/navigation';
import countyData from '@/data/mortgage-counties.json';
import Link from '@/components/document-link';
import {CalculatorForm} from '@/components/calculators/calculator';
import {CalculatorNavigation} from '@/components/calculators/calculator-navigation';
import {CalculatorShare} from '@/components/calculators/calculator-share';
import {ResultDataTable} from '@/components/calculators/result-table';
import {CalculatorGuideByline} from '@/components/content/math-search-content';
import {GuideSections} from '@/components/content/calculator-guidance';
import {stateBuyerGuide} from '@/lib/state-buyer-guide';
import {PageHero} from '@/components/content/page-hero';
import {JsonLd} from '@/components/content/json-ld';
import {RelatedCalculatorAside} from '@/components/content/related-calculator-aside';
import {LocalTaxGuidance} from '@/components/mortgage/local-tax-guidance';
import {MortgageStatePicker} from '@/components/mortgage/state-picker';
import {stateMortgageDefinition} from '@/lib/calculators/state-mortgage-definition';
import {calculate} from '@/lib/calculators/engine';
import {defaults} from '@/lib/calculators/types';
import {mortgagePayment} from '@/lib/calculators/mortgage';
import {breadcrumbData, calculatorApplicationData, guideData} from '@/lib/structured-data';
import {calculatorShareData, pageMetadata} from '@/lib/metadata';
import {acsPeriod, benchmarkPercent, money, mortgageRateYear, mortgageStates, salePeriod, stateMortgagePath, stateSlug, taxLabel, type CountyBenchmark} from '@/lib/mortgage-states';

export const dynamicParams = false;
export function generateStaticParams() {
  return mortgageStates.map(state => ({state: stateSlug(state.name)}));
}

type Props = {params: Promise<{state: string}>};
async function loadState(params: Props['params']) {
  const {state: slug} = await params;
  const state = mortgageStates.find(item => stateSlug(item.name) === slug);
  if (!state) notFound();
  return state;
}

function stateDescription(name: string) {
  return `Estimate a ${name} mortgage payment with local property taxes, PMI and insurance. Start from the ${salePeriod} median sale price or enter your own price.`;
}

export async function generateMetadata({params}: Props) {
  const state = await loadState(params);
  const title = ['TX', 'GA'].includes(state.code) ? `${state.name} Property Tax Calculator & Mortgage Estimate`
    : `${state.name} Mortgage Calculator with PMI & Property Tax`;
  return pageMetadata(title, stateDescription(state.name), stateMortgagePath(state), true, state.name + ' Mortgage Calculator');
}

export default async function Page({params}: Props) {
  const state = await loadState(params);
  const counties: CountyBenchmark[] = countyData[state.code as keyof typeof countyData];
  const alphabetical = [...counties].sort((a, b) => a.name.localeCompare(b.name, 'en'));
  const definition = stateMortgageDefinition(state, alphabetical);
  const mortgage = definition.modes[0];
  const initial = await calculate('finance', mortgage, defaults(mortgage));
  const loan = state.medianSalePrice * .9;
  const monthlyPI = mortgagePayment(loan, state.interestRate, 360);
  const higherRate = mortgagePayment(loan, state.interestRate + 1, 360);
  const path = stateMortgagePath(state);
  const title = state.name + ' Mortgage Calculator';
  const {summary, chapters} = stateBuyerGuide(state, counties);
  const article = guideData(title, summary, path);
  return <>
    <PageHero title={title} highlight="Calculator" eyebrow="Finance · FREE ONLINE TOOL" description={definition.description}
      breadcrumbs={[{label: 'Finance', href: '/calculators/finance'}, {label: 'Mortgages by state', href: '/mortgage'}, {label: state.name}]}>
      <CalculatorGuideByline showOperator/>
      <CalculatorShare {...calculatorShareData(path, title, stateDescription(state.name))}/>
    </PageHero>
    <div className="container tool-page page-content">
      <CalculatorNavigation/>
      <div id="property-tax"><CalculatorForm definition={definition} title={title} category="finance" currency="USD"
        initial={initial} locationPicker={<MortgageStatePicker current={path}/>}/></div>
      <div className="tool-reading">
        <article className="document-body">
          <section id="how-it-works" tabIndex={-1}>
            <h2>What is the monthly payment on a {money(state.medianSalePrice)} home in {state.name}?</h2>
            <p>{summary}</p>
            <h2>Where the {state.name} starting figures come from</h2>
            <p>The example price of {money(state.medianSalePrice)} is the {salePeriod} median sale price for single-family homes and condos, rounded to the nearest $1,000.
              The {state.interestRate.toFixed(1)}% interest rate is the {mortgageRateYear} FHFA average for conventional purchase loans in {state.name}, across loan terms. Enter your purchase price and current lender quote to personalize the payment.</p>
            <p>Data Provided by Zillow Group. <a href="https://www.zillow.com/research/data/">Zillow Research housing data</a>.</p>
            <p>The property tax estimate starts at {benchmarkPercent(state)!.toFixed(3)}% of your home price. Select a county for its benchmark, enter a local assessment and rate, or use the full annual bill. Down payment, insurance and PMI start from editable examples.</p>
          </section>
          <section id="county-benchmarks" data-county-benchmarks>
            <h2>Property taxes by county in {state.name}</h2>
            <p>The {acsPeriod} Census medians describe owner-occupied homes and annual real estate taxes. The benchmark divides the tax median by the home value median and rounds the percentage to three decimal places.
              Compare the statewide figures with the {Math.min(5, counties.length)} county areas with the most owner-occupied homes. The calculator covers all {counties.length} county areas.</p>
            <ResultDataTable label="County benchmark comparison" caption={`${state.name} home values and real estate taxes, ${acsPeriod}`}>
              <thead><tr><th scope="col">Area</th><th scope="col">Median home value</th><th scope="col">Median annual tax</th><th scope="col">Tax ÷ value</th></tr></thead>
              <tbody>{[state, ...counties.slice(0, 5)].map(area => {
                const percent = benchmarkPercent(area);
                return <tr key={area.name}><th scope="row">{area.name}</th><td>{area.homeValue ? money(area.homeValue) : 'Unavailable'}</td>
                  <td>{taxLabel(area.annualTax)}</td><td>{percent === null ? 'Unavailable' : percent.toFixed(3) + '%'}</td></tr>;
              })}</tbody>
            </ResultDataTable>
            <p>For a parcel estimate, apply your local rate to its taxable assessed value after exemptions. Enter the billed annual amount when districts have different taxable values or add fixed assessments. <Link href="#mode-property-tax">Use the {state.name} property tax calculator</Link>.</p>
            <LocalTaxGuidance code={state.code}/>
          </section>
          <section>
            <h2>What one percentage point changes in {state.name}</h2>
            <p>On the {money(state.medianSalePrice)} example home with 10% down, the loan is {money(loan)}. Over 30 years, principal and interest are {money(monthlyPI)} per month at {state.interestRate.toFixed(1)}%.
              At {(state.interestRate + 1).toFixed(1)}%, that rises to {money(higherRate)}, a difference of {money(higherRate - monthlyPI)} a month before property tax, insurance and dues.</p>
            <p>Below 20% down, monthly PMI equals the original loan amount multiplied by the annual PMI rate and divided by 12. At 20% down or more, this conventional loan estimate starts with zero PMI. Your Loan Estimate shows the actual premium.</p>
          </section>
          <GuideSections sections={chapters} contents title={state.name + ' homebuyer guide'}/>
          <section id="sources">
            <h2>Sources for {state.name}</h2>
            <ul>{definition.sources.map(source => <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ul>
          </section>
        </article>
        <RelatedCalculatorAside slug="mortgage-calculator"/>
      </div>
    </div>
    <JsonLd data={calculatorApplicationData(title, path, definition)}/>
    <JsonLd data={{...article, about: {'@id': article.url + '#calculator'}, citation: definition.sources.map(source => source.url),
      articleSection: chapters.map(chapter => chapter.title)}}/>
    <JsonLd data={breadcrumbData([{name: 'Home', path: '/'}, {name: 'Finance', path: '/calculators/finance'}, {name: 'Mortgages by state', path: '/mortgage'}, {name: state.name, path}])}/>
  </>;
}
