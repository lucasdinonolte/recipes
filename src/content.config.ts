import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/recipes' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    image: image().optional(),
    imageAlt: z.string().optional(),
    ingredients: z.array(z.string()),
    steps: z.array(z.string()),
    prepTime: z.coerce.number(),
    tags: z.array(z.string()).optional(),
    variants: z.array(reference('recipes')).default([]),
  }),
});

export const collections = {
  recipes,
};
