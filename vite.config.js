import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Relative base and a single script, so the build runs from any folder, including a StaticDelivr subpath.
export default defineConfig({
  base: './',
  plugins: [svelte()],
  build: { minify: process.env.NOMIN ? false : undefined, sourcemap: !!process.env.NOMIN,
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
