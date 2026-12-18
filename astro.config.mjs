import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://gfabbretti8.github.io', integrations: [sitemap()] });
