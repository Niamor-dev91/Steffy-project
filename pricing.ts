// Grille tarifaire (prix HT « à partir de »). Les libellés sont dans src/i18n/*.ts → pricing.
export const PROCESS_ICONS = ['search', 'pen', 'camera', 'scissors'];

export type OfferPrice = { price: number; monthly?: boolean; popular?: boolean };
export const OFFER_GROUPS: { key: 'post-production' | 'focus' | 'serie-duo' | 'serie-rythme'; offers: OfferPrice[] }[] = [
  { key: 'post-production', offers: [{ price: 200 }, { price: 600, popular: true }, { price: 1200 }] },
  { key: 'focus', offers: [{ price: 450 }, { price: 1400, popular: true }, { price: 2400 }] },
  { key: 'serie-duo', offers: [{ price: 750, monthly: true }, { price: 1250, monthly: true, popular: true }, { price: 2000, monthly: true }] },
  { key: 'serie-rythme', offers: [{ price: 1200, monthly: true }, { price: 2000, monthly: true, popular: true }, { price: 3200, monthly: true }] },
];

export const EXTRA_ICONS = ['drone', 'mic', 'users', 'music', 'zap'];
