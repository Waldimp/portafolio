# Walter Mejía — portafolio

**→ [walter-mejia.pages.dev](https://walter-mejia.pages.dev)** · [English](https://walter-mejia.pages.dev/en/)

Mi portafolio personal. Es un sitio estático, oscuro y bilingüe (ES/EN), construido alrededor de una sola idea: el retrato está hecho de puntos. Al bajar, esos mismos puntos se reorganizan en el diagrama del orquestador de agentes que construí, y el resto del sitio usa ese mismo lenguaje: figuras por proyecto, cifras en una matriz de 5×7 y titulares que pasan de puntos a letra.

## Stack

- **Astro 5:** salida estática, sin framework de UI.
- **GSAP:** ScrollTrigger y SplitText para los revelados; **Lenis** para el scroll suave.
- **Canvas 2D:** el retrato, la transformación y las figuras se dibujan a mano, sin librerías de gráficos.
- **Playwright:** pruebas en escritorio y móvil, incluidos accesibilidad, movimiento reducido y SEO.
- **Cloudflare Pages:** hosting.

Lighthouse da 100 en Accesibilidad, Buenas prácticas y SEO. Con `prefers-reduced-motion`, todo queda estático y el diagrama se muestra ya resuelto.

## Correrlo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm test           # pruebas Playwright (usa Chrome instalado)
```

## Dónde está cada cosa

| Pieza | Archivo |
|---|---|
| Contenido ES/EN (única fuente de datos) | `src/data/contenido.ts` |
| Estructura y secciones | `src/components/Portafolio.astro` |
| Tokens, grilla y tipografía | `src/styles/global.css` |
| SEO: canonical, hreflang, Open Graph, JSON-LD | `src/layouts/Base.astro` |
| Escena del inicio (retrato → sistema) | `src/scripts/morph.ts` |
| Orquestación del scroll y revelados | `src/scripts/main.ts` |
| Figuras de cada proyecto | `src/scripts/glifos.ts` |
| Cifras en puntos, firma y 404 | `src/scripts/cifras.ts`, `firma.ts`, `nf.ts` |
| Retrato, favicon, OG y robots | `scripts/retrato.mjs`, `scripts/assets.mjs`, `scripts/og.html` |

La foto original no está en el repo: `scripts/retrato.mjs` la convierte en una matriz de intensidades (`src/data/retrato.json`), y eso es lo único que se publica.

## Licencia

El código es libre de consultar y reutilizar como referencia. El contenido (textos, retrato y CV) es personal: por favor no lo copies.
