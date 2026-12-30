/* The first language is the default. */
export const languages = ['el', 'en'] as const;

export type Language = (typeof languages)[number];

export type Translated = Record<Language, string>;

export const flags: Record<Language, { image: string; name: string }> = {
    el: { image: '/assets/img/flag/flag-greek.png', name: 'Ελληνικά' },
    en: { image: '/assets/img/flag/flag-english.png', name: 'English' },
};
