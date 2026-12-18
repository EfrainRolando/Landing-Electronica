# Electrónica Don Bosco — contexto del proyecto

Landing del negocio propio del dueño del repo: servicio técnico de **notebooks, PCs, consolas (PS4/PS5), joysticks y televisores** en Barrio Don Bosco, Córdoba.
Este archivo resume las decisiones tomadas para retomar el trabajo en una sesión nueva sin perder contexto.

## Reglas de trabajo

- **Idioma:** español rioplatense (voseo), explicaciones simples; el dueño está aprendiendo.
- **Commits y PRs sin atribución a Claude:** nada de `Co-Authored-By: Claude` ni "Generated with Claude Code".
- **No inventar reseñas, testimonios ni datos del negocio.** Si falta un dato, preguntar.
- Antes de hacer `git push`, revisar que no se publique información personal que el dueño no aprobó (ver "Pendientes").
- Verificar con `npm run build` antes de commitear.

## Stack y arquitectura

- **Astro 7** (sitio estático, sin React) + **three.js** para la animación 3D del hero. TypeScript.
- Se descartó React Native: es una web responsive, no una app.
- **Node ≥ 22.23.4** (lo exige Astro). `.node-version` fija 22.23.5 para el build en Cloudflare.
- **Hosting: Cloudflare Workers** (assets estáticos), conectado a GitHub. Cada `git push` a `main` publica solo.
  - Config en `wrangler.jsonc` (sirve `./dist`). El `name` debe coincidir con el proyecto en Cloudflare (`landing-electronica`).
  - URL actual: `https://landing-electronica.electronicadonbosco.workers.dev` (se cambió el subdominio de la cuenta para que no aparezca el nombre personal).
  - Se descartó Vercel porque el plan gratis no permite uso comercial.
- **Repo:** `git@github.com:EfrainRolando/Landing-Electronica.git` (público, sirve también como portfolio).
- `negocio.url` y `site` en `astro.config.mjs` apuntan a la URL de workers.dev (se usan para canonical/SEO); cambiarlos al comprar dominio.
- Dominio propio (`.com.ar` en NIC Argentina): **todavía no**, se compra más adelante (cuando haya cartelería/tarjetas). Se conecta con "Add Custom Domain" en Cloudflare.

## Estructura

```
src/
├── data/negocio.ts      ← TODOS los datos del negocio: WhatsApp, teléfono, dirección, horarios,
│                          garantía, medios de pago, reparaciones, service, pasos, ventajas, preguntas
├── data/paginas.ts      ← secciones del menú y de los atajos de la portada (links /#seccion)
├── styles/global.css    ← paleta (variables CSS) y estilos base (.btn, .band, .wrap)
├── layouts/Base.astro   ← <head>, SEO, schema LocalBusiness, Header + Footer, script que hace
│                          que los links a WhatsApp abran aparte y la landing vuelva al inicio
├── scripts/whatsapp.ts  ← volverAlInicio() y abrirWhatsApp()
├── components/          ← Header (menú + hamburguesa en celu), Hero, ChipScene (3D), Servicios,
│                          ComoTrabajamos, PorQue, Preguntas, DondeEstamos (mapa), Contacto, Footer
└── pages/               ← solo index: es una página única con scroll
```

## Página única (scroll)

Todo está en `/`, una sección debajo de otra. El menú y los atajos bajan a cada sección con scroll suave. Las rutas viejas (`/servicios`, etc.) redirigen a su sección (`redirects` en `astro.config.mjs`).

| Sección (id) | Contenido |
|---|---|
| Portada | Pantalla completa: título "Reparamos tu notebook, PC, consola o tele", chip 3D, botón WhatsApp y atajos a cada sección |
| `#servicios` | Equipos que reparamos (solo nombre + ícono, sin fallas) + "Service y mantenimiento" |
| `#como` | 3 pasos + orden de reparación de ejemplo, seguido de "Por qué traerlo acá" |
| `#nosotros` | Quiénes somos: Javier y Efrain Rolando, con foto y descripción (datos en `equipo` de `negocio.ts`, fotos en `public/equipo/`) |
| `#faq` | Preguntas frecuentes |
| `#ubicacion` | Dirección, horarios y mapa de Google embebido; todo el cuadro abre Google Maps |
| `#contacto` | Formulario que arma el mensaje y abre WhatsApp (no hay backend) |

