'use client';
import {ChevronDown, LockKeyhole} from 'lucide-react';
import {useState} from 'react';
import dynamic from 'next/dynamic';
import {usePreferences} from '@/components/layout/preferences-provider';
import {Button} from '@/components/ui/button';
import {calculatorCurrencyPolicy} from '@/lib/calculators/currency-policy';
import type {Mode} from '@/lib/calculators/types';
import styles from './currency-preference.module.css';

const CurrencySelect = dynamic(() => import('@/components/calculators/currency-select').then(module => module.CurrencySelect));

export function CalculatorCurrency({slug, mode, disabled}: {slug: string; mode: Mode; disabled: boolean}) {
  const {currency, setCurrency} = usePreferences();
  const [opened, setOpened] = useState(false);
  const policy = calculatorCurrencyPolicy(slug, mode);
  if (policy.kind === 'none' || policy.kind === 'independent') return null;
  if (policy.kind === 'selectable') return <details className={`${styles.panel} ${styles.disclosure}`} data-calculator-currency
    ref={element => { if (element?.open && !opened) setOpened(true)}}
    onToggle={event => { if (event.currentTarget.open) setOpened(true)}}>
    <summary><span>Currency: <strong>{currency}</strong></span><ChevronDown size={16} aria-hidden="true"/></summary>
    <div className={styles.controls}>
      <div className={styles.selection}>
        <label htmlFor="calculator-currency">Currency</label>
        {opened ? <CurrencySelect id="calculator-currency" value={currency} onChange={setCurrency} disabled={disabled}/> : <Button id="calculator-currency" type="button" variant="secondary" disabled>{currency}</Button>}
      </div>
      <p aria-live="polite">{`Enter all amounts in ${currency}. Changing currency keeps numbers unchanged; no exchange rate is applied.`}</p>
    </div>
  </details>;
  return <div className={styles.panel} data-calculator-currency>
      <strong><LockKeyhole size={16} aria-hidden="true"/>{`Calculator currency: ${policy.currency}`}</strong>
      <p>{`This model uses ${policy.currency}. Your currency preferences do not change its regional rules.`}</p>
  </div>;
}
