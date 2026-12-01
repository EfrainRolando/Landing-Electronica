// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://landing-electronica.electronicadonbosco.workers.dev', // cambiar al comprar el dominio .com.ar
  vite: {
    // three.js se carga aparte y bajo demanda (ver ChipScene.astro), por eso su tamaño no preocupa
    build: { chunkSizeWarningLimit: 800 },
  },
});