## Diseño

- **Paleta "Petróleo y naranja"** (elegida tras comparar varias; antes hubo verde PCB y azul/celeste, descartados por genéricos):
  - Fondo petróleo `#0c3036`, bandas `#082428`, tarjetas `#103a40`, bordes `#1a4a50`
  - Naranja `#ff7a1a` para botones, íconos y datos clave (texto encima `#1a0b00`)
  - Verde agua `#3fb8a8` para detalles chicos (puntitos de listas, barra de progreso)
  - Texto `#eef6f5`, secundario `#9dbdbb`
- Tipografía: **Space Grotesk** (títulos) + **Inter** (texto).
- **Animación 3D** (`ChipScene.astro`): chip "DB / DON BOSCO" flotando sobre una placa con pistas verde agua y pulsos naranjas; se mueve sola (no reacciona al mouse ni al dedo). three.js se carga recién cuando la escena aparece en pantalla y se pausa fuera de vista; respeta `prefers-reduced-motion`. Sus colores están en hexadecimal dentro del componente, no en `global.css`.
- Se sacó "← Volver al menú" al pasar a página única. En el celu, el menú hamburguesa se cierra al tocar una sección.
- El footer queda siempre abajo. Footer a 18 px en desktop.
- Botón flotante de WhatsApp verde (color oficial, a propósito).
- El menú pasa a hamburguesa en pantallas de hasta 1180 px (con 7 links no entra en notebooks chicas).
- **Pantallas grandes:** a partir de 1600 px de ancho toda la página se agranda con `zoom` (variable `--zoom` en `global.css`). Si se usa `vh`/`svh` para alturas, dividir por `var(--zoom, 1)` (ver `.hero`).

## Reglas de negocio (ya reflejadas en los textos)

- **Presupuesto:** en la mayoría de los casos se da por WhatsApp, sin traer el equipo. Solo si la falla es compleja hay que traerlo para revisarlo.
- **Revisión sin cargo si el cliente acepta la reparación**; si no la acepta, se cobra un costo de revisión (no se publica el monto).
- **Garantía: 60 días.**
- **Horario de atención de consultas:** lunes a viernes 9 a 18 h, sábados 9 a 13 h.
- **Dirección:** José María Terrero 168, Barrio Don Bosco, Córdoba.
- **WhatsApp del negocio:** 351 681-1616 (`5493516811616` en los links).
- Medios de pago: efectivo, transferencia o Mercado Pago (confirmar con el dueño).
- Contacto **solo por WhatsApp** (se sacó el botón "Dejar mis datos"). El mensaje del formulario llega así:
  ```
  ¡Hola! Quiero hacer una consulta por una reparación.

  *Nombre:* …
  *Equipo:* …
  *Marca y modelo:* …   (se omite si está vacío)
  *Qué le pasa:* …
  ```
- Al tocar cualquier botón de WhatsApp, se abre en pestaña/app aparte y la landing vuelve a la portada (el formulario se vacía).

- **Nombres y fotos de Javier y Efrain:** publicados con aprobación del dueño (2026-12-18). Las fotos se recortan y se les borran los metadatos (ubicación) antes de subirlas.

## Pendientes

1. **Google Business Profile:** lo crea el dueño desde su cuenta (nunca pedirle credenciales). Cuando esté:
   - cambiar `mapsLink` y el mapa embebido por el link de la ficha;
   - hacer la página **/resenas** con reseñas reales copiadas de Google, agrupadas por equipo;
   - en la sección `#servicios`, al pasar el mouse por cada equipo mostrar "Ver reseñas →" que lleve a `/resenas#<equipo>` (en celu, visible siempre);
   - sección corta al final con promedio de estrellas + "Ver todas las reseñas".
2. Confirmar medios de pago y si hay retiro a domicilio.
3. Logo real (hoy es un "DB" provisorio) y fotos reales del local/trabajos.
4. Más adelante: dominio `.com.ar`, y quizás una tienda de accesorios gamer (joysticks, etc.).

## Comandos

```bash
npm run dev        # servidor local en http://localhost:4321 (o: npx astro dev --background)
npx astro dev stop # frenar el servidor en background
npm run build      # build a dist/ (verificar antes de commitear)
git push           # publica en Cloudflare en 1-2 minutos
```
