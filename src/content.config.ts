import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './data/categories';

const products = defineCollection({
    loader: glob({ pattern: '*.yml', base: './src/content/products' }),
    schema: ({ image }) =>
        z.strictObject({
            category: z.enum(categories.map(({ id }) => id)),
            /* The position in the lists of products. */
            order: z.number(),
            image: image(),
            name: z.strictObject({ el: z.string().min(1), en: z.string().min(1) }),
        }),
});

export const collections = { products };
