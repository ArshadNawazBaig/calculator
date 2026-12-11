'use client';
import {Dropdown} from '@/components/ui/dropdown';
import {currencies, isCurrency, type Currency} from '@/lib/preferences';

const names = new Intl.DisplayNames(['en'], {type: 'currency'});
const options = currencies.map(code => ({
  value: code,
  label: code === 'USD' ? 'USD · US Dollar ($)' : `${code} · ${names.of(code) || code}`,
}));

export function CurrencySelect({value, onChange, id, disabled = false}: {value: Currency; onChange: (currency: Currency) => void; id: string; disabled?: boolean}) {
  return <Dropdown id={id} aria-label="Currency" value={value} onValueChange={next => {if (isCurrency(next)) onChange(next);}} options={options} searchable disabled={disabled}/>;
}
