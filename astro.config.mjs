import { defineConfig } from 'astro/config';

// GitHub Pages: https://<kullanici>.github.io/helvaci-ali-pursaklar/
// Kendi alan adına geçince SITE ve BASE değerlerini değiştir (BASE '/').
export default defineConfig({
  site: process.env.SITE ?? 'https://emrek0ca.github.io',
  base: process.env.BASE ?? '/helvaci-ali-pursaklar-',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
