import manifest from '@/data/calculator-visuals.json';
import themes from '@/data/calculator-visual-themes.json';

type Entry = {theme: string; symbol: string; repeatedSymbol: boolean};
type Theme = {motif: string};

/** Describe the actual pictograms, using the same copy in the page and share card. */
export function calculatorVisual(slug: string, title: string) {
  const entry = (manifest as Record<string, Entry>)[slug];
  if (!entry) return undefined;
  const theme = (themes.themes as Record<string, Theme>)[entry.theme];
  const symbol = entry.symbol;
  if (!theme || !symbol) return undefined;
  const template = entry.repeatedSymbol ? themes.repeatedTemplate : themes.template;
  const alt = template.replace('{tool}', () => title).replace('{symbol}', () => symbol).replace('{motif}', () => theme.motif);
  return {
    src: `/illustrations/calculators/${slug}.webp`,
    socialSrc: `/illustrations/calculators/${slug}-social.jpg`,
    width: 1200,
    height: 630,
    alt,
  };
}
