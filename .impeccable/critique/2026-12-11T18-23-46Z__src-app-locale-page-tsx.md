---
target: homepage del directorio
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 3
timestamp: 2026-12-11T18-23-46Z
slug: src-app-locale-page-tsx
---
Method: dual-agent (A: ses_d99d1db0bffeQkL3ulitRgmKFi · B: ses_d99d1db0affeqATWreY2RVR26p) + verificación empírica en el parent (dev server, curl, 24/24 fichas)

#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Recuento `"{shown} de {total}"` con `aria-live` y conteos en chips ✓; pero el header no marca la sección activa y "Solicitar Afiliación" no confirma nada |
| 2 | Match System / Real World | 2 | "Colaboración" del nav apunta a `/#directory`, que es la banda de aliados; `listingStatusOf()` mete `Inactivo` y `Subclúster en Agro` bajo el chip "Constituido" |
| 3 | User Control and Freedom | 2 | Escape y "Limpiar filtros" ✓; pero el `<button>` del CTA no tiene salida y el menú móvil no cierra con Escape |
| 4 | Consistency and Standards | 2 | Grises Tailwind fuera de tokens de `globals.css`; `Link` de next-intl en Header/Footer vs `next/link` en ClusterCard/OrbitingClusters; aria-labels en es mezclados con en |
| 5 | Error Prevention | 2 | Estado vacío prevenido ✓; pero nada evita el CTA inerte ni el404 genérico (sin `not-found.tsx` propio). *Ajustado de 1: la premisa "las tarjetas caen a 404 por locale" quedó desmentida empíricamente* |
| 6 | Recognition Rather Than Recall | 3 | Chips con `aria-pressed`, conteos y "Limpiar filtros" visibles ✓; la nav no dice dónde estás y los enlaces del footer exigen recordar qué prometían |
| 7 | Flexibility and Efficiency | n/a | Landing Persuade de una visita; no hay tarea recurrente que acelerar |
| 8 | Aesthetic and Minimalist Design | 3 | Paleta oro/verde institucional coherente; pero los blobs `blur-3xl`, la órbita infinita y la banda de aliados entre hero y producto compiten sin función informativa |
| 9 | Error Recovery | 2 | El vacío ofrece "Limpiar filtros" ✓; el 404 es la página default de Next y 4 direcciones vacías se muestran como "Puebla" (dato inventado) |
| 10 | Help and Documentation | n/a | Persuade: el copy de ayuda vive inline (`statusHint`), no hace falta centro de ayuda |
| **Total** | | **18/32** | **Acceptable (56%)** |

#### Design Specificity Verdict

**LLM assessment**: La identidad **sí** está anclada a Puebla: el wordmark "CLÚSTERES / DE PUEBLA", la silueta del estado con los 24 logos en órbita, la banda "CON EL APOYO DE" (Gobierno del Estado / SEDETRA / Cinco de Mayo) y el oro `#C89030` sobre verde `#011F21` no son intercambiables. Pero el **esqueleto** es de directorio genérico (hero de dos columnas con blobs → franja de logos → chips → grid → banda CTA oscura → footer de 4 columnas) y la plantilla de origen está **literalmente en el código**: los fallbacks `"Classified Ads category"` (Hero.tsx:29), `"Login"` (Footer) y `"¿Listo para potenciar tu negocio?"` / `"Comenzar ahora"` (CTA.tsx:14,20) delatan un clon de clasificados. Veredicto: **alta especificidad visual, parcial en estructura y copy** — el tercio superior es Puebla, el resto es plantilla con logos institucionales encima.

