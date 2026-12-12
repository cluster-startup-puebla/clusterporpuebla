---
target: /impeccable critic
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 4
timestamp: 2026-12-12T08-27-41Z
slug: src-app-locale-page-tsx
---
Method: dual-agent (A: 3d470f8c-8c51-4f38-a402-17b93d3b776a · B: 1137eac8-3b62-4156-969e-81665f96d4c1)

Target: src/app/[locale]/page.tsx (portada pública, http://localhost:3001/es)
Mode: Operate. El trabajo de la página es encontrar un clúster. La búsqueda, los chips y las 24 tarjetas son la superficie real; el hero es un discurso delante de esa tarea.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Los conteos de filtros y el “0 de 24” sí avisan. Solicitar Afiliación y los enlaces `#` del footer no dan ninguna respuesta, y la navegación no marca la sección actual. |
| 2 | Match System / Real World | 2 | El titular promete un ecosistema industrial y la cuadrícula mezcla cultura, startups y turismo. “Estado” se lee como entidad federativa. “Constituido” esconde Activo, Inactivo y el subclúster de agro. El footer sigue hablando de “las mejores empresas”. |
| 3 | User Control and Freedom | 2 | Limpiar filtros y Escape funcionan. Al salir de una ficha se regresa al hero, no a la tarjeta abierta. La órbita no se puede detener. |
| 4 | Consistency and Standards | 2 | El wordmark dice CLÚSTERES y el cuerpo alterna clusters / Clusters / Cluster. En `/en` el menú sigue en español. El botón de tema sigue en inglés en `/es`. Las redes son las letras f, x e in. |
| 5 | Error Prevention | 2 | Los chips en cero se atenúan, pero los clústeres Inactivo siguen dentro de Constituido 21 y se ven igual de abribles. La búsqueda solo compara nombre y razón social, y el campo no lo dice. |
| 6 | Recognition Rather Than Recall | 3 | La tarjeta muestra logo, estatus, categoría, nombre, razón social y dirección. La órbita es el otro directorio: 24 marcas girando, sin etiqueta, muchas ilegibles. Automotriz no es una opción visible. |
| 7 | Flexibility and Efficiency | 2 | La búsqueda es el único acelerador. No hay orden, favoritos ni salto por letra. El tabulador recorre los 24 enlaces de la órbita antes del directorio. |
| 8 | Aesthetic and Minimalist Design | 3 | El tipo, el oro sobre tinta y la tarjeta de filtros están contenidos. La primera pantalla se gasta en un eslogan y un campo cinético de logos, y el pozo de 192px de cada tarjeta alarga el scroll. |
| 9 | Error Recovery | 3 | La búsqueda vacía es clara: “Ningún clúster coincide…” más Limpiar filtros. Nunca dice que ignoró sector, municipio y dirección. |
| 10 | Help and Documentation | 1 | La única pista es “Constituido incluye activos, inactivos y el subclúster de agro.” Acerca de y Contacto del footer son `href="#"`. |
| **Total** | | **23/40** | **Acceptable** |

## Design Specificity Verdict

**LLM assessment.** Parcialmente autorada, sobre todo una plantilla de directorio con datos de Puebla adentro. La paleta sí es de este producto: oro `#C89030`, tinta `#011F21`, verde `#2C6E38`, el wordmark, la silueta del estado, los logos reales y las tres marcas institucionales. Eso no se puede pasar a otro producto sin que se vea mal. La composición sí se puede. Titular a dos columnas, orbes difusos, header en píldora, campo de logos en órbita, tarjetas `rounded-3xl` y un footer de cuatro columnas con enlaces de relleno son un cascarón de marketing genérico. `Hero.tsx` todavía carga el respaldo “Classified Ads category”. El footer todavía dice “Encuentra las mejores empresas y conecta directamente.” Colaboración salta a una tira de logos, no a una historia de colaboración. El copy más rico de los aliados existe en las traducciones y no se pinta.

**Deterministic scan.** `detect.mjs --json src` salió limpio: exit 0, 0 hallazgos. El escaneo estático no vio nada de lo que sí está en la página viva. El detector en el navegador, sobre `http://localhost:3001/es`, reportó 8 grupos de anti-patrones (9 líneas, porque `body` trae dos):

- `layout-transition` — `transition: padding` en `<header>`
- `tiny-text` — texto de cuerpo a 11px en `<p>` (el asterisco del hero en `Hero.tsx`)
- `single-font` — “only font used is apple color emoji” en `<body>`
- `skipped-heading` — el `<h2>` “¿Quieres Afiliarte a un Cluster?” va seguido de un `<h4>` “Directorio”, sin `<h3>`
- `nested-cards` — tarjeta dentro de tarjeta, cinco veces

El detector atrapó lo que la lectura de diseño no había nombrado: el salto de encabezado h2 → h4 y la transición de `padding` en el header. El texto de 11px coincide con la observación menor del asterisco. `single-font` es un falso positivo: la página está en sans-serif; el emoji no es la única familia. `nested-cards` no se descartó; encaja con tarjetas de clúster o el bloque de filtros anidados, y conviene revisarlo al tocar el layout.

**Visual overlays.** La inyección sí corrió en una pestaña nueva (`document.title` quedó como `impeccable-preflight [Human]`; la API del navegador no permite renombrar la pestaña). Apareció una franja dorada de 36px con los hallazgos y un contorno en el header. El servidor en vivo (puerto 8400) se detuvo al cerrar la evidencia, así que esa sesión de overlay ya no está servida.

## Overall Impression

Encontrar un clúster funciona en cuanto llegas a los filtros. La primera pantalla no es esa tarea: es un eslogan y un campo de logos girando. La mayor oportunidad es poner la búsqueda real en el primer viewport y dejar de prometer afiliación, programas y contacto que no llevan a ningún lado.

## What's Working

- El color, el wordmark, la silueta y los logos reales de clústeres y aliados son de Puebla. El modo oscuro lo sostiene: campo de tinta, marca en oro, silueta invertida, logos sobre pozos blancos.
- La tarjeta de filtros es la interacción adulta de la página. Conteos en vivo, estado presionado, línea `aria-live`, control para limpiar y un vacío que nombra el problema y ofrece Limpiar filtros. Buscar `qqqq-no-existe` recuperó los 24.
- Una tarjeta se puede juzgar sin abrirla: nombre público, razón social, estatus, categoría y dirección están en la cara. El inglés traduce el cromo y deja los nombres propios. La tarjeta de Automotriz abrió la URL correcta y conservó `/en`.

## Cognitive load

Alta. Fallan 6 de 8.

- Foco único: falla. Compiten el eslogan, los logos girando, la barra de aliados, los filtros, 24 tarjetas y el pitch de afiliación.
- Chunking: falla. El resultado es una lista de 24. Los grupos de filtro, por sí solos, son de 4.
- Agrupación: pasa. Búsqueda, Tipo y Estado viven en una tarjeta etiquetada.
- Jerarquía visual: falla. En el primer viewport lo más fuerte es el titular. En la cuadrícula todas las tarjetas pesan igual.
- Una cosa a la vez: falla. Búsqueda, dos grupos de chips y la lista completa son una sola decisión.
- Opciones mínimas: falla. Órbita: 24 enlaces. Cuadrícula sin filtrar: 24. Tras un tipo, Servicio sigue en 5, Turismo en 8, Transformación en 11. El header de escritorio, además del logo, tiene 6 controles. La barra de filtros, tomada como una decisión, tiene 8 chips.
- Memoria de trabajo: pasa. La tarjeta trae los datos para elegirla.
- Revelación progresiva: falla. Las 24 tarjetas y los 24 logos de la órbita están a la vista. Existe una cadena “Cargar más” en las traducciones y no se usa.

## Emotional journey

La apertura se siente institucional y tranquila: wordmark en oro, silueta del estado, logos reales, Gobierno y SEDETRA. Ese es el pico. El valle empieza debajo del hero. El asterisco dice que el orden no sigue ningún criterio, y eso desmiente “una red integrada”. Luego viene una corrida de tarjetas iguales, incluidos clústeres Inactivo que parecen disponibles. No hay un momento de certeza cuando eliges a quién escribirle o cuando pides afiliarte. El final rompe la regla de pico y cierre: “¿Quieres Afiliarte a un Cluster?” parece el compromiso, y el botón no hace nada. El footer ofrece programas, privacidad y contacto que también van a `#`, y cierra con las letras f, x e in. Eso es lo que se van a acordar.

## Priority Issues

### [P1] La tarea de encontrar un clúster no está en la primera pantalla

El hero no tiene búsqueda ni un salto al directorio. Las traducciones ya traen “Busca por industria, sector o región…” y una etiqueta Buscar, y no se usan. Quien llega se encuentra un eslogan y 24 logos en movimiento. El tabulador pasa por esos 24 enlaces antes de la búsqueda.

**Why it matters:** El trabajo de la página queda a un scroll de distancia, y en móvil el gesto principal no está en la zona del pulgar.

**Fix:** Poner la búsqueda real en el hero (nombre, sector, municipio) y hacer que Clústeres, o un enlace de texto, sea el siguiente paso obvio. Conservar la silueta. Dejar de usar la órbita como un segundo directorio, peor.

**Suggested command:** /impeccable layout

### [P1] Los filtros no son las categorías con las que la gente busca

Quien busca automotriz, textil, TIC o Cholula tiene que saber ya el nombre del clúster. Transformación / Servicio / Turismo es una vocación interna. Constituido 21 junta activos, inactivos y el subclúster de agro, y la pista lo admite. Inactivo (Mueble, Xicotepec) se ve igual de abierto. La búsqueda no mira calle, colonia ni “Angelópolis”, y el vacío no lo dice.

**Why it matters:** El directorio pide que el visitante ya conozca la respuesta. El estatus legal y la disponibilidad para contacto están mezclados en un solo chip.

**Fix:** Sustituir los chips de tipo por los sectores públicos, separar Activo de Inactivo, y decir en una frase a quién se le puede escribir. Decir en el campo qué sí busca.

**Suggested command:** /impeccable clarify

### [P1] Solicitar Afiliación es un control muerto, y el footer finge ser un sitio

El botón en `CTA.tsx` no tiene `href` ni manejador. El clic no cambió la URL ni abrió nada. En `Footer.tsx`, los enlaces de programas, acerca de, contacto, privacidad y términos, y las marcas f / x / in, son `href="#"`. Solo sabia.dev sale del sitio. El texto del footer sigue vendiendo “las mejores empresas”. El respaldo del componente todavía dice “Únete a nuestra plataforma y conecta con miles de empresas”.

**Why it matters:** En un directorio con el respaldo de SEDETRA, el momento de compromiso y el cierre de la página son una ruptura de confianza.

**Fix:** Conectar la afiliación a un formulario real, o quitar el botón. Borrar los enlaces sin destino. Reescribir el footer para que hable de clústeres, no de un catálogo de empresas.

**Suggested command:** /impeccable harden

### [P1] La píldora fija tapa la lista

Al hacer scroll, el header flotante se sentó encima de la dirección y de Ver más de la tarjeta anterior. En el teléfono esa línea es la que distingue un clúster de otro. El detector marcó `transition: padding` en el `<header>`, el mismo bloque.

**Why it matters:** El dato que se usa para elegir queda debajo del cromo.

**Fix:** Una barra sólida que reserve su propia altura, y scroll-padding para que ninguna tarjeta se deslice debajo.

**Suggested command:** /impeccable layout

### [P2] La órbita duplica el directorio y no se puede parar

Veinticuatro logos giran en lazos de 40s y 60s, son enlaces y van antes de la búsqueda en el orden del tabulador. No hay regla `prefers-reduced-motion`.

**Why it matters:** Es la misma tarea que las tarjetas, con blancos en movimiento y sin nombre.

**Fix:** Hacer la órbita decorativa, o un anillo estático de unas pocas marcas. No pedir que se acierte un blanco que se mueve para hacer el trabajo que las tarjetas ya hacen.

**Suggested command:** /impeccable quieter

## Persona Red Flags

**Jordan (primera vez), buscando el clúster de su industria.** La primera pantalla nunca dice “busca aquí”. El subtítulo dice “encuentra tu sector” y los chips dicen Transformación. Estado y “subclúster de agro” asumen que ya se sabe el oficio. Colaboración abre una fila de logos. Cuando decide que quiere entrar, Solicitar Afiliación no hace nada.

**Riley (prueba de estrés).** `qqqq-no-existe` se recuperó bien. Una búsqueda por calle, colonia o “Angelópolis” no, porque la consulta solo revisa nombre y razón social, y el mensaje vacío no lo dice. Constituido sigue listando clústeres Inactivo como tarjetas normales. Los ítems del footer parecen páginas y van a `#`. El clic de afiliación dejó la URL en `/es` sin mensaje. Volver al directorio (`/#clusters`) dejó a la persona en el hero en inglés, no en la tarjeta que había abierto.

**Casey (móvil, distraído), con una mano.** A 390px y a 626px la búsqueda queda debajo de la órbita. El menú y el tema viven en la hamburguesa de arriba a la derecha. Las tarjetas miden cerca de una pantalla por el pozo de 192px. La píldora tapa la parte de arriba de la siguiente tarjeta. Los chips son `py-1.5` y `text-sm`, cerca de 32px, por debajo de 44px, y van en una fila apretada. El lugar en el directorio no se conserva al regresar de una ficha.

## Minor Observations

- El cuerpo pierde el acento (clusters, Clusters, Cluster) mientras el wordmark y el conteo usan clústeres.
- Abrir menú / Cerrar menú está fijo en español. El botón de tema está fijo en inglés.
- El Clúster de la Construcción no trae razón social en la tarjeta. Algunas direcciones son solo “Puebla”. La de Mármol va en mayúsculas.
- Los títulos usan `line-clamp-1`, así que en la cuadrícula de cuatro columnas los nombres largos se cortan.
- El pozo del logo es `bg-white` en los dos temas: correcto para las marcas, duro contra la página oscura.
- El descargo del orden es itálica de 11px. El detector lo marcó como `tiny-text`. Se disculpa por la lista en lugar de explicarla.
- Las descripciones de aliados en el archivo de traducciones no se pintan. La sección son solo tres logos.
- Los blancos sociales miden 32×32 (`w-8 h-8`).
- Salto de encabezado: el h2 de afiliación va seguido de un h4 “Directorio”, sin h3. Lo marcó el detector en página y el escaneo de archivos no lo vio.
- El detector también marcó cinco `nested-cards`. No es un falso positivo confirmado.

## Questions to Consider

1. Si el trabajo es “encuentra el clúster de mi industria”, ¿por qué la primera pantalla ofrece un eslogan y 24 logos girando en lugar de la búsqueda?
2. ¿Constituido / Independiente / En proceso es para una empresa que quiere unirse, o para alguien que revisa el estatus legal? Son dos directorios, y esta página intenta ser los dos.
3. ¿Qué debe abrir Solicitar Afiliación, y cuáles promesas del footer son reales: mapa, estadísticas, convocatorias, privacidad, contacto?
