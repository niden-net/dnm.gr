/*
 * Converts the Jekyll products to one file for each product.
 *
 * Input:  _posts/el and _posts/en, two files for each product.
 * Output: src/content/products/<id>.yml, src/assets/products/<image> and public/_redirects.
 *
 * Remove this script together with the Jekyll files.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { parse, stringify } from 'yaml';

const LANGUAGES = ['el', 'en'];
const PRODUCTS = 'src/content/products';
const IMAGES = 'src/assets/products';

/* This tag has no page. The tag before it is the real category. */
const TAG_WITHOUT_PAGE = 'zippers-metal-no5';

const read = (language, file) =>
    parse(readFileSync(`_posts/${language}/${file}`, 'utf8').split(/^---\s*$/m)[1]);

const files = readdirSync('_posts/en').sort();

if (files.join() !== readdirSync('_posts/el').sort().join()) {
    throw new Error('The two languages do not have the same files');
}

const products = files.map((file, index) => {
    const [el, en] = LANGUAGES.map((language) => read(language, file));

    for (const field of ['category', 'image_main', 'tags']) {
        if (JSON.stringify(el[field]) !== JSON.stringify(en[field])) {
            throw new Error(`${file}: "${field}" is not the same in the two languages`);
        }
    }

    return {
        /* The live URL: the section, and the file name without its date. */
        url: `${en.category}/${file.slice(11, -3)}`,
        /* The live site has a second copy of each product at this URL. */
        copy: file.slice(0, -3),
        section: en.category,
        slug: file.slice(11, -3),
        image: basename(en.image_main),
        category: en.tags.filter((tag) => tag !== TAG_WITHOUT_PAGE).at(-1),
        name: { el: el.name, en: en.name },
        /* The live site sorts by the file name. The steps of 10 leave space for new products. */
        order: (index + 1) * 10,
    };
});

rmSync(PRODUCTS, { recursive: true, force: true });
rmSync(IMAGES, { recursive: true, force: true });
mkdirSync(PRODUCTS, { recursive: true });
mkdirSync(IMAGES, { recursive: true });

const redirects = ['/ /el/ 301'];

for (const { url, copy, section, slug, image, category, name, order } of products) {
    /* Products that share a URL get the name of their image. */
    const shared = products.filter((product) => product.url === url).length > 1;
    const id = shared ? basename(image, '.webp') : slug;
    const entry = { category, order, image: `../../assets/products/${image}`, name };

    copyFileSync(`assets/img/${image}`, `${IMAGES}/${image}`);
    /* `wx` stops the script if two products have the same ID. */
    writeFileSync(`${PRODUCTS}/${id}.yml`, stringify(entry, { lineWidth: 0 }), { flag: 'wx' });

    for (const language of LANGUAGES) {
        redirects.push(`/_posts/${language}/${copy}/ /${language}/${section}/${id} 301`);
    }
}

/* These shared URLs showed the last of their products. No product has the name now. */
for (const url of new Set(products.map((product) => product.url))) {
    const { slug, image } = products.findLast((product) => product.url === url);

    if (!existsSync(`${PRODUCTS}/${slug}.yml`)) {
        for (const language of LANGUAGES) {
            redirects.push(`/${language}/${url} /${language}/${dirname(url)}/${basename(image, '.webp')} 301`);
        }
    }
}

writeFileSync('public/_redirects', `${redirects.join('\n')}\n`);

console.log(`${products.length} products`);