**Deterministic scan**: El CLI (`detect.mjs --json`) salió **limpio (exit 0, `[]`)** en `page.tsx`, `src/components` y `src/` — pero la Assessment B lo verificó con dos controles positivos (exit 2 con hallazgos reales) y diagnosticó el motivo: **es una brecha de cobertura del detector, no limpieza del proyecto**. Los `.tsx` solo pasan por el motor regex (`cli/main.mjs:397-405`); las reglas DOM (`tiny-text`, `low-contrast`, `skipped-heading`, `line-length`, `nested-cards`) y los analizadores de página (`single-font`, `flat-type-hierarchy`) solo corren en `.html`/URL con browser, y el registro no cubre `href="#"`, foco, aria, targets ni `prefers-reduced-motion`. Por eso la Assessment B hizo una revisión manual determinística: **41 hallazgos confirmados con archivo:línea**, entre ellos contraste exacto (`Hero.tsx:41` = 2.62:1, `Footer.tsx:71,74` = 2.54:1, `text-brand-primary` sobre blanco = 2.80:1 en 6 ubicaciones), targets de 40/40/32 px, anillo de foco a 1.20:1, skip-link ausente y salto h2→h4 en el footer.

**Falsos positivos descartados**: `line-length` del copyright (una sola línea ajustada dentro de `max-w-7xl`), `nested-cards` (es una `<section>` con borde, no una card dentro de card) y `bounce-easing` sobre `cubic-bezier(0.32,0.72,0,1)` (sin overshoot). Además, dos afirmaciones de la Assessment A quedaron **desmentidas empíricamente en el parent**: (1) "todas las tarjetas caen a 404" — `src/proxy.ts` (Next 16 renombró middleware → proxy) ejecuta `createMiddleware(routing)` y las 24 fichas responden **200 en `/es` y `/en`**, con `/cluster/slug` haciendo 307 → locale correcto; (2) "la raíz no existe" — `/` responde 307 → `/es` (200).

**Visual overlays**: **No hay overlays disponibles** — esta sesión no expone herramientas de browser automation, así que no se intentó inyección de `detect.js` ni servidor en vivo. La evidencia es 100% CLI + revisión de código.

#### Overall Impression

La órbita con la silueta de Puebla es el único momento que no podría pertenecer a otro directorio, y el sistema de filtros está resuelto con un cuidado que el resto de la página no tiene. El problema central: la página pide dos cosas —elegir un clúster y afiliarse— y ninguna de las dos está terminada. El buscador con placeholder, botón y badges existe en los messages y nunca se renderiza; el botón de afiliación existe en el DOM y no hace nada. La mayor oportunidad es conectar el hero al producto que ya está construido abajo.

#### What's Working

- **El sistema de filtros es genuinamente bueno**: chips con `aria-pressed`, conteos vivos por opción que preservan los otros filtros, `aria-live="polite"` en el recuento, Escape para limpiar, chips en cero al 50% y estado vacío con "Limpiar filtros" (`ClustersGrid.tsx:53-65`).
- **La órbita usa logos reales alrededor de la silueta del estado** con variantes separadas para móvil y desktop y contrarrotación de logos para mantenerlos legibles — una metáfora propia del producto, no de plantilla.
- **La franja "CON EL APOYO DE"** da confianza institucional de un vistazo sin competir con el titular, y el morphing del header al scroll usa un easing consistente (`cubic-bezier(0.32,0.72,0,1)`).

#### Priority Issues

- **[P0] "Solicitar Afiliación" es un botón muerto.** `CTA.tsx:19` renderiza `<button>` sin `onClick`, sin `href` y sin formulario detrás. Confirmado leyendo el archivo: no hay `mailto:` ni destino en toda la home (el único `mailto:` del proyecto está en la ficha de detalle).
  - **Why it matters**: Es el único CTA de conversión de la página y el momento de máxima intención. Un botón que no responde se percibe como sitio caído; es una de las dos metas de la landing, imposible de cumplir.
  - **Fix**: Convertirlo en `Link`/`<a>` a un destino real (formulario de afiliación, `mailto:` de SEDETRA con asunto, o página de contacto) y escribir el destino en el copy del botón. Si el destino no existe aún, no pintar el botón.
  - **Suggested command**: /impeccable harden

