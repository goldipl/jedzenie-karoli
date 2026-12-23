import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './data/categories';

const recipes = defineCollection({
  loader: file('src/content/recipes.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(categories),
      image: image(),
      imageAlt: z.string(),
      /** Optional link to the full recipe. Without it the card is not clickable. */
      url: z.url().optional(),
      order: z.number().int().default(0),
    }),
});

const slides = defineCollection({
  loader: file('src/content/slides.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      imageAlt: z.string(),
      /** Optional link to the full recipe. Without it the card is not clickable. */
      url: z.url().optional(),
      order: z.number().int().default(0),
    }),
});

/** Large photo slides at the top of the page. */
const hero = defineCollection({
  loader: file('src/content/hero.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(categories),
      image: image(),
      imageAlt: z.string(),
      /** Optional link to the full recipe. Without it the card is not clickable. */
      url: z.url().optional(),
      /** CSS object-position used when the photo is cropped, e.g. "50% 40%". */
      focus: z.string().default('50% 50%'),
      order: z.number().int().default(0),
    }),
});

export const collections = { recipes, slides, hero };
