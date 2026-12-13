# Pulido de la portada — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** La portada de `http://localhost:3001/es` deja de ser un eslogan con logos girando: la búsqueda está en el primer pantallazo, el header no tapa las tarjetas, los filtros dicen la verdad sobre sector y disponibilidad, y ni la afiliación ni el footer prometen páginas que no existen.

**Architecture:** El estado de filtros sube de `ClustersGrid` a un cliente `HomeExperience`, para que el formulario del hero y la barra del directorio escriban la misma `ClusterFilterState`. La lógica de filtrado sigue pura en `src/lib/cluster-filters.ts` y se cubre con `node:test`. El header pasa a una barra sólida de altura fija. La órbita se queda como dibujo quieto, sin enlaces. No hay endpoint de afiliación: el botón lleva a `#clusters`.

**Tech Stack:** Next.js 16 App Router, React 19, next-intl (`es` / `en`), Tailwind 4, Node 26 `node:test`. El dev server ya corre en `http://localhost:3001`. No agregar dependencias.

**Checkpoint de partida:** `19f19e2` (`:lipstick: frontend - directory : checkpoint consejo palette before layout pass`).

**Decisiones cerradas (no reinventar):**

- Paleta, wordmark y silueta de Puebla se quedan.
- La órbita se queda, quieta y decorativa. Sin `<a>`, sin animación, fuera del tabulador.
- Los chips de sector siguen siendo tres cubetas. Se renombran a Industria, Servicios y Turismo. "Automotriz" y "Cholula" se encuentran escribiendo, no con un chip por clúster.
- La búsqueda compara nombre, razón social y dirección.
- El grupo que hoy se llama Estado pasa a llamarse Situación. Valores: Activo (incluye el subclúster de agro), Inactivo, Independiente, En proceso. La tarjeta sigue mostrando el estatus de origen (`Subclúster en Agro`, no "Activo").
- No se construye un formulario de afiliación. El CTA enlaza a `#clusters` y el copy dice que la afiliación se pide con los contactos de la ficha.
- El footer solo conserva destinos reales: el directorio, las tres marcas que ya viven en Colaboración, el copyright y sabia.dev.
- Fuera de alcance: acentos sueltos en el resto del copy, "Abrir menú" fijo en español, el botón de tema fijo en inglés, nav con sección activa, "Cargar más", descripciones de aliados sin pintar, y achicar el pozo de 192px del logo.

---

### Task 1: Filtros que dicen sector y disponibilidad

**Files:**
- Modify: `src/lib/cluster-filters.ts`
- Modify: `src/modules/cores/i18n/messages/es.json` (bloque `Clusters.filters`)
- Modify: `src/modules/cores/i18n/messages/en.json` (el mismo bloque)
- Modify: `package.json` (script `test`)
- Test: `src/lib/cluster-filters.test.ts`

- [ ] **Step 1: Write the failing test**

Crear `src/lib/cluster-filters.test.ts`:

