import type { Translated } from './language';

export interface Category {
    /* The URL of the category page. */
    id: string;
    /* The category above this one. */
    parent?: string;
    /* The short name in the menu. Without it, the category is not in the menu. */
    menu?: Translated;
    /* The full name. */
    title: Translated;
}

/* The order is the order in the menu. */
export const categories: Category[] = [
    {
        id: 'zippers',
        menu: { el: 'ΦΕΡΜΟΥΑΡ', en: 'ZIPPERS' },
        title: { el: 'Φερμουάρ', en: 'Zippers' },
    },
    {
        id: 'zippers-nylon',
        parent: 'zippers',
        menu: { el: 'NYLON', en: 'NYLON' },
        title: { el: 'Φερμουάρ Nylon', en: 'Zippers Nylon' },
    },
    {
        id: 'zippers-nylon-no3',
        parent: 'zippers-nylon',
        menu: { el: 'No3', en: 'No3' },
        title: { el: 'Φερμουάρ Nylon No3', en: 'Zippers Nylon No3' },
    },
    {
        id: 'zippers-nylon-no5',
        parent: 'zippers-nylon',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Φερμουάρ Nylon No5', en: 'Zippers Nylon No5' },
    },
    {
        id: 'zippers-bone',
        parent: 'zippers',
        menu: { el: 'ΚΟΚΑΛΛΙΝΑ', en: 'BONE' },
        title: { el: 'Φερμουάρ Κοκάλλινα', en: 'Zippers Bone' },
    },
    {
        id: 'zippers-bone-no3',
        parent: 'zippers-bone',
        menu: { el: 'No3', en: 'No3' },
        title: { el: 'Φερμουάρ Κοκάλλινα No3', en: 'Zippers Bone No3' },
    },
    {
        id: 'zippers-bone-no5',
        parent: 'zippers-bone',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Φερμουάρ Κοκάλλινα No5', en: 'Zippers Bone No5' },
    },
    {
        id: 'zippers-bone-no8',
        parent: 'zippers-bone',
        menu: { el: 'No8', en: 'No8' },
        title: { el: 'Φερμουάρ Κοκάλλινα No8', en: 'Zippers Bone No8' },
    },
    {
        id: 'zippers-metal',
        parent: 'zippers',
        menu: { el: 'ΜΕΤΑΛΛΙΚΑ', en: 'METAL' },
        title: { el: 'Φερμουάρ Μεταλλικά', en: 'Zippers Metal' },
    },
    {
        id: 'zippers-metal-gold',
        parent: 'zippers-metal',
        menu: { el: 'ΧΡΥΣΟ', en: 'GOLD' },
        title: { el: 'Φερμουάρ Μεταλλικά Χρυσά', en: 'Zippers Metal Gold' },
    },
    {
        id: 'zippers-metal-black-nickel',
        parent: 'zippers-metal',
        menu: { el: 'ΜΑΥΡΟ ΝΙΚΕΛ', en: 'BLACK NICKEL' },
        title: { el: 'Φερμουάρ Μεταλλικά Μαύρου Νικέλ', en: 'Zippers Metal Black Nickel' },
    },
    {
        id: 'zippers-metal-aluminium-nickel',
        parent: 'zippers-metal',
        menu: { el: 'ΝΙΚΕΛ ΑΛΟΥΜΙΝΙΟΥ', en: 'ALUMINIUM NICKEL' },
        title: { el: 'Φερμουάρ Μεταλλικά Νικέλ Αλουμινίου', en: 'Zippers Metal Aluminium Nickel' },
    },
    {
        id: 'zippers-metal-bronze',
        parent: 'zippers-metal',
        menu: { el: 'ΜΠΡΟΝΖΕ', en: 'BRONZE' },
        title: { el: 'Φερμουάρ Μεταλλικά Μπρονζέ', en: 'Zippers Metal Bronze' },
    },
    {
        id: 'zippers-special',
        parent: 'zippers',
        menu: { el: 'ΕΙΔΙΚΑ', en: 'SPECIAL' },
        title: { el: 'Φερμουάρ Ειδικά', en: 'Zippers Special' },
    },
    {
        id: 'zippers-special-spiral',
        parent: 'zippers-special',
        title: { el: 'Φερμουάρ Ειδικά Σπιράλ', en: 'Zippers Special Spiral' },
    },
    {
        id: 'zippers-special-bone',
        parent: 'zippers-special',
        menu: { el: 'ΚΟΚΑΛΛΙΝΑ', en: 'BONE' },
        title: { el: 'Φερμουάρ Ειδικά Κοκάλλινα', en: 'Zippers Special Bone' },
    },
    {
        id: 'zippers-special-bone-no5',
        parent: 'zippers-special-bone',
        title: { el: 'Φερμουάρ Ειδικά Κοκάλλινα No5', en: 'Zippers Special Bone No5' },
    },
    {
        id: 'zippers-special-bone-no8',
        parent: 'zippers-special-bone',
        title: { el: 'Φερμουάρ Ειδικά Κοκάλλινα No8', en: 'Zippers Special Bone No8' },
    },
    {
        id: 'zippers-special-metal',
        parent: 'zippers-special',
        title: { el: 'Φερμουάρ Ειδικά Μεταλλικά', en: 'Zippers Special Metal' },
    },
    {
        id: 'zippers-tape',
        parent: 'zippers',
        menu: { el: 'ΤΑΙΝΕΙΕΣ', en: 'TAPES' },
        title: { el: 'Φερμουάρ Ταινίες', en: 'Zippers Tape' },
    },
    {
        id: 'zippers-tape-bone',
        parent: 'zippers-tape',
        title: { el: 'Φερμουάρ Ταινίες Κοκάλλινες', en: 'Zippers Tape Bone' },
    },
    {
        id: 'zippers-tape-no5',
        parent: 'zippers-tape-bone',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Φερμουάρ Ταινίες Κοκάλλινες No5', en: 'Zippers Tape Bone No5' },
    },
    {
        id: 'sliders',
        menu: { el: 'ΟΔΗΓΟΙ', en: 'SLIDERS' },
        title: { el: 'Οδηγοί', en: 'Sliders' },
    },
    {
        id: 'sliders-spiral',
        parent: 'sliders',
        menu: { el: 'ΣΠΙΡΑΛ', en: 'SPIRAL' },
        title: { el: 'Οδηγοί Σπιράλ', en: 'Sliders Spiral' },
    },
    {
        id: 'sliders-spiral-no5',
        parent: 'sliders-spiral',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Οδηγοί Σπιράλ No5', en: 'Sliders Spiral No5' },
    },
    {
        id: 'sliders-spiral-no10',
        parent: 'sliders-spiral',
        menu: { el: 'No10', en: 'No10' },
        title: { el: 'Οδηγοί Σπιράλ No10', en: 'Sliders Spiral No10' },
    },
    {
        id: 'sliders-metal-aluminium-nickel',
        parent: 'sliders',
        menu: { el: 'ΝΙΚΕΛ ΑΛΟΥΜΙΝΙΟΥ', en: 'ALUMINIUM NICKEL' },
        title: { el: 'Οδηγοί Μεταλλικοί Νικέλ Αλουμινίου', en: 'Sliders Metal Aluminium Nickel' },
    },
    {
        id: 'sliders-metal-aluminium-nickel-no5',
        parent: 'sliders-metal-aluminium-nickel',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Οδηγοί Μεταλλικοί Νικέλ Αλουμινίου No5', en: 'Sliders Metal Aluminium Nickel No5' },
    },
    {
        id: 'sliders-metal-gold',
        parent: 'sliders',
        menu: { el: 'ΧΡΥΣΟΙ', en: 'GOLD' },
        title: { el: 'Οδηγοί Μεταλλικοί Χρυσοί', en: 'Sliders Metal Gold' },
    },
    {
        id: 'sliders-metal-gold-no5',
        parent: 'sliders-metal-gold',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Οδηγοί Μεταλλικοί Χρυσοί No5', en: 'Sliders Metal Gold No5' },
    },
    {
        id: 'sliders-metal-bronze',
        parent: 'sliders',
        menu: { el: 'ΜΠΡΟΝΖΕ', en: 'BRONZE' },
        title: { el: 'Οδηγοί Μεταλλικοί Μπρονζέ', en: 'Sliders Metal Bronze' },
    },
    {
        id: 'sliders-metal-bronze-no5',
        parent: 'sliders-metal-bronze',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Οδηγοί Μεταλλικοί Μπρονζέ No5', en: 'Sliders Metal Bronze No5' },
    },
    {
        id: 'sliders-metal-black-nickel',
        parent: 'sliders',
        menu: { el: 'ΜΑΥΡΟ ΝΙΚΕΛ', en: 'BLACK NICKEL' },
        title: { el: 'Οδηγοί Μεταλλικοί Μαύρου Νικέλ', en: 'Sliders Metal Black Nickel' },
    },
    {
        id: 'sliders-metal-black-nickel-no5',
        parent: 'sliders-metal-black-nickel',
        menu: { el: 'No5', en: 'No5' },
        title: { el: 'Οδηγοί Μεταλλικοί Μαύρου Νικέλ No5', en: 'Sliders Metal Black Nickel No5' },
    },
    {
        id: 'sliders-special-brand',
        parent: 'sliders',
        menu: { el: 'ΕΙΔΙΚΟΙ', en: 'SPECIAL' },
        title: { el: 'Οδηγοί Μεταλλικοί Special', en: 'Sliders Special' },
    },
];

for (const { id, parent } of categories) {
    if (parent && !categories.some((category) => category.id === parent)) {
        throw new Error(`Category "${id}" has an unknown parent "${parent}"`);
    }
}

/* The category and all categories above it, from the top. */
export const pathOf = (id?: string): Category[] => {
    const category = categories.find((item) => item.id === id);

    return category ? [...pathOf(category.parent), category] : [];
};

/*
 * The menu items below a category, or the top items if there is no category.
 * If a category is not in the menu, its children take its place.
 */
export const menuBelow = (parent?: string): (Category & { menu: Translated })[] =>
    categories
        .filter((category) => category.parent === parent)
        .flatMap(({ menu, ...category }) => (menu ? [{ ...category, menu }] : menuBelow(category.id)));
