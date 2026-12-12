---
target: homepage del directorio
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 3
timestamp: 2026-12-11T00-41-24Z
slug: src-app-locale-page-tsx
---
Method: dual-agent (A: 6e165f8b-4280-422f-9849-b9efed7e88e4 · B: ab78f93a-d617-4492-a45a-283f6b4a2c97)

#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | El conteo de filtros sí responde; Solicitar Afiliación no confirma nada y el nav no marca la sección |
| 2 | Match System / Real World | 2 | «Cluster», «clústeres» y «clusters» conviven; el filtro Estado no coincide con el badge de la tarjeta |
| 3 | User Control and Freedom | 3 | Escape, Limpiar filtros y el wordmark sí sacan al visitante |
| 4 | Consistency and Standards | 2 | Contacto del nav baja al footer; Contacto del footer es un ancla vacía |
| 5 | Error Prevention | 2 | El buscador atenúa chips en cero; la página igual invita a clics que no pueden cumplirse |
| 6 | Recognition Rather Than Recall | 2 | Los nombres de turismo se cortan en la palabra que los distingue; la órbita no muestra el nombre |
| 7 | Flexibility and Efficiency | n/a | Landing de una visita; no hay un usuario recurrente al que acelerar |
| 8 | Aesthetic and Minimalist Design | 2 | Hero sin acción, disclaimer de 11px, título que repite el hero y un footer de enlaces muertos |
| 9 | Error Recovery | 3 | La búsqueda vacía explica el fallo y ofrece Limpiar filtros |
| 10 | Help and Documentation | n/a | Lo que falta es lenguaje en la página, no un centro de ayuda |
| **Total** | | **18/32** | **Acceptable** |

#### Design Specificity Verdict

**LLM assessment**: El esqueleto es un directorio de plantilla: hero en dos columnas, manchas, chips, grid de tarjetas, banda oscura y footer de cuatro columnas. Lo propio de Puebla es la órbita con la silueta del estado, los logos reales y la franja Gobierno / SEDETRA / Cinco de Mayo. Al quitar el sello, el wordmark se queda solo y pesa menos que los escudos de los aliados.

**Deterministic scan**: El CLI sobre los nueve archivos del homepage salió limpio (exit 0, `[]`). En el navegador, `detect.js` marcó 10 anti-patrones: transición de padding en el header, texto a 11px (el disclaimer del orden), una línea legal de ~120 caracteres en el footer, una sola fuente, salto de h2 a h4, y cinco «tarjetas anidadas».

Falsos positivos: `single-font` se queda con Apple Color Emoji del stack del sistema; las «tarjetas anidadas» son el pozo del logo y la sección de clústeres, no tarjetas dentro de tarjetas; `line-length` mide una sola línea de copyright. `tiny-text`, `layout-transition` y `skipped-heading` sí coinciden con el DOM y con lo que vio la revisión de diseño.

**Visual overlays**: La inyección sí ocurrió en la pestaña **[Human]**. El servidor del detector ya se detuvo, así que un refresh no vuelve a pintar las marcas.

#### Overall Impression

La órbita es el único momento que no podría ser otro directorio. El resto pide elegir un clúster y afiliarse, y ninguna de las dos acciones está resuelta: los nombres se cortan y el botón de afiliación no va a ningún lado.

#### What's Working

- La órbita usa logos reales alrededor de la silueta de Puebla.
- El buscador tiene conteo en vivo, Escape, chips en cero atenuados y un vacío que dice cómo salir.
- La franja «CON EL APOYO DE» da confianza en un vistazo, sin competir con el titular.

#### Priority Issues

- **[P0] Solicitar Afiliación no tiene destino.** Es un botón sin enlace ni acción. El clic deja la URL en `/es`.
  - **Why it matters**: Una de las dos metas de la página es imposible.
  - **Fix**: Volverlo enlace a un formulario o a un correo con asunto, y decir qué va a pasar. Si el destino no existe, no pintar el botón.
  - **Suggested command**: /impeccable harden

- **[P1] El hero no pide una decisión.** Titular, párrafo y órbita sin nombres. En los textos ya existen un buscador y badges que no se renderizan.
  - **Why it matters**: La primera pantalla no ofrece el siguiente paso.
  - **Fix**: Un botón «Ver los 24 clústeres» bajo el subtítulo, anclado a `#clusters`. Sacar el disclaimer del flujo principal.
  - **Suggested command**: /impeccable layout

- **[P1] El título de la tarjeta se corta donde importa.** `line-clamp-1` deja «Clúster de Turismo de…» repetido.
  - **Why it matters**: No se puede distinguir Atlixco de Cholula ni del Centro sin abrir la ficha.
  - **Fix**: Dos líneas, y que el título lleve el lugar o el oficio delante.
  - **Suggested command**: /impeccable typeset

- **[P1] Hay dos padrones de estado.** El filtro dice Constituido, Independiente y En proceso. La tarjeta dice Activo, Inactivo y Subclúster en Agro. La pista lo confiesa.
  - **Why it matters**: El visitante no puede confiar en que el filtro y la tarjeta hablan de lo mismo.
  - **Fix**: El badge usa las mismas tres palabras del filtro. La pista se borra.
  - **Suggested command**: /impeccable clarify

- **[P2] Nav y footer prometen un sitio que no está.** Colaboración cae en la franja de logos. Once enlaces del footer apuntan a `#`.
  - **Why it matters**: Cada clic vacío enseña que el directorio no cumple lo que anuncia.
  - **Fix**: Dejar wordmark, una línea de qué es, los tres aliados y el copyright.
  - **Suggested command**: /impeccable distill

#### Persona Red Flags

**Jordan (primera vez)**: El H1 no tiene un siguiente paso con nombre. La pista de Constituido le pide traducir un padrón interno. Solicitar Afiliación no confirma nada. En la órbita, el nombre solo existe como `aria-label`.

**Riley (bordes)**: El botón de afiliación no cambia la URL. Los `#` del footer suben al inicio. Las tarjetas enlazan a `/cluster/[slug]` sin locale y pueden sacar a quien entró por `/en`. Los filtros viven en memoria: al volver de una ficha, la búsqueda desaparece. Gobierno del Estado y Cinco de Mayo abren la misma URL.

**Casey (móvil)**: Los logos de la órbita miden 36 px y los chips 34 px, por debajo de 44. Solicitar Afiliación queda después de las 24 tarjetas. En una columna, los títulos cortados no se pueden comparar entre sí.

#### Minor Observations

- El disclaimer va a 11 px, en itálica, al 60% de opacidad. El detector lo marcó como `tiny-text`.
- El footer salta de un h2 a h4. El detector lo marcó como `skipped-heading`.
- El header anima `padding`. El detector lo marcó como `layout-transition`.
- «Ver más» es verde y el resto de las acciones son oro.
- El selector de idioma no tiene nombre accesible. «Abrir menú» está fijo en español.
- El wordmark del footer queda debajo de otro título, «Directorio».

#### Questions to Consider

- Si el visitante solo puede abrir un clúster o pedir afiliación, ¿por qué la primera pantalla no contiene ninguna de las dos como acción con nombre?
- ¿Qué pasa con las tarjetas si el título empieza por el lugar o el oficio y la palabra «Clúster de» sale del h3?
- ¿La afiliación es una sola puerta institucional o son 24 puertas?