```ts
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterClusters,
  listingStatusOf,
  type FilterableCluster,
} from "./cluster-filters.ts";

function cluster(partial: Partial<FilterableCluster> & Pick<FilterableCluster, "name">): FilterableCluster {
  return {
    legalName: "",
    address: "",
    category: "transformacion",
    listingStatus: "activo",
    ...partial,
  };
}

describe("listingStatusOf", () => {
  it("keeps Activo and the agro subcluster contactable", () => {
    assert.equal(listingStatusOf("Activo"), "activo");
    assert.equal(listingStatusOf("Subclúster en Agro"), "activo");
  });

  it("does not hide Inactivo inside Activo", () => {
    assert.equal(listingStatusOf("Inactivo"), "inactivo");
    assert.equal(listingStatusOf("Independiente"), "independiente");
    assert.equal(listingStatusOf("En proceso"), "en_proceso");
  });
});

describe("filterClusters", () => {
  const rows = [
    cluster({
      name: "Clúster Automotriz Puebla-Tlaxcala",
      legalName: "Clúster Automotriz de la Región Puebla-Tlaxcala A.C.",
      address: "Puebla",
      category: "transformacion",
      listingStatus: "activo",
    }),
    cluster({
      name: "Clúster Agroalimentario",
      address: "Calle 16 Nte. 110, Segunda Secc, 75560 Esperanza, Pue.",
      category: "transformacion",
      listingStatus: "activo",
    }),
    cluster({
      name: "Clúster del Mueble",
      category: "transformacion",
      listingStatus: "inactivo",
    }),
    cluster({
      name: "Clúster de Turismo de Cholula",
      address: "Cholula, Puebla",
      category: "turismo",
      listingStatus: "activo",
    }),
  ];

  it("matches a sector by name", () => {
    const found = filterClusters(rows, { query: "automotriz", category: "all", status: "all" });
    assert.deepEqual(found.map((row) => row.name), ["Clúster Automotriz Puebla-Tlaxcala"]);
  });

  it("matches a municipality in the address", () => {
    const found = filterClusters(rows, { query: "esperanza", category: "all", status: "all" });
    assert.deepEqual(found.map((row) => row.name), ["Clúster Agroalimentario"]);
  });

  it("matches Cholula without an accent", () => {
    const found = filterClusters(rows, { query: "cholula", category: "all", status: "all" });
    assert.equal(found.length, 1);
  });

  it("filters Inactivo out of Activo", () => {
    const found = filterClusters(rows, { query: "", category: "all", status: "activo" });
    assert.equal(found.some((row) => row.listingStatus === "inactivo"), false);
    assert.equal(found.some((row) => row.name.includes("Mueble")), false);
  });
});
```

- [ ] **Step 2: Run the test and confirm it fails**

```bash
node --experimental-strip-types --test src/lib/cluster-filters.test.ts
```

Expected: FAIL. `listingStatusOf("Activo")` today returns `"constituido"`, and `FilterableCluster` has no `address`.

- [ ] **Step 3: Implement the filter**

Reemplazar el contenido de `src/lib/cluster-filters.ts` con:

```ts
/**
 * Public facets for the directory.
 * Sector is the economic vocation (industria / servicios / turismo).
 * Situación is who can be contacted. Subclúster en Agro stays Activo
 * in the filter; the card still shows the source status.
 */

export const CLUSTER_CATEGORIES = ["transformacion", "servicio", "turismo"] as const;
export type ClusterCategory = (typeof CLUSTER_CATEGORIES)[number];

export const LISTING_STATUSES = ["activo", "inactivo", "independiente", "en_proceso"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export type ClusterFilterState = {
  query: string;
  category: ClusterCategory | "all";
  status: ListingStatus | "all";
};

export const EMPTY_CLUSTER_FILTERS: ClusterFilterState = {
  query: "",
  category: "all",
  status: "all",
};

export type FilterableCluster = {
  name: string;
  legalName: string;
  address: string;
  category: ClusterCategory;
  listingStatus: ListingStatus;
};

const CATEGORY_BY_ID: Record<number, ClusterCategory> = {
  1: "transformacion",
  2: "servicio",
  3: "transformacion",
  4: "transformacion",
  5: "servicio",
  6: "servicio",
  7: "transformacion",
  8: "transformacion",
  9: "transformacion",
  10: "transformacion",
  11: "transformacion",
  12: "transformacion",
  13: "transformacion",
  14: "turismo",
  15: "servicio",
  16: "servicio",
  17: "transformacion",
  18: "turismo",
  19: "turismo",
  20: "turismo",
  21: "turismo",
  22: "turismo",
  23: "turismo",
  24: "turismo",
};

const DIACRITICS = /\p{Diacritic}/gu;

export function fold(value: string): string {
  return value.normalize("NFD").replace(DIACRITICS, "").toLowerCase();
}

function mapped<T>(table: Record<number, T>, id: number, label: string): T {
  const value = table[id];
  if (value === undefined) {
    throw new Error(`Missing ${label} for cluster ${id}`);
  }
  return value;
}

export function categoryOf(id: number): ClusterCategory {
  return mapped(CATEGORY_BY_ID, id, "category");
}

export function listingStatusOf(status: string): ListingStatus {
  const value = status.trim().toLowerCase();
  if (value === "activo" || value === "subclúster en agro") return "activo";
  if (value === "inactivo") return "inactivo";
  if (value === "independiente") return "independiente";
  if (value === "en proceso") return "en_proceso";
  throw new Error(`Unknown cluster status: ${status}`);
}

export function hasActiveFilters(filters: ClusterFilterState): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.status !== "all"
  );
}

export function filterClusters<T extends FilterableCluster>(
  clusters: T[],
  filters: ClusterFilterState,
): T[] {
  const query = fold(filters.query.trim());

  return clusters.filter((cluster) => {
    if (query) {
      const haystack = fold(`${cluster.name} ${cluster.legalName} ${cluster.address}`);
      if (!haystack.includes(query)) return false;
    }
    if (filters.category !== "all" && cluster.category !== filters.category) return false;
    if (filters.status !== "all" && cluster.listingStatus !== filters.status) return false;
    return true;
  });
}
```

