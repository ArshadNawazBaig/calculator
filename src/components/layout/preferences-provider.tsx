'use client';
import {createContext, useContext, useMemo, useSyncExternalStore, type ReactNode} from 'react';
import {I18nProvider} from 'react-aria/I18nProvider';
import {defaultCurrency, preferredCurrency, preferenceKey, type Currency} from '@/lib/preferences';

const changeEvent = 'finflo-preferences-change';
let memory: string | null = null;
let storageFailed = false;
function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {if (event.key === preferenceKey || event.key === null) listener();};
  window.addEventListener('storage', onStorage);
  window.addEventListener(changeEvent, listener);
  return () => {window.removeEventListener('storage', onStorage); window.removeEventListener(changeEvent, listener);};
}
function getSnapshot() {
  if (!storageFailed) {
    try {return window.localStorage.getItem(preferenceKey);} catch {storageFailed = true;}
  }
  return memory;
}
const getServerSnapshot = () => null;
function setCurrency(currency: Currency) {
  memory = currency === defaultCurrency ? null : JSON.stringify({currency});
  try {
    if (memory) window.localStorage.setItem(preferenceKey, memory);
    else window.localStorage.removeItem(preferenceKey);
  } catch {storageFailed = true;}
  window.dispatchEvent(new Event(changeEvent));
}
const Context = createContext<{currency: Currency; setCurrency: (currency: Currency) => void}>({
  currency: defaultCurrency, setCurrency: () => {},
});

export function PreferencesProvider({children}: {children: ReactNode}) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const value = useMemo(() => ({currency: preferredCurrency(raw), setCurrency}), [raw]);
  return <I18nProvider locale="en-US-u-ca-gregory"><Context.Provider value={value}>{children}</Context.Provider></I18nProvider>;
}
export const usePreferences = () => useContext(Context);
