export const categories = ['sniadania', 'obiady', 'desery'] as const;

export type Category = (typeof categories)[number];

export const categoryLabels: Record<Category, string> = {
  sniadania: 'Śniadania',
  obiady: 'Obiady',
  desery: 'Desery',
};

/** Short description shown on the category tiles. */
export const categoryBlurbs: Record<Category, string> = {
  sniadania: 'Na dobry początek dnia',
  obiady: 'Sycące dania na co dzień',
  desery: 'Słodko i bez glutenu',
};

/** Icon (from Icon.astro) for each category. */
export const categoryIcons = {
  sniadania: 'coffee',
  obiady: 'bowl',
  desery: 'cupcake',
} as const satisfies Record<Category, string>;

/** Polish plural: 1 przepis, 2–4 przepisy, 5+ przepisów (but 12–14 przepisów). */
export const recipesWord = (n: number) =>
  n === 1 ? 'przepis' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'przepisy' : 'przepisów';
