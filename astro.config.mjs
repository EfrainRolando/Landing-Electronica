// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://electronicadonbosco.com.ar', // TODO: dominio real
  vite: {
    // three.js se carga aparte y bajo demanda (ver ChipScene.astro), por eso su tamaño no preocupa
    build: { chunkSizeWarningLimit: 800 },
  },
});