En `es.json`, reemplazar `Clusters.filters` por:

```json
"filters": {
  "searchLabel": "Buscar un clúster",
  "searchPlaceholder": "Nombre, razón social o municipio",
  "clearSearch": "Borrar búsqueda",
  "type": "Sector",
  "status": "Situación",
  "all": "Todos",
  "clear": "Limpiar filtros",
  "resultCount": "{shown} de {total} clústeres",
  "statusHint": "Activo incluye el subclúster de agro. La tarjeta conserva el estatus de origen.",
  "categories": {
    "transformacion": "Industria",
    "servicio": "Servicios",
    "turismo": "Turismo"
  },
  "statuses": {
    "activo": "Activo",
    "inactivo": "Inactivo",
    "independiente": "Independiente",
    "en_proceso": "En proceso"
  }
}
```

En `en.json`, el mismo bloque:

```json
"filters": {
  "searchLabel": "Find a cluster",
  "searchPlaceholder": "Name, legal name, or municipality",
  "clearSearch": "Clear search",
  "type": "Sector",
  "status": "Availability",
  "all": "All",
  "clear": "Clear filters",
  "resultCount": "{shown} of {total} clusters",
  "statusHint": "Active includes the agro subcluster. The card still shows the source status.",
  "categories": {
    "transformacion": "Industry",
    "servicio": "Services",
    "turismo": "Tourism"
  },
  "statuses": {
    "activo": "Active",
    "inactivo": "Inactive",
    "independiente": "Independent",
    "en_proceso": "In progress"
  }
}
```

En `package.json`, agregar el script:

```json
"test": "node --experimental-strip-types --test src/lib/cluster-filters.test.ts"
```

En `ClusterFilters.tsx`, subir el blanco del chip a 44px. En el `className` del `<button>` del chip, cambiar `px-3 py-1.5` por `min-h-11 px-3 py-2`.

- [ ] **Step 4: Run the test and confirm it passes**

```bash
npm test
```

Expected: PASS, 6 tests.

- [ ] **Step 5: Commit**

```bash
git add src/lib/cluster-filters.ts src/lib/cluster-filters.test.ts src/modules/cores/i18n/messages/es.json src/modules/cores/i18n/messages/en.json src/components/ClusterFilters.tsx package.json
git commit -m "$(cat <<'EOF'
:white_check_mark: frontend - filters : split active status and search the address

EOF
)"
```

---

### Task 2: La búsqueda vive en el primer pantallazo

**Files:**
- Create: `src/components/HomeExperience.tsx`
- Modify: `src/components/PageContent.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/ClustersGrid.tsx`
- Modify: `src/modules/cores/i18n/messages/es.json` (`Hero`)
- Modify: `src/modules/cores/i18n/messages/en.json` (`Hero`)

- [ ] **Step 1: Lift the filter state**

Crear `src/components/HomeExperience.tsx`:

