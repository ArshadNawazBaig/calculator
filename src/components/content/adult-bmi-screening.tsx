import Link from '@/components/document-link';
import styles from './explanation.module.css';

/** Interpretation help for the adult screening page; no individual weight targets. */
export function AdultBmiScreening() {
  const categories = [
    ['Underweight', 'Below 18.5'],
    ['Healthy-weight range', '18.5 to below 25'],
    ['Overweight', '25 to below 30'],
    ['Obesity range', '30 and above'],
  ];
  return <section id="adult-screening-guide" className={styles.panel} aria-labelledby="adult-screening-heading">
    <h2 id="adult-screening-heading">Read an adult BMI category in three steps</h2>
    <h3>1. Choose the reference for the person’s age</h3>
    <p>This page applies adult categories from age 20. For ages 2 through 19, use sex-specific BMI-for-age percentiles instead of adult cutoffs. Changing the adult age input does not turn an adult category into a child percentile.</p>
    <nav className={styles.methodLinks} aria-label="Choose an age-appropriate BMI method">
      <Link href="#mode-adult">Adult screening: age 20 and older</Link>
      <Link href="/bmi-calculator#mode-child">Child and teen BMI-for-age: ages 2–19</Link>
    </nav>
    <h3>2. Read the boundary before interpreting the label</h3>
    <p>The category uses the BMI calculated from your entries before display rounding. An exact BMI of 25 belongs to the 25-to-below-30 interval; 30 belongs to the interval beginning at 30. These are screening boundaries, not a diagnosis or personal goals.</p>
    <div className={styles.scroll} role="region" aria-label="Adult BMI category reference" tabIndex={0}>
      <table className={styles.table}>
        <caption>CDC adult screening categories, age 20 and older</caption>
        <thead><tr><th scope="col">Screening category</th><th scope="col">BMI interval (kg/m²)</th></tr></thead>
        <tbody>{categories.map(([category, interval]) => <tr key={category}><th scope="row">{category}</th><td>{interval}</td></tr>)}</tbody>
      </table>
    </div>
    <h3>3. Check why a rounded number can look inconsistent</h3>
    <p>In this arithmetic example, height stays at 175 cm, so height squared is 1.75² = 3.0625 m². Dividing 76.56 kg by 3.0625 gives about 24.99918; dividing 76.5625 kg by the same value gives exactly 25. Both display as 25 with at most two decimal places, while the unrounded values fall in different intervals.</p>
    <div className={styles.scroll} role="region" aria-label="BMI rounding example" tabIndex={0}>
      <table className={styles.table}>
        <caption>A fixed numerical example at 175 cm, not recommended weights</caption>
        <thead><tr><th scope="col">Example input</th><th scope="col">BMI before display rounding</th><th scope="col">Screening category</th></tr></thead>
        <tbody>
          <tr><th scope="row">76.56 kg</th><td>24.999183…</td><td>Healthy-weight range</td></tr>
          <tr><th scope="row">76.5625 kg</th><td>25</td><td>Overweight</td></tr>
        </tbody>
      </table>
    </div>
    <p>The extra decimal places demonstrate the arithmetic; they do not make a scale or height measurement that precise. Check units and measurement accuracy when a result is close to a boundary. A small category change alone cannot establish a sudden change in health. BMI also does not distinguish muscle from fat, and a healthcare professional can consider other information with the result.</p>
    <p><Link href="/guides/bmi-as-a-screening-tool">Read what adult BMI can and cannot tell you</Link>{' · '}<a href="https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html" target="_blank" rel="noreferrer">CDC adult category reference<span className="sr-only"> (opens in a new tab)</span></a>{' · '}<a href="https://www.cdc.gov/bmi/child-teen-calculator/bmi-categories.html" target="_blank" rel="noreferrer">CDC child and teen reference<span className="sr-only"> (opens in a new tab)</span></a></p>
  </section>;
}
