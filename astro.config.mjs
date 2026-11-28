// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri'
import { satteriKatex } from 'satteri-katex'
import { mdastReadingTimePlugin } from "./src/assets/scripts/mdast-reading-time.mjs";
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
    site: 'https://viktorfejes.com',
    markdown: {
        shikiConfig: {
            themes: {
                light: "catppuccin-latte",
                dark: "material-theme-darker",
            },
        },
        processor: satteri({
            features: { math: true, rawHtml: true },
            mdastPlugins: [mdastReadingTimePlugin, satteriKatex()],
        }),
    },
    integrations: [mdx(), sitemap(), icon()],
    vite: {
        plugins: [tailwindcss()],
    },
    prefetch: {
        prefetchAll: true
    }
});