```tsx
"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Collaborators from "@/components/Collaborators";
import ClustersGrid from "@/components/ClustersGrid";
import CTA from "@/components/CTA";
import { EMPTY_CLUSTER_FILTERS, type ClusterFilterState } from "@/lib/cluster-filters";
import type { ClusterWithSlug } from "@/lib/clusters";

export default function HomeExperience({ clusters }: { clusters: ClusterWithSlug[] }) {
  const [filters, setFilters] = useState<ClusterFilterState>(EMPTY_CLUSTER_FILTERS);

  function applyQuery(query: string) {
    setFilters((current) => ({ ...current, query }));
    document.getElementById("clusters")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main>
      <Hero
        clusters={clusters}
        query={filters.query}
        onQueryChange={(query) => setFilters((current) => ({ ...current, query }))}
        onSubmitQuery={applyQuery}
      />
      <Collaborators />
      <ClustersGrid
        clusters={clusters}
        filters={filters}
        onChange={(patch) => setFilters((current) => ({ ...current, ...patch }))}
        onClear={() => setFilters(EMPTY_CLUSTER_FILTERS)}
      />
      <CTA />
    </main>
  );
}
```

`PageContent.tsx` queda así:

```tsx
import Header from "@/components/Header";
import HomeExperience from "@/components/HomeExperience";
import Footer from "@/components/Footer";
import { getClusters } from "@/lib/clusters";

export default async function HomePage() {
  const clusters = await getClusters();

  return (
    <>
      <Header />
      <HomeExperience clusters={clusters} />
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Put the form in the hero, above the orbit**

En `Hero.tsx`, extender props y meter el formulario dentro de la columna de texto, después del subtítulo y antes de que cierre el `div` de la columna. La órbita sigue a la derecha en desktop y debajo en móvil, así que en 390px el campo queda antes del dibujo.

```tsx
interface HeroProps {
  clusters: ClusterWithSlug[];
  query: string;
  onQueryChange: (query: string) => void;
  onSubmitQuery: (query: string) => void;
}

