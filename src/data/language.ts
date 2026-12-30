/* The first language is the default. */
export const languages = ['el', 'en'] as const;

export type Language = (typeof languages)[number];

export type Translated = Record<Language, string>;
