import { defineConfig } from 'astro/config';

// Site estático para Cloudflare Pages (preset Astro, build: npm run build, output: dist/)
export default defineConfig({
  site: 'https://firmianos-ai.pages.dev',
  trailingSlash: 'always',
});
