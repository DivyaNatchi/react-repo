import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "/src/sass/tokens" as *;
          @use "/src/sass/utilities/mixins" as *;
        `,
        quietDeps: true,
        silenceDeprecations: [
          'legacy-js-api',
          'import',
          'global-builtin',
          'color-functions',
          'if-function'
        ]
      }
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
