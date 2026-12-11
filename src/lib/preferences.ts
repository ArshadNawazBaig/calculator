export const defaultCurrency = 'USD';
export const currencies = [
  defaultCurrency, 'AED', 'ARS', 'AUD', 'BRL', 'CAD', 'CHF', 'EGP', 'EUR', 'GBP', 'INR',
  'JPY', 'KWD', 'MAD', 'MXN', 'NZD', 'PHP', 'PKR', 'QAR', 'SAR', 'SGD',
] as const;
export type Currency = (typeof currencies)[number];
export const preferenceKey = 'finflo.preferences.v1';
export const isCurrency = (value: unknown): value is Currency => currencies.some(currency => currency === value);

export function preferredCurrency(raw: string | null): Currency {
  if (!raw) return defaultCurrency;
  try {
    const currency: unknown = JSON.parse(raw)?.currency;
    return isCurrency(currency) ? currency : defaultCurrency;
  } catch { return defaultCurrency; }
}

// Update only metadata supplied by the calculator, never user-entered strings.
export function currencyText(text: string, currency: string) {
  return text.replace(/\$|£|\b(?:USD|CAD|GBP)\b/g, currency);
}

export function currencyLabel(text: string, currency: string) {
  const neutral: Record<string, string> = {
    Dollars: 'Fixed amount', 'Fixed annual dollars': 'Fixed annual amount',
    'Dollars in today’s purchasing power': 'Amount in today’s purchasing power',
  };
  return currencyText(Object.hasOwn(neutral, text) ? neutral[text] : text, currency === 'USD' ? '$' : currency);
}
