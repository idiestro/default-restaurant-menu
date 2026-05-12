# Default Restaurant Menu

Carta de restaurante construida con Next.js 16 (App Router) y React 19. La aplicación renderiza estáticamente una página de inicio con las categorías de la carta y una página por categoría con los platos correspondientes. Todo el estilo se escribe en **CSS plano**, sin frameworks de utilidades.

---

## 1. Stack y versiones

| Pieza | Versión | Notas |
|---|---|---|
| Next.js | 16.2.6 | App Router. `params` son `Promise` y se resuelven con `await`. |
| React / React DOM | 19.2.4 | Server Components por defecto. |
| TypeScript | ^5 | `strict: true`, alias `@/* → src/*`. |
| ESLint | ^9 | Config `eslint-config-next` (core-web-vitals + typescript). |
| Fuente | Geist + Geist Mono | Cargadas con `next/font/google`, expuestas como variables CSS. |
| Estilos | CSS plano | Un único archivo (`globals.css`). Sin Tailwind, sin PostCSS, sin CSS-in-JS. |

> ⚠️ Esta versión de Next.js introduce **breaking changes** respecto a versiones anteriores. La fuente de verdad para cualquier API es `node_modules/next/dist/docs/`. Ver `AGENTS.md`.

---

## 2. Scripts

```bash
npm install     # instala dependencias (solo necesario tras clonar o cambiar package.json)
npm run dev     # arranca el servidor de desarrollo en http://localhost:3000
npm run build   # build de producción (genera rutas estáticas)
npm run start   # sirve el build de producción
npm run lint    # ejecuta ESLint con la config de Next
```

Requiere Node.js compatible con Next 16 (≥ 18.18).

---

## 3. Estructura del proyecto

```
default-restaurant-menu/
├── public/
│   └── background.png        # Imagen de fondo a pantalla completa
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Layout raíz: <html>/<body>, fuentes, metadata
│   │   ├── page.tsx          # Home: listado de categorías
│   │   ├── globals.css       # Único archivo de estilos del proyecto
│   │   ├── favicon.ico
│   │   └── [category]/
│   │       └── page.tsx      # Ruta dinámica: detalle de una categoría
│   └── lib/
│       └── menu.ts           # Modelo de datos: categorías, platos y helper
├── AGENTS.md                 # Reglas para asistentes IA sobre esta versión de Next
├── CLAUDE.md                 # Alias de AGENTS.md
├── next.config.ts            # Config de Next (vacío por defecto)
├── eslint.config.mjs         # Config de ESLint (flat config)
├── tsconfig.json             # TS strict + alias @/*
└── package.json
```

### Alias de imports

`tsconfig.json` define `@/* → ./src/*`. En código:

```ts
import { menu, getCategory } from "@/lib/menu";
```

---

## 4. Modelo de datos (`src/lib/menu.ts`)

Toda la carta vive en un único array tipado. No hay base de datos ni API: es contenido estático.

```ts
export type Dish = {
  slug: string;        // identificador único dentro de la categoría
  name: string;
  description: string;
  emoji: string;       // representación visual (placeholder de imagen)
};

export type Category = {
  slug: string;        // forma el segmento de URL: /[category]
  name: string;        // título mostrado en la tarjeta y cabecera
  tagline: string;     // texto secundario / eyebrow
  emoji: string;
  dishes: Dish[];
};

export const menu: Category[] = [ /* entrantes, primeros, postres */ ];

export function getCategory(slug: string): Category | undefined {
  return menu.find((c) => c.slug === slug);
}
```

### Cómo añadir una categoría

1. Añade un nuevo objeto al array `menu` con un `slug` único en kebab-case.
2. No hace falta tocar nada más: la home y la ruta `/[category]` lo recogen automáticamente.
3. En build, `generateStaticParams` generará la página estática `/nuevo-slug`.

### Cómo añadir un plato

1. Localiza la categoría en `menu` y añade un objeto al array `dishes`.
2. El `slug` del plato debe ser único dentro de su categoría.

---

## 5. Rutas y renderizado

### Layout raíz — `src/app/layout.tsx`

- Define `<html>` y `<body>`.
- Carga `Geist` y `Geist_Mono` con `next/font/google`, exponiéndolas como CSS variables (`--font-geist-sans`, `--font-geist-mono`) inyectadas en `<html>` vía `className`.
- Exporta `metadata` (título y descripción de la pestaña).
- Aplica la clase `app-shell` al `<body>` (layout flex en columna a pantalla completa).

### Home — `src/app/page.tsx`

- Server Component síncrono.
- Itera `menu` y renderiza un `<Link>` por categoría hacia `/${slug}`.
- Sin estado, sin efectos: 100% estática.

### Ruta dinámica — `src/app/[category]/page.tsx`

- **Server Component asíncrono** — patrón Next 16:

  ```tsx
  export default async function CategoryPage({
    params,
  }: {
    params: Promise<{ category: string }>;
  }) {
    const { category: slug } = await params;
    const category = getCategory(slug);
    if (!category) notFound();
    // ...
  }
  ```

- **Pre-renderizado estático** mediante `generateStaticParams`, que devuelve un `params` por cada categoría conocida:

  ```ts
  export function generateStaticParams() {
    return menu.map((category) => ({ category: category.slug }));
  }
  ```

  En `build`, Next genera HTML estático para `/entrantes`, `/primeros`, `/postres`. Cualquier slug fuera de `menu` dispara `notFound()` → 404.

