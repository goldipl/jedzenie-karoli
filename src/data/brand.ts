/**
 * Brand mark: a ripe, round fruit (tomato / paprika) with a leaf, carrying the "K" of Karola
 * set in Madimi One (converted to outlines). Drawn on a 48×48 grid.
 *
 * Shared by the logo (`components/Logo.astro`) and the icon generator (`scripts/generate-icons.mjs`),
 * so the favicon always matches the logo.
 */
export const mark = {
  fruit: { cx: 24, cy: 28, r: 19.5 },
  /** Stroked, 2.4 units wide, round caps. */
  stem: 'M24 9.5C23.6 7 22.4 5 20.6 3.6',
  leaf: 'M24.6 8.9C26.6 4.2 32.4 1.6 38.6 2.9C36.2 8.3 30 10.6 24.6 8.9Z',
  letter:
    'M28.45 38Q26.47 38 26.47 36.15L26.47 32.05Q26.47 30.79 25.96 30.14Q25.44 29.49 24.2 29.49Q22.85 29.49 22.2 30.05Q21.56 30.6 21.56 31.98L21.56 35.94Q21.56 38 19.65 38Q17.75 38 17.75 35.94L17.75 21.06Q17.75 19 19.65 19Q21.56 19 21.56 21.06L21.56 27.27Q21.93 26.9 22.32 26.69Q22.72 26.48 23.64 26.21Q24.96 25.84 25.47 24.65Q25.97 23.47 25.97 20.85Q25.97 19.87 26.39 19.44Q26.81 19 27.74 19Q29.7 19 29.7 20.98Q29.7 23.62 29.14 25.28Q28.59 26.93 27.42 27.83Q30.25 29.04 30.25 32.11L30.25 36.15Q30.25 38 28.45 38Z',
} as const;

/** Hex values for the generated icons, where CSS variables are not available. Keep in sync with global.scss. */
export const brandColors = {
  paprika: '#c2431f', // --paprika-600
  olive: '#5e7a2e', // --olive-500
  cream: '#fffdfa', // --cream-50
};
