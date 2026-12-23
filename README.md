# Jedzenie Karoli

Strona z przepisami bez glutenu – śniadania, obiady i desery.

## Live :star2:
https://goldipl.github.io/jedzenie-karoli/

## Technologie
* [Astro](https://astro.build) 7 – statyczna strona, minimalna ilość JS (menu, slider, filtry przepisów)
* TypeScript (strict)
* SCSS (style scoped w komponentach)
* [Swiper](https://swiperjs.com) – slider zdjęć w hero (parallax, autoplay z pauzą) i slider polecanych przepisów
* `astro:assets` – automatyczna optymalizacja zdjęć (WebP, `srcset`)
* Astro Fonts API – samohostowane fonty Google: [Madimi One](https://fonts.google.com/specimen/Madimi+One) (logo, nagłówki) i [Kanit](https://fonts.google.com/specimen/Kanit) (tekst)
* GitHub Actions → GitHub Pages

## Uruchomienie
Wymagany Node.js 22.23+ (zalecany 26, zob. `.nvmrc`).

```sh
npm install
npm run dev      # serwer deweloperski: http://localhost:4321/jedzenie-karoli
npm run build    # astro check + build do ./dist
npm run preview  # podgląd zbudowanej strony
npm run icons    # wygeneruj favicony i ikony iOS/Android do ./public (ze znaku w src/data/brand.ts)
```

## Struktura

```text
src/
├── assets/food/         # zdjęcia (optymalizowane przy buildzie)
├── components/          # Logo, Header, Hero, FeaturedSlider, Recipes, RecipeCard, About, Contact, Footer, Icon
├── content/
│   ├── hero.json        # duże zdjęcia w sliderze hero
│   ├── recipes.json     # przepisy (kategoria, tytuł, zdjęcie, link)
│   └── slides.json      # slajdy w sliderze „Ulubione przepisy”
├── content.config.ts    # schematy kolekcji (walidacja danych)
├── data/site.ts         # teksty: hero, O mnie, Kontakt, linki, nawigacja
├── data/categories.ts   # kategorie przepisów
├── data/brand.ts        # znak logo (wspólny dla logo i faviconów)
├── layouts/BaseLayout.astro
├── pages/index.astro
└── styles/              # paleta (zmienne CSS), przyciski, typografia, mixiny SCSS
```

## Dodawanie przepisu
Dodaj wpis do `src/content/recipes.json`, np.:

```json
{
  "id": "deser-07",
  "title": "Bezglutenowy sernik",
  "category": "desery",
  "image": "../assets/food/sernik.jpg",
  "imageAlt": "Kawałek sernika na talerzu",
  "order": 7
}
```

Pole `url` (link do pełnego przepisu) jest opcjonalne – karta bez niego nie jest klikalna. To samo dotyczy `slides.json` i `hero.json`.

Dostępne kategorie: `sniadania`, `obiady`, `desery` (nazwy, krótkie opisy i ikony kafelków w hero są w `src/data/categories.ts`). Przepisy można filtrować po kategorii; domyślnie widać 8, resztę odsłania „Pokaż więcej”.

Wyszukiwarka w nagłówku przeszukuje tytuły i kategorie przepisów (bez względu na wielkość liter i polskie znaki: „zurek” znajdzie „Żurek”). Wyniki filtrują się w trakcie pisania, a Enter przewija do listy.

## Slider w hero
Zdjęcia w hero to wpisy w `src/content/hero.json`:

```json
{
  "id": "salatka-z-granatem",
  "title": "Sałatka z roszponki z granatem i boczkiem",
  "category": "obiady",
  "image": "../assets/food/food_01.jpg",
  "imageAlt": "Talerz sałatki z roszponki z pestkami granatu",
  "focus": "40% 50%",
  "order": 3
}
```

`focus` to punkt kadrowania zdjęcia (CSS `object-position`) – na desktopie pionowe zdjęcie jest przycinane do formatu zbliżonego do kwadratu, więc ustaw go na danie. Najlepiej sprawdzają się zdjęcia o szerokości min. 2000 px.

## Edycja treści
Teksty sekcji (hero, O mnie, Kontakt) są w `src/data/site.ts`. Aby w sekcji Kontakt pojawił się przycisk i karta e-mail, uzupełnij pole `email`.

## Kolorystyka
Paleta jest zdefiniowana jako zmienne CSS w `src/styles/global.scss`: białe tło strony, jasne panele i karty w ciepłej szarości (`--stone-*`, `--color-panel`), atrament (`--ink-*`, ciemne przyciski), papryka (`--paprika-*`, kolor akcentu `--color-primary`) i oliwka (`--olive-*`). Zaokrąglenia ustawiają `--radius-*` (przyciski i etykiety mają kształt pigułki: `--radius-pill`). Po zmianie kolorów logo zaktualizuj też `brandColors` w `src/data/brand.ts` i uruchom `npm run icons`.

## Logo
Znak to okrągły owoc (pomidor / papryka) z listkiem i literą „K” z fontu Madimi One zamienioną na krzywe – geometria jest w `src/data/brand.ts`, komponent w `src/components/Logo.astro` (wariant `tone="light"` na ciemne tło).
