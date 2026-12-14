import { defineConfig } from 'astro/config';

export default defineConfig({
  build: { inlineStylesheets: 'always' },
  // lightningcss folds animation-timeline into the `animation` shorthand, which Chromium rejects
  vite: { build: { cssMinify: false } },
});
