<div align="center">

# Jedzenie Karoli

**A fast, accessible gluten-free recipe website built with Astro.**

Breakfasts, mains and desserts, all 100% gluten free.

[![Deploy to GitHub Pages](https://github.com/goldipl/jedzenie-karoli/actions/workflows/deploy.yml/badge.svg)](https://github.com/goldipl/jedzenie-karoli/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)
![Swiper](https://img.shields.io/badge/Swiper-12-0080FF?logo=swiper&logoColor=white)

[**Live demo →**](https://goldipl.github.io/jedzenie-karoli/)

</div>

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Managing content](#managing-content)
- [Customization](#customization)
- [Deployment](#deployment)

## Overview

**Jedzenie Karoli** ("Karola's Food") is a single-page recipe website for a home cook who cooks gluten free every day. It is a static site built with [Astro](https://astro.build). The pages ship as plain HTML and CSS, and JavaScript runs only where users interact with the page: the menu, the sliders and the recipe search and filters.

All content lives in typed JSON collections and TypeScript data files. To add a recipe or change a slide you edit one data file, with no CMS or database involved. Every entry is checked against a schema at build time.

> The website itself is in Polish. The code, comments and this documentation are in English.

## Features

### Recipes and navigation
- **Live search** in the header filters recipes as you type. Matching ignores case and Polish diacritics, so `zurek` finds *Żurek*. Pressing Enter scrolls to the results.
- **Category filters** for breakfasts, mains and desserts. Category tiles in the hero and chips in the menu open the recipe list already filtered.
- **"Show more" pagination**: 8 recipes show at first, and the button reveals the rest and moves keyboard focus to the first new card.
- **Result counts** use correct Polish plural forms (*1 przepis, 2 przepisy, 5 przepisów*).
- **Sticky header** that highlights the section in view (using `IntersectionObserver`), plus a mobile menu that closes on <kbd>Esc</kbd> or an outside click, and a back-to-top button.

### Sliders
- **Hero photo slider** ([Swiper](https://swiperjs.com)) with parallax, looping autoplay, an animated progress indicator, a pause/resume button, pause on hover and keyboard navigation.
- **Featured recipes carousel** ("Ulubione przepisy") with navigation and pagination.
- Autoplay is turned off for users who prefer reduced motion (`prefers-reduced-motion`).

### Accessibility
- Semantic landmarks, a skip-to-content link and labelled sections.
- `aria-pressed` on the filter buttons, `aria-current` on navigation links and `aria-live` regions that announce result counts and clipboard actions.
- Visible focus states, careful focus handling and Polish screen-reader labels for the slider controls.

### Performance and SEO
- Static output with minimal client-side JavaScript.
- Images are optimized at build time through `astro:assets` (WebP, responsive `srcset`).
- Google Fonts are self-hosted through the Astro Fonts API, with the critical weights preloaded.
- Canonical URLs, meta descriptions, Open Graph and Twitter cards. The 1200×630 social image is generated at build time.
- A web app manifest, plus favicons and iOS/Android icons generated from the brand mark by a script.

### Developer experience
- **Type-safe content**: Astro content collections with Zod schemas, so a typo in a category or a missing image fails the build.
- Strict TypeScript, scoped SCSS in each component and design tokens defined as CSS custom properties.
- `@/` path alias for imports from `src/`.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Astro 7](https://astro.build) (static output) |
| Language | TypeScript (`astro/tsconfigs/strict`) |
| Styling | SCSS (component-scoped) + CSS custom properties |
| Sliders | [Swiper 12](https://swiperjs.com) (Parallax, Autoplay, A11y, Keyboard modules) |
| Images | `astro:assets` + [sharp](https://sharp.pixelplumbing.com) |
| Fonts | [Madimi One](https://fonts.google.com/specimen/Madimi+One) (display) and [Kanit](https://fonts.google.com/specimen/Kanit) (text), self-hosted via Fontsource |
| CI/CD | GitHub Actions → GitHub Pages |

## Getting started

### Prerequisites

- **Node.js 22.23 or newer** (Node 26 is recommended; see [`.nvmrc`](.nvmrc))
- npm

### Installation

```sh
git clone https://github.com/goldipl/jedzenie-karoli.git
cd jedzenie-karoli
nvm use          # optional: switch to the Node version in .nvmrc
npm install
npm run dev
```

The dev server runs at **http://localhost:4321/jedzenie-karoli**. The `/jedzenie-karoli` path comes from the `base` setting in `astro.config.mjs`, which the site needs on GitHub Pages.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server with hot reload. |
| `npm run build` | Type-check the project (`astro check`) and build the production site into `./dist`. |
| `npm run preview` | Serve the production build locally. |
| `npm run check` | Run Astro's type and diagnostics check only. |
| `npm run icons` | Generate the favicons, Apple touch icon and manifest icons into `./public` from the brand mark. |

## Project structure

```text
.
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── public/                        # Static files: favicons, app icons, web manifest
├── scripts/generate-icons.mjs     # Icon generator (sharp)
├── src/
│   ├── assets/food/               # Recipe photos (optimized at build time)
│   ├── components/                # Header, Hero, FeaturedSlider, Recipes, RecipeCard,
│   │                              # About, Contact, Footer, Logo, Icon
│   ├── content/
│   │   ├── hero.json              # Hero slider photos
│   │   ├── recipes.json           # Recipe list
│   │   └── slides.json            # Featured recipes carousel
│   ├── content.config.ts          # Content collection schemas (Zod)
│   ├── data/
│   │   ├── brand.ts               # Logo mark geometry and brand colours
│   │   ├── categories.ts          # Categories, labels, blurbs and icons
│   │   └── site.ts                # Site metadata, navigation and section copy
│   ├── layouts/BaseLayout.astro   # HTML shell, meta tags, fonts
│   ├── pages/index.astro          # The single page
│   ├── styles/                    # Global styles, design tokens, SCSS mixins
│   └── utils/url.ts               # Prefixes links with the base path
├── astro.config.mjs
└── package.json
```

## Managing content

All content is stored in `src/content/*.json`. Each entry needs a unique `id`. Image paths are relative to the JSON file, so photos go in `src/assets/food/` and are referenced as `../assets/food/<file>.jpg`. Entries are sorted by `order`.

### Adding a recipe

Add an entry to [`src/content/recipes.json`](src/content/recipes.json):

```json
{
  "id": "dessert-07",
  "title": "Bezglutenowy sernik",
  "category": "desery",
  "image": "../assets/food/sernik.jpg",
  "imageAlt": "A slice of cheesecake on a plate",
  "url": "https://example.com/full-recipe",
  "order": 7
}
```

| Field | Required | Description |
| --- | --- | --- |
| `id` | ✅ | Unique identifier. |
| `title` | ✅ | Recipe name shown on the card. It is also what search matches. |
| `category` | ✅ | One of `sniadania` (breakfasts), `obiady` (mains), `desery` (desserts). |
| `image` | ✅ | Path to the photo. |
| `imageAlt` | ✅ | Alternative text for the photo. |
| `url` | | Link to the full recipe. Without it, the card is not clickable. |
| `order` | | Sort order (default `0`). |

### Hero slider

Entries in [`src/content/hero.json`](src/content/hero.json) take the same fields as recipes, plus an optional `focus` field:

```json
{
  "id": "pomegranate-salad",
  "title": "Sałatka z roszponki z granatem i boczkiem",
  "category": "obiady",
  "image": "../assets/food/food_01.jpg",
  "imageAlt": "A plate of lamb's lettuce salad with pomegranate seeds",
  "focus": "40% 50%",
  "order": 3
}
```

`focus` sets the CSS `object-position` used when the photo is cropped (default `50% 50%`). On desktop, portrait photos are cropped to a near-square frame, so point `focus` at the dish. Photos at least 2000 px wide give the best results.

### Featured carousel

Entries in [`src/content/slides.json`](src/content/slides.json) use `title`, `description`, `image`, `imageAlt` and the optional `url` and `order`.

### Categories

Categories are defined in [`src/data/categories.ts`](src/data/categories.ts), together with their display labels, short descriptions and icons. The content schemas use the same list, so a new category is validated everywhere once it is added there.

## Customization

### Copy and metadata
Section copy (hero, About, Contact), navigation, the site title, the description and the hashtag are in [`src/data/site.ts`](src/data/site.ts). Set the `email` field to show the e-mail button and card in the Contact section; leave it empty to hide them.

### Colours and design tokens
The palette is defined as CSS custom properties in [`src/styles/global.scss`](src/styles/global.scss):

| Token group | Purpose |
| --- | --- |
| `--stone-*`, `--color-panel` | Warm grey panels and cards on a white page background |
| `--ink-*` | Text and dark buttons |
| `--paprika-*`, `--color-primary` | Accent colour |
| `--olive-*` | Secondary accent |
| `--radius-*` | Corner radii (buttons and tags use `--radius-pill`) |

### Logo and icons
The mark is a round fruit (tomato or bell pepper) with a leaf and a "K" from Madimi One converted to outlines. Its geometry and colours are in [`src/data/brand.ts`](src/data/brand.ts), and [`Logo.astro`](src/components/Logo.astro) uses them (`tone="light"` for dark backgrounds). If you change the brand colours, update `brandColors` and regenerate the icons:

```sh
npm run icons
```

## Deployment

Every push to `master` runs the [GitHub Actions workflow](.github/workflows/deploy.yml), which builds the site with the official [`withastro/action`](https://github.com/withastro/action) on Node 26 and publishes it to **GitHub Pages**. The workflow can also be started by hand from the *Actions* tab.

To deploy to another host or path, change `site` and `base` in [`astro.config.mjs`](astro.config.mjs).

---

<div align="center">

Made with ❤️ and no gluten · [goldipl.github.io/jedzenie-karoli](https://goldipl.github.io/jedzenie-karoli/)

</div>