export default function Hero({ clusters, query, onQueryChange, onSubmitQuery }: HeroProps) {
```

Dentro de la columna izquierda, después del `<p>` del subtítulo:

```tsx
<form
  className="flex flex-col gap-3 sm:flex-row"
  onSubmit={(event) => {
    event.preventDefault();
    onSubmitQuery(query);
  }}
>
  <label className="sr-only" htmlFor="hero-search">
    {t("searchLabel")}
  </label>
  <input
    id="hero-search"
    type="search"
    value={query}
    onChange={(event) => onQueryChange(event.target.value)}
    placeholder={t("searchPlaceholder")}
    autoComplete="off"
    className="min-h-11 w-full rounded-full border border-brand-border bg-brand-card px-5 text-sm text-brand-text-body outline-none placeholder:text-brand-text/70 focus-visible:ring-2 focus-visible:ring-brand-primary/40"
  />
  <button
    type="submit"
    className="min-h-11 shrink-0 rounded-full bg-brand-primary px-6 font-semibold text-brand-on-primary hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
  >
    {t("searchButton")}
  </button>
</form>
```

Quitar el `mb-10` del subtítulo para que el campo quede pegado al texto (`mb-6`).

Copy de `Hero` en `es.json`:

```json
"title": "Encuentra el clúster de tu sector",
"subtitle": "24 clústeres del ecosistema productivo de Puebla. Busca por nombre, razón social o municipio.",
"searchPlaceholder": "Nombre, razón social o municipio",
"searchButton": "Buscar",
"searchLabel": "Buscar un clúster"
```

En `en.json`:

```json
"title": "Find the cluster for your sector",
"subtitle": "24 clusters in Puebla's productive ecosystem. Search by name, legal name, or municipality.",
"searchPlaceholder": "Name, legal name, or municipality",
"searchButton": "Search",
"searchLabel": "Find a cluster"
```

Dejar `badge1`, `badge2`, `badge3` y `orderDisclaimer` como están. No se pintan los badges.

- [ ] **Step 3: Make the grid controlled**

En `ClustersGrid.tsx`, quitar `useState`. Props:

```tsx
interface ClustersGridProps {
  clusters: ClusterWithSlug[];
  filters: ClusterFilterState;
  onChange: (patch: Partial<ClusterFilterState>) => void;
  onClear: () => void;
}

export default function ClustersGrid({ clusters, filters, onChange, onClear }: ClustersGridProps) {
```

`setFilters(...)` desaparece. `onChange` y `onClear` se pasan a `ClusterFilters`. El botón de vacío llama `onClear`.

En la `<section id="clusters">`, cambiar `scroll-mt-28` por `scroll-mt-24`.

- [ ] **Step 4: Check the first screen**

Con el dev server en `http://localhost:3001/es`:

- A 390px de ancho, el campo "Nombre, razón social o municipio" y el botón Buscar se ven sin pasar la órbita.
- Escribir `esperanza` y pulsar Buscar deja el conteo en 1 y hace scroll a `#clusters`.
- Escribir lo mismo en la barra del directorio actualiza el campo del hero, porque es el mismo estado.
- `qqqq-no-existe` muestra "Ningún clúster coincide con la búsqueda o los filtros." y Limpiar filtros restaura 24.

- [ ] **Step 5: Commit**

```bash
git add src/components/HomeExperience.tsx src/components/PageContent.tsx src/components/Hero.tsx src/components/ClustersGrid.tsx src/modules/cores/i18n/messages/es.json src/modules/cores/i18n/messages/en.json
git commit -m "$(cat <<'EOF'
:lipstick: frontend - hero : put directory search on the first screen

EOF
)"
```

---

### Task 3: Barra sólida y regreso a la tarjeta

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/components/ClusterCard.tsx`
- Modify: `src/app/[locale]/cluster/[slug]/page.tsx`

- [ ] **Step 1: Replace the pill header**

En `Header.tsx`, borrar el listener de scroll y el estado `scrolled`. El `<header>` queda en una sola pieza, sin `transition-[padding]`:

```tsx
<header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-card/95 backdrop-blur-md">
  <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
```

El wordmark usa un solo tamaño (`text-base`), sin clase condicional de scroll. El menú móvil es un bloque `md:hidden` de ancho completo bajo la barra, sin `w-[95%]` ni `rounded-3xl` atados a `scrolled`. Conservar cierre por ruta, clic fuera, `aria-expanded` y las claves de `Navigation`.

- [ ] **Step 2: Keep anchors below the bar**

Al final de `src/app/globals.css`:

```css
html {
  scroll-padding-top: 4.5rem;
}
```

En `ClusterCard.tsx`, el `<Link>` raíz recibe `id={slug}` y `scroll-mt-24` en su `className`.

- [ ] **Step 3: Return from the ficha to that card**

En `src/app/[locale]/cluster/[slug]/page.tsx`, cambiar el import de `next/link` por:

```tsx
import { Link } from "@/modules/cores/i18n/src/config/routing";
```

El enlace de regreso:

```tsx
<Link
  href={`/#${cluster.slug}`}
  className="text-brand-secondary hover:text-brand-primary text-sm font-medium mb-6 inline-flex items-center gap-1 px-4 sm:px-0"
>
```

`Link` de next-intl conserva `/en` o `/es`. El hash cae en la tarjeta, y `scroll-margin` la deja debajo de la barra de 4rem.

- [ ] **Step 4: Check the bar**

En `http://localhost:3001/es`, a 390px y a 1440px:

- Al hacer scroll, la barra sigue de ancho completo. La dirección y "Ver más" de la tarjeta de arriba no quedan debajo de ella.
- Abrir Automotriz, pulsar "Volver al directorio", y aterrizar en `/es#cluster-automotriz-puebla-tlaxcala` (o el slug real) con la tarjeta visible bajo la barra. Repetir desde `/en` y confirmar que el locale no cambia.

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.tsx src/app/globals.css src/components/ClusterCard.tsx "src/app/[locale]/cluster/[slug]/page.tsx"
git commit -m "$(cat <<'EOF'
:lipstick: frontend - header : keep the bar clear of the cards

EOF
)"
```

---

### Task 4: Órbita quieta

**Files:**
- Modify: `src/components/OrbitingClusters.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Drop links and motion**

En `OrbitingClusters.tsx`, quitar el import de `Link`. `Orbit` queda así (sin `duration`, sin `reverse`, sin animación):

```tsx
function Orbit({ items, radius, size = 52 }: { items: ClusterWithSlug[]; radius: number; size?: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute top-1/2 left-1/2"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        marginLeft: `${-radius}px`,
        marginTop: `${-radius}px`,
      }}
    >
      <div className="absolute inset-0 rounded-full border-2 border-dotted border-brand-secondary/30" />
      {items.map((c, i) => {
        const angle = (i / items.length) * 2 * Math.PI;
        const x = Math.round(Math.cos(angle) * radius * 100) / 100;
        const y = Math.round(Math.sin(angle) * radius * 100) / 100;
        return (
          <div
            key={c.id}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: `${size}px`,
              height: `${size}px`,
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-brand-border bg-white shadow-md">
              {c.logo ? (
                <Image src={c.logo} alt="" width={size} height={size} className="h-full w-full object-contain p-1.5" unoptimized />
              ) : (
                <span className="text-sm font-bold text-brand-primary/60">{c.name.charAt(0)}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

En `OrbitVariant`, las dos llamadas quedan `<Orbit items={inner} radius={innerRadius} size={innerSize} />` y lo mismo para `outer`. La silueta no entra al `aria-hidden`: conserva `alt="Estado de Puebla"`, `dark:invert` y `pointer-events-none`.

- [ ] **Step 2: Delete the unused keyframes**

En `globals.css`, borrar `@property --orbit-angle` y los `@keyframes orbit-angle-fwd` y `orbit-angle-rev`.

- [ ] **Step 3: Check the orbit**

En el hero, los logos no se mueven, el tabulador no entra en ellos, y un clic en un logo no navega. La silueta sigue visible en claro y en oscuro (`dark:invert` se conserva).

- [ ] **Step 4: Commit**

```bash
git add src/components/OrbitingClusters.tsx src/app/globals.css
git commit -m "$(cat <<'EOF'
:lipstick: frontend - hero : hold the orbit still as decoration

EOF
)"
```

---

### Task 5: Afiliación y footer con destinos reales

**Files:**
- Modify: `src/components/CTA.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/modules/cores/i18n/messages/es.json` (`CTA`, `Footer`)
- Modify: `src/modules/cores/i18n/messages/en.json` (`CTA`, `Footer`)

- [ ] **Step 1: Point the CTA at the directory**

`CTA.tsx` usa `Link` de `@/modules/cores/i18n/src/config/routing`. El `<button>` se reemplaza por:

```tsx
<Link
  href="/#clusters"
  className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-primary px-8 py-3 text-lg font-bold text-brand-on-primary hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
