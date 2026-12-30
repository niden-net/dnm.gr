// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://dnm.gr',
    integrations: [
        sitemap({
            /* The integration removes the last `/`, but only the product pages have a URL without it. */
            serialize: (item) => ({
                ...item,
                url: /\/(sliders|zippers)\//.test(item.url) ? item.url : `${item.url}/`,
            }),
        }),
    ],
    /* Keep the spaces between elements, as HTML does. The default removes them, as JSX does. */
    compressHTML: true,
    /* `[product].astro` makes `hook.html`, and `index.astro` makes `sliders/index.html`, as on the old site. */
    build: {
        format: 'preserve',
    },
    redirects: {
        '/': '/el/',
    },
    server: {
        host: true,
        port: 4331,
    },
});
