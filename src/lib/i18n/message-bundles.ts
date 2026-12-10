import type {CategoryId} from '@/lib/site';
import type {Dictionary, Locale} from './config';

export type MessageSection = CategoryId | 'shared';
const bundles = new Map<string, Promise<Dictionary>>();

// React can retry a suspended render. Reuse the same promise for each of the
// finite locale/section pairs in both server rendering and browser hydration.
export function messageBundle(locale: Exclude<Locale, 'en'>, section: MessageSection): Promise<Dictionary> {
  const key = `${locale}/${section}`;
  let bundle = bundles.get(key);
  if (!bundle) {
    bundle = import(`../../generated/locale-messages/${locale}/${section}.json`).then(module => module.default as Dictionary);
    bundles.set(key, bundle);
  }
  return bundle;
}
