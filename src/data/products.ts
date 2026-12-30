import { getCollection, type CollectionEntry } from 'astro:content';
import { pathOf } from './categories';

type Product = CollectionEntry<'products'>;

export const getProducts = async () =>
    (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);

/* A product is also in all categories above its own category. */
export const isIn = (product: Product, category: string) =>
    pathOf(product.data.category).some(({ id }) => id === category);

/* The first part of the product URL: `zippers` or `sliders`. */
export const sectionOf = (product: Product) => pathOf(product.data.category)[0].id;
