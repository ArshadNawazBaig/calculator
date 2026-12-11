'use client';
import {CurrencySelect} from '@/components/calculators/currency-select';
import {usePreferences} from '@/components/layout/preferences-provider';
import {Dropdown} from '@/components/ui/dropdown';
import {countryCurrencies, isCountry} from '@/lib/preferences';
import styles from './header.module.css';

const regionNames = new Intl.DisplayNames(['en'], {type: 'region'});
const countries = Object.keys(countryCurrencies).map(code => ({value: code, label: regionNames.of(code) || code}))
  .sort((a, b) => a.label.localeCompare(b.label, 'en'));

export default function RegionPreferences() {
  const {country, currency, setCountry, setCurrency, reset, custom} = usePreferences();
  return <div className={styles.regionPreferences}>
      <div><label htmlFor="preferred-country">Country / region</label><Dropdown id="preferred-country" aria-label="Country / region" value={country} options={countries} searchable onValueChange={value => {if (isCountry(value)) setCountry(value);}}/></div>
      <div><label htmlFor="preferred-currency">Currency</label><CurrencySelect id="preferred-currency" value={currency} onChange={setCurrency}/></div>
      <p>{custom ? 'Preferences apply in this browser.' : 'Choose your country and preferred currency.'}</p>
      <p>Country suggests a currency; it does not change tax or lending rules.</p>
      {custom && <button type="button" className={styles.resetPreferences} onClick={reset}>Reset preferences</button>}
  </div>;
}
