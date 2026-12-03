import { defineConfig } from 'astro/config';

// Deployed to https://marialancy.github.io/maria-devadoss/
export default defineConfig({
  site: 'https://marialancy.github.io',
  base: '/maria-devadoss',
  trailingSlash: 'ignore',
});