>
  {t("button")}
</Link>
```

El fondo `bg-[#011F21]` de la sección se queda.

Copy en `es.json`:

```json
"CTA": {
  "title": "¿Quieres afiliarte a un clúster?",
  "description": "La afiliación se pide al clúster. Elige el tuyo en el directorio y usa los contactos de su ficha.",
  "button": "Elegir un clúster"
}
```

En `en.json`:

```json
"CTA": {
  "title": "Want to join a cluster?",
  "description": "You ask the cluster itself. Pick one in the directory and use the contacts on its page.",
  "button": "Choose a cluster"
}
```

- [ ] **Step 2: Strip the footer down to real links**

Reemplazar el cuerpo de `Footer.tsx` (se mantienen el copyright y la línea de sabia.dev tal como están hoy) por esta estructura. Cero `href="#"`. El wordmark es un `<p>`, no un `<h4>`.

```tsx
const SUPPORT = [
  { href: "https://www.puebla.gob.mx/", label: t("support.gobierno") },
  { href: "https://sedetra.puebla.gob.mx/", label: t("support.sedetra") },
  { href: "https://www.puebla.gob.mx/", label: t("support.cincoDeMayo") },
] as const;

<footer id="contact" className="border-t border-brand-border bg-brand-card pb-8 pt-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <p className="flex flex-col text-base font-bold leading-none md:text-lg">
      <span className="text-brand-primary">CLÚSTERES</span>
      <span className="text-brand-secondary">DE PUEBLA</span>
    </p>
    <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-text">{t("column1.description")}</p>
    <Link href="/#clusters" className="mt-4 inline-flex text-sm font-medium text-brand-primary hover:text-brand-secondary">
      {t("directoryLink")}
    </Link>
    <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-brand-text">{t("supportLabel")}</p>
    <ul className="mt-3 flex flex-col gap-2">
      {SUPPORT.map((item) => (
        <li key={item.label}>
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-text hover:text-brand-primary">
            {item.label}
          </a>
        </li>
      ))}
    </ul>
    {/* copyright + sabia.dev, unchanged from the current bottom section */}
  </div>
</footer>
```

`Footer` en `es.json`:

```json
"Footer": {
  "column1": {
    "title": "Directorio",
    "description": "Directorio de los 24 clústeres del ecosistema productivo de Puebla, con el apoyo del Gobierno del Estado y SEDETRA."
  },
  "directoryLink": "Ver los clústeres",
  "supportLabel": "Con el apoyo de",
  "support": {
    "gobierno": "Gobierno del Estado de Puebla",
    "sedetra": "SEDETRA",
    "cincoDeMayo": "Puebla Cinco de Mayo"
  },
  "copyright": "© {year} Directorio de clústeres de Puebla. Iniciativa con el Gobierno del Estado de Puebla y SEDETRA.",
  "madeBy": "elaborado con",
  "madeByConnector": "por"
}
```

El equivalente en `en.json` usa "Directory of Puebla's 24 clusters, with the support of the State Government and SEDETRA.", "See the clusters", "With the support of", y los nombres propios iguales.

- [ ] **Step 3: Check the end of the page**

En `http://localhost:3001/es`:

- "Elegir un clúster" navega a `#clusters`. La URL cambia de hash. No hay un clic mudo.
- Ver el HTML del footer: cero `href="#"`.
- Los tres apoyos abren puebla.gob.mx o sedetra.puebla.gob.mx.
- Cambiar a `/en` y leer el mismo CTA y el mismo footer en inglés.

- [ ] **Step 4: Commit**

```bash
git add src/components/CTA.tsx src/components/Footer.tsx src/modules/cores/i18n/messages/es.json src/modules/cores/i18n/messages/en.json
git commit -m "$(cat <<'EOF'
:lipstick: frontend - footer : point affiliation at a real cluster

EOF
)"
```

---

### Task 6: Verificación de la portada

No hay suite de UI. Esta tarea es el pase manual. Si algo falla, se corrige en el task dueño y se hace un commit nuevo. No se amend.

- [ ] **Step 1: Tests and lint**

```bash
npm test
npm run lint
```

Expected: tests PASS. Lint sin errores nuevos en los archivos tocados.

- [ ] **Step 2: Walk the page**

En `http://localhost:3001/es`, desktop y 390px:

| Acción | Resultado |
|---|---|
| Primer pantallazo | Título, subtítulo y búsqueda visibles antes de la órbita |
| Buscar `automotriz` | Una tarjeta, el hero y la barra muestran el mismo texto |
| Buscar `esperanza` | Agroalimentario |
| Chip Industria | Solo los de transformación, con la etiqueta Industria |
| Chip Inactivo | Mueble y Xicotepec, no el resto |
| Chip Activo | No incluye Inactivo. Agro sigue en Activo y su tarjeta dice Subclúster en Agro |
| Vacío `qqqq-no-existe` | Mensaje y Limpiar filtros |
| Scroll | La barra no cubre dirección ni Ver más |
| Órbita | Quieta, sin foco de teclado, sin navegación |
| Elegir un clúster | Aterriza en `#clusters` |
| Footer | Sin `href="#"` |
| Ficha → Volver | Hash de esa tarjeta, mismo locale |
| `/en` | Cromo en inglés, nombres de clúster en español |

- [ ] **Step 3: Stop**

No hay commit en este task si el árbol está limpio. Si el pase obliga a un fix, el commit usa el mismo formato `:lipstick: frontend - <action> : <why>` y describe ese fix.
