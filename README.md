# Electrónica Don Bosco

Landing del servicio técnico (notebooks, PCs, consolas, joysticks y televisores).

## Requisitos
Node.js 22.23.4 o superior.

## Comandos
| Comando           | Qué hace                                  |
|-------------------|-------------------------------------------|
| `npm install`     | Instala dependencias                      |
| `npm run dev`     | Servidor local en http://localhost:4321   |
| `npm run build`   | Genera el sitio final en `dist/`          |
| `npm run preview` | Muestra el build final localmente         |

## Dónde se cambia cada cosa
- **Datos del negocio** (teléfono, WhatsApp, dirección, horario, garantía, servicios, preguntas): `src/data/negocio.ts`
- **Colores y estilos base**: `src/styles/global.css`
- **SEO** (título, descripción, datos para Google): `src/layouts/Base.astro`
- **Secciones**: `src/components/` (una por archivo)
- **Animación 3D**: `src/components/ChipScene.astro`