### Navegación

Se usa el componente `Link` de `next/link` para preservar el cliente router y precargar rutas en hover.

---

## 6. Sistema de estilos

**Todo el CSS vive en `src/app/globals.css`. Sin Tailwind, sin PostCSS, sin CSS-in-JS.** El JSX nunca contiene reglas inline ni clases utilitarias — solo nombres semánticos.

### Capas del archivo

1. **Tokens** — custom properties en `:root`: paleta de color, sombras, bordes, fondos de tarjeta y stacks de fuente (`--font-sans`, `--font-mono`) que apuntan a las variables generadas por `next/font` con fallbacks.

2. **Reset mínimo** propio:
   - `box-sizing: border-box` global.
   - `margin: 0` en `html`, `body`, `h1`–`h3`, `p`, `figure`.
   - `color: inherit` y `text-decoration: none` en `a` (las tarjetas son enlaces).

3. **Estilos globales** sobre `html` y `body`: fondo en dos capas (gradiente sobre `public/background.png`), color de texto, antialiasing, altura completa.

4. **Componentes** — clases semánticas con convención **BEM**:

   - `block` — el componente (`.card`, `.page-header`, `.eyebrow`, `.title`, `.subtitle`, `.card-grid`).
   - `block__element` — partes internas (`.card__media`, `.card__body`, `.card__title`, `.card__text`, `.card__cta`).
   - `block--modifier` — variantes (`.title--accent`, `.title--light`, `.card__media--landscape` vs `--square`, `.card--interactive`, `.eyebrow--accent`, ...).

### Mapa de clases principales

| Clase | Función |
|---|---|
| `.app-shell` | Layout del `<body>`: flex columna, altura mínima 100%. |
| `.page` | Wrapper de página, ocupa el resto del shell, centra el contenido horizontalmente. |
| `.page__main` | Contenedor principal de la página (max-width 64rem, paddings responsivos). |
| `.page-header` | Cabecera centrada con margen inferior. `--with-back` añade margen superior cuando hay link de volver. |
| `.eyebrow` | Texto pequeño en mayúsculas con tracking amplio. `--accent` cambia color a ámbar. |
| `.title` | Título grande, drop-shadow. `--accent` (ámbar) o `--light` (stone). |
| `.subtitle` | Párrafo descriptivo bajo el título. |
| `.back-link` | Enlace "← Volver a la carta". |
| `.card-grid` | Grid responsivo 1 / 2 / 3 columnas (sm: 640px, lg: 1024px). |
| `.card` | Tarjeta base: borde, blur de fondo, sombra, esquinas redondeadas. |
| `.card--interactive` | Añade transición + hover (translateY, cambio de borde y fondo). |
| `.card__media` | Zona del emoji con gradiente. `--landscape` (4:3) o `--square` (1:1). |
| `.card__body` | Cuerpo de la tarjeta (flex columna, gap). `--compact` reduce padding. |
| `.card__title` | Título de la tarjeta. `--lg` (1.25rem) o `--md` (1.125rem). |
| `.card__text` | Texto descriptivo. `--relaxed` aumenta line-height. |
| `.card__cta` | Texto "Ver platos →" empujado al pie de la tarjeta. Se subraya en hover de `.card--interactive`. |

### Cómo añadir un nuevo bloque visual

1. Decide si es un componente nuevo (`block`) o una variante de uno existente (`block--modifier`).
2. Si es nuevo, créalo en `globals.css` siguiendo BEM y reusa las CSS variables de `:root` para colores.
3. En el JSX, **solo** referencia la clase. Nada de `style={}` ni utilities.

---

## 7. Imágenes y assets

- `public/background.png` se sirve estáticamente y se aplica como fondo del `<body>` con `background-attachment: fixed` (efecto parallax simple). Es el único asset binario del proyecto.
- Los platos y categorías usan emojis como placeholder. Si se sustituyen por imágenes reales, lo razonable es:
  - Subir los archivos a `public/menu/...`.
  - Cambiar el campo `emoji` de `Dish`/`Category` por `image: string` y renderizar con `<Image>` de `next/image`.

---

## 8. Convenciones

- **TypeScript estricto.** Tipa todo el contenido del menú con `Category` y `Dish`.
- **Server Components por defecto.** Solo añade `"use client"` cuando un componente necesite estado, efectos o eventos.
- **Slugs en kebab-case** y únicos dentro de su nivel (categorías a nivel global, platos dentro de su categoría).
- **CSS:** convención BEM, una clase por elemento del JSX (con los modificadores que correspondan, separados por espacio). Todo el estilo vive en `globals.css`.
- **No introducir nuevas dependencias** sin justificación: el proyecto es deliberadamente pequeño.

---

## 9. Despliegue

Cualquier hosting compatible con Next.js sirve. Por defecto Vercel:

1. `npm run build` debe pasar en local.
2. Conecta el repo a Vercel y deja la configuración por defecto.
3. No hay variables de entorno necesarias.

Para servir el build localmente: `npm run build && npm run start`.

---

## 10. Roadmap sugerido

Ideas razonables si el proyecto crece:

- Reemplazar emojis por fotografías reales con `next/image`.
- Página de detalle por plato (`/[category]/[dish]`).
- Soporte multiidioma vía `next-intl` o rutas i18n nativas.
- Extraer el menú a un CMS (Sanity, Contentful) o un JSON externo cacheado.
- Tests E2E mínimos con Playwright para verificar rutas y `notFound`.
