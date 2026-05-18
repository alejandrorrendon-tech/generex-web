# GenerEx — Demo de landing page

Demo del catálogo Generex 2026 (residencial 8–30 kW y comercial 20–2,100 kW).
Construido con Next.js 16, React 19, Tailwind 4 y Motion.

## Cómo correrlo

### 1. Instalar Bun (si no lo tienes)

```bash
curl -fsSL https://bun.sh/install | bash
```

Cierra y abre la terminal, o ejecuta `exec $SHELL`.

> Alternativa: si prefieres Node, necesitas v20+. Reemplaza `bun` por `npm` en
> los comandos de abajo.

### 2. Instalar dependencias

Dentro de la carpeta del proyecto:

```bash
bun install
```

### 3. Levantar el servidor

```bash
bun run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Build para producción

```bash
bun run build
bun run start
```

## Estructura

```
src/
  app/
    layout.tsx        # fuentes, metadata
    page.tsx          # ensambla todas las secciones
    globals.css       # tokens de color, easings, animaciones
  components/site/    # Nav, Hero, BrandStrip, Process, Catalog,
                      # ProductCard, Why, Cta, Footer
  lib/
    data.ts           # catálogo de productos (precios, kW, marcas)
    utils.ts          # helpers (cn, formato MXN)
public/
  brand/              # logos GenerEx, Generac, Genmann
  products/           # fotos de generadores (fondos transparentes)
```

## Editar el catálogo

Todos los productos, precios, kW y descripciones están en `src/lib/data.ts`.
Cambia ahí y la página se actualiza automáticamente.
