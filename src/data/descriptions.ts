import type { Language, Translated } from './language';

/* The texts for search engines. They show approximately 155 characters. */

const company: Translated = {
    el: 'από την DNM. Κατασκευή φερμουάρ στη Θεσσαλονίκη από το 1986.',
    en: 'from DNM, zipper manufacturer in Thessaloniki, Greece, since 1986.',
};

const products: Translated = {
    el: 'προϊόντα',
    en: 'products',
};

export const homeDescription: Translated = {
    el: 'Η DNM κατασκευάζει φερμουάρ στη Θεσσαλονίκη από το 1986. Δείτε φερμουάρ nylon, κοκάλλινα και μεταλλικά, οδηγούς, ταινίες και Velcro.',
    en: 'DNM has made zippers in Thessaloniki, Greece, since 1986. See our nylon, bone, and metal zippers, sliders, tapes, and Velcro.',
};

export const velcroDescription: Translated = {
    el: 'Ταινίες Velcro από την DNM, σε πλάτη από 16 έως 100 mm. Δείτε τον πίνακα με τις αντοχές και τις δοκιμές στο πλύσιμο.',
    en: 'Velcro tapes from DNM, 16 to 100 mm wide. See the table with the strength and the washing tests.',
};

/* Some categories have no products. */
export const describeCategory = (title: string, count: number, lang: Language) =>
    `${title}${count > 1 ? `: ${count} ${products[lang]}` : ''} ${company[lang]}`;

export const describeProduct = (name: string, category: string, lang: Language) =>
    `${name}, ${category}, ${company[lang]}`;
