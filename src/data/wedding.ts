// Simulateur de tarif mariage — montants HT, TVA 20 %, affichage TTC.
// Les noms et descriptions sont dans src/i18n/*.ts → wedding (même ordre).
export const WEDDING = {
  vat: 0.2,
  packages: [
    { id: 'f1', ht: 1100 },
    { id: 'f2', ht: 1500 },
    { id: 'f3', ht: 2300 },
    { id: 'f4', ht: 3100 },
    { id: 'f5', ht: 3900 },
  ],
  extras: [
    { id: 'e1', ht: 400 },
    { id: 'e2', ht: 600 },
    { id: 'e3', ht: 300, byPackage: { f1: 300, f2: 400, f3: 500, f4: 600, f5: 700 } as Record<string, number> },
  ] as { id: string; ht: number; byPackage?: Record<string, number> }[],
  deliveries: [
    { id: 'l1', ttc: 0 },
    { id: 'l2', ttc: 70 },
  ],
};
