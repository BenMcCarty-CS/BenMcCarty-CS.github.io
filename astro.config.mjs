// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
    site: 'https://benmccarty.tech',
    integrations: [sitemap()],
    markdown: {
        shikiConfig: {
            // Dual themes; the active one is chosen in global.css from [data-theme].
            themes: { light: 'github-light', dark: 'github-dark' },
            defaultColor: false,
        },
    },
});
