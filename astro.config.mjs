import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://mgaitan.github.io',
  base: '/poder-inmobiliario',
  integrations: [react()],
  vite: {
    build: {
      chunkSizeWarningLimit: 1400,
      rollupOptions: {
        output: {
          manualChunks: {
            map: ['maplibre-gl'],
            plot: ['@observablehq/plot', 'd3'],
          },
        },
      },
    },
  },
});
