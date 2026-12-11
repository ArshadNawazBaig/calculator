import {BookOpen, Calculator, ChartNoAxesColumn} from 'lucide-react';
import styles from './calculator-navigation.module.css';

export function CalculatorNavigation() {
  return <nav className={`${styles.nav} no-print`} aria-label="On this page">
    <a href="#calculator-inputs"><Calculator size={17} aria-hidden="true"/>Your inputs</a>
    <a href="#calculation-summary"><ChartNoAxesColumn size={17} aria-hidden="true"/>Results</a>
    <a href="#how-it-works"><BookOpen size={17} aria-hidden="true"/>How it works</a>
  </nav>;
}
