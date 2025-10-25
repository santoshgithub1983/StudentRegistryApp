import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'server', // Enable SSR
  vite: {
    ssr: {
      noExternal: ['src/mocks/**'] // Ensure mocks work in SSR
    }
  }
});