- **[P1] Nav y footer prometen un sitio que no está.** Los enlaces de texto y las 3 redes del footer son `href="#"` (`Footer.tsx:41,52,62-64`); "Colaboración" del nav apunta a `/#directory` que es la banda de logos de aliados; "Contacto" apunta al footer mismo. De las 5 secciones ancla, solo `#clusters` tiene `scroll-mt-28` — `#home`, `#directory`, `#contact` y `#resources` quedan debajo del header sticky de 80px.
  - **Why it matters**: Cada clic vacío enseña que el directorio oficial no cumple lo que anuncia, y erosiona el sello "Gobierno del Estado y SEDETRA" que aparece en el footer.
  - **Fix**: Eliminar las columnas sin destino real (o las reducen a lo que sí existe), renombrar "Colaboración" a "Aliados" o mover el `id` al directorio real, y añadir `scroll-mt-28` a las cuatro secciones que faltan.
  - **Suggested command**: /impeccable distill

- **[P1] El hero no pide ninguna acción, aunque el copy ya está escrito.** `Hero.tsx` solo tiene `h1`, `p` y la órbita — sin botón, sin buscador. Pero `es.json:14-18` ya tiene `Hero.searchPlaceholder` ("Busca por industria, sector o región..."), `Hero.searchButton` y `badge1-3` que nadie renderiza.
  - **Why it matters**: La primera pantalla no ofrece el siguiente paso; el visitante no sabe que el producto es un directorio hasta el tercer bloque, tras la banda de aliados. Es un caso de *visual hierarchy* y *single focus* fallados en el checklist de carga cognitiva (5 de 8 ítems fallan).
  - **Fix**: Subir el buscador al hero (los messages ya existen) o añadir un botón "Ver los 24 clústeres" anclado a `#clusters`. Sacar el disclaimer de 11px del flujo principal.
  - **Suggested command**: /impeccable layout

- **[P1] La verdad del contenido contradice a los datos.** Tres frentes: (a) `src/app/layout.tsx:28,47,61` dice "22 clústeres" mientras `es.json:143` y los datos tienen **24**; (b) los 4 clústeres sin `address` muestran "Puebla" como dirección fabricada (`ClusterCard.tsx:78`); (c) los fallbacks de plantilla ("Classified Ads category", "Login", "¿Listo para potenciar tu negocio?") se renderizan si falta un message.
  - **Why it matters**: En un directorio oficial, un número equivocado en metadata afecta SEO y confianza, y una dirección inventada es dato fabricado.
  - **Fix**: Derivar el conteo de `clustersData.length` en vez de escribirlo a mano, mostrar "No registrado" en lugar de inventar dirección, y borrar los fallbacks de plantilla (dejar que falte ruidosamente).
  - **Suggested command**: /impeccable clarify

- **[P2] Deuda WCAG acumulada en la home.** (a) contraste: disclaimer `text-[11px] text-brand-text/60` = **2.62:1**, copyright `text-gray-400` = **2.54:1**, `text-brand-primary` sobre blanco = **2.80:1** en Header/Footer/Filters; (b) `focus:outline-none` sin reemplazo en el hamburguesa (`Header.tsx:108`) y anillo de LanguageSwitcher a 1.20:1; (c) cero `prefers-reduced-motion` en `src/` pese a la órbita de 40s/60s; (d) el `<select>` de idioma sin nombre accesible (la key `Common.selectLanguage` existe y no se usa); (e) targets de 40/40/32 px por debajo de 44; (f) sin skip-link.
  - **Why it matters**: Sam no puede operar la nav con teclado, y el disclaimer legal es el texto con peor contraste de la página.
  - **Fix**: `@media (prefers-reduced-motion: reduce)` que detenga la órbita, subir disclaimer y copyright a `text-xs` con opacidad completa, `focus-visible:ring` con contraste ≥3:1, `aria-label` en el select, targets a 44px y un skip-link antes del `<main>`.
  - **Suggested command**: /impeccable audit

#### Persona Red Flags

**Jordan (primera vez)**
- `Hero.tsx:28-33` — lee el titular y no hay **ningún** botón ni buscador: no descubre que esto es un directorio hasta llegar a `ClustersGrid`, el tercer bloque.
- `Header.tsx:11` — pulsa "Colaboración" y aterriza en tres logos de gobierno (`Collaborators.tsx:30`); la etiqueta promete una sección que no existe.
- `CTA.tsx:19` — decide afiliarse, pulsa "Solicitar Afiliación" y no pasa nada. Confirmado: el botón no tiene handler.
- `Footer.tsx:41` — pulsa "Política de Privacidad" y la página salta al inicio sin cambiar nada.

