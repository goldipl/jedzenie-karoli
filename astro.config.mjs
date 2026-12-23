// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://goldipl.github.io',
  base: '/jedzenie-karoli',
  trailingSlash: 'ignore',
  // Google Fonts, self-hosted at build time from their Fontsource npm packages.
  fonts: [
    {
      // Display: logo, headings.
      name: 'Madimi One',
      cssVariable: '--font-madimi-one',
      provider: fontProviders.npm(),
      options: { package: '@fontsource/madimi-one' },
      weights: [400],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      // Text and UI.
      name: 'Kanit',
      cssVariable: '--font-kanit',
      provider: fontProviders.npm(),
      options: { package: '@fontsource/kanit' },
      weights: [300, 400, 500, 600],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
