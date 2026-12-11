'use client';

import Link from '@/components/document-link';
import styles from '@/components/calculators/currency-preference.module.css';
import {Dropdown} from '@/components/ui/dropdown';
import {mortgageStates, stateMortgagePath} from '@/lib/mortgage-states';
import {useHydrated} from '@/lib/use-hydrated';

const options = [
  {value: '/mortgage-calculator', label: 'General mortgage calculator'},
  ...mortgageStates.map(state => ({value: stateMortgagePath(state), label: state.name})),
];

export function MortgageStatePicker({current = '/mortgage-calculator'}: {current?: string}) {
  const hydrated = useHydrated();
  return <div className={styles.panel} data-state-picker>
    <div className={styles.selection}>
    <label id="mortgage-state-label" htmlFor="mortgage-state">US state</label>
    <Dropdown id="mortgage-state" aria-labelledby="mortgage-state-label" aria-describedby="mortgage-state-help"
      value={current} options={options} searchable disabled={!hydrated}
      onValueChange={path => {
        if (!options.some(option => option.value === path) || path === current) return;
        const taxMode = path !== '/mortgage-calculator' && ['#mode-property-tax', '#property-tax'].includes(window.location.hash);
        window.location.assign(path + (taxMode ? '#mode-property-tax' : ''));
      }}/>
    </div>
    <p id="mortgage-state-help">Choose a state to load its mortgage rate, median sale price and property taxes. <Link className="text-link" href="/mortgage">Compare all 50 states</Link>.</p>
  </div>;
}