**Sam (accesibilidad)**
- `LanguageSwitcher.tsx:25` — el `<select>` no tiene `<label>` ni `aria-label`: el screen reader anuncia "combo box" sin propósito; contrasta con `ClusterFilters.tsx:76` que sí lo tiene.
- `Header.tsx:108` — `focus:outline-none` en el hamburguesa sin `focus-visible:ring`: al navegar con teclado el foco desaparece justo antes de abrir el menú; además el menú móvil no cierra con Escape.
- `Hero.tsx:41` — el disclaimer legal a 11px con contraste 2.62:1 es ilegible, y `globals.css` no tiene ningún guard de `prefers-reduced-motion` para la órbita infinita.
- `Footer.tsx:71,74` — copyright a 2.54:1 en light (en dark da 6.30: falla solo en el tema claro, que es el default).

**Casey (móvil)**
- `OrbitingClusters.tsx:155-164` — el anilo exterior necesita ~322px (radio 185 + 56/2) y en un viewport de 320px el contenedor tiene 288px (`px-4`): los logos recortan por los costados dentro del `overflow-hidden` del hero.
- `ClustersGrid.tsx:67` — `grid-cols-1` en móvil = 24 tarjetas en scroll continuo sin `loadMore` (la key `Clusters.loadMore` existe sin usar) bajo un header sticky de 72-80px.
- `ClusterCard.tsx:68` — `line-clamp-1` corta "Clúster de Tecnologías y Servicios Empresariales" (48 caracteres) sin `title` ni tooltip: en 360px el nombre clave queda truncado donde no se puede comparar entre tarjetas.

#### Minor Observations

- `page.tsx:7` llama `getTranslations({ namespace: "HomePage" })` y nunca usa `t`; el namespace `HomePage` no existe en los messages.
- Residuo de plantilla en fallbacks: `"Classified Ads category"`, `"Login"`, `"Comenzar ahora"` se renderizan si falta el message.
- Copy huérfano en los messages: `Hero.searchPlaceholder/searchButton/badge1-3`, `Navigation.directory/resources/registerCompany`, `Clusters.loadMore`, `Collaborators.title/learnMore` — casi la mitad del copy paginado no lo consume la home.
- Flash de tema: `ThemeProvider.tsx:23-29` lee `localStorage` en `useEffect` y `<html className="light">` está hardcodeado → tema oscuro destella claro en cada carga.
- "Gobierno del Estado" y "Cinco de Mayo" abren la misma URL (`Collaborators.tsx:9,21`).
- Tokens ignorados: `bg-white` en pozos de logo y grises Tailwind (`gray-100/200/400/800`) conviven con el sistema `--brand-color-*`.
- Filtros no compartibles: el estado vive en `useState` (`ClustersGrid.tsx:21`), sin URL filtrada ni back del navegador que restaure un filtro.
- `type="button"` ausente en 4 de 8 botones; `aria-controls` ausente en el hamburguesa; el panel móvil no es `<nav>` mientras el desktop sí.
- Alt no vacío en imagen decorativa (`OrbitingClusters.tsx:112-119`).
- El root layout devuelve `<>{children}</>` sin `<html>/<body>` — funciona (un solo html vive en el layout de locale) pero viola la convención de Next y duplica la carga de Geist.

#### Questions to Consider

- Si la silueta de Puebla en órbita es lo único que demuestra que esto es Puebla y no un directorio de plantilla, ¿qué pasaría si el hero tuviera el buscador y la órbita desapareciera — el producto se vuelve más o menos específico?
- ¿Qué está midiendo el CTA "Solicitar Afiliación": la intención de afiliación del usuario o la comodidad de tener un botón en la página?
- Cuando un ciudadano toca "Política de Privacidad" y la página salta al inicio, ¿cuánto le queda de credibilidad al sello "Gobierno del Estado de Puebla y SEDETRA"?
