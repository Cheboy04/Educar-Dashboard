# Dashboard de avance SEO — U.E. Bilingüe Educar

Dashboard web estático de una sola página con dos pestañas, para presentar el avance del proyecto de optimización SEO. Corte al **24 de julio de 2026**.

- **Pestaña 1 — Resumen ejecutivo** (audiencia no técnica, se abre por defecto).
- **Pestaña 2 — Detalle técnico** (audiencia técnica).

La pestaña activa se refleja en el hash de la URL (`#ejecutivo` / `#tecnico`) para poder enlazar directo.

## Stack

HTML + CSS + JavaScript puro. Sin frameworks, sin build, sin npm, **sin dependencias de red en runtime** (tipografía del sistema, íconos como SVG/emoji inline).

```
index.html    → estructura y contenedores
styles.css    → estilos y design tokens
data.js       → TODO el contenido (objeto DATA) ← editar aquí para cambiar cifras
app.js        → renderiza el dashboard desde DATA + navegación por pestañas
```

## Editar cifras o textos

Todo el contenido vive en el objeto `DATA` dentro de **`data.js`**, comentado por sección (KPIs, hallazgos, requerimientos, calendario, PageSpeed, LCP, etc.). No hay que tocar `app.js` ni `styles.css` para actualizar datos.

## Abrir localmente

Basta abrir `index.html` en el navegador. Para evitar restricciones de rutas, sirve la carpeta con un servidor estático:

```bash
# Python 3
python3 -m http.server 5173
# o, si tienes Node:
npx serve .
```

Luego visita `http://localhost:5173`.

> No hay ninguna dependencia de red en runtime: el dashboard funciona sin conexión.

## Desplegar en Vercel

Es un sitio estático puro; no necesita configuración ni `vercel.json`.

**Opción A — CLI:**
```bash
npm i -g vercel      # si no lo tienes
cd "24_07_2026"      # carpeta del proyecto
vercel               # primer deploy (preview)
vercel --prod        # deploy a producción
```
Cuando pregunte el directorio raíz, acepta el actual (`./`). No hay build command ni output directory que configurar.

**Opción B — Dashboard / arrastrar carpeta:**
1. Entra a [vercel.com/new](https://vercel.com/new).
2. Arrastra la carpeta del proyecto (o conéctala a un repositorio de Git).
3. Framework Preset: **Other**. Sin build command. Deploy.

---

Elaborado por **Mindsoft** · corte 24 de julio de 2026.
