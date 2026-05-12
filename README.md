# MVP Cepa — CEPA Reserva Malbec 2022

MVP de la experiencia post-scan de un QR Cepa. Muestra una sola botella
de muestra (CEPA Reserva Malbec 2022, Mendoza, Argentina) con todo el
contenido simulado — sin base de datos, sin backend.

Pensado para desplegar directo en **Vercel**.

## Qué hay

- **Landing del consumidor** (`/`) — la vista que ve quien escanea el QR.
  - Tabs **Historia** y **Técnica**.
  - Hero con la botella, badge de "Autenticado".
  - Nota del enólogo, viaje de la botella (viñedo → cosecha → elaboración → embotellado).
  - Maridajes sugeridos (simulando IA).
  - Perfil sensorial y datos de producción.
  - Lote verificado + descarga de certificado.
- **Certificado** (`/wine/:short_code/certificate`) — certificado premium imprimible / exportable a PDF (botón "Imprimir / PDF" usa `window.print`).
- **Mi cava** (`/cava`) — biblioteca local de vinos guardados (localStorage). Permite agregar y quitar.

## Stack

- Vite + React 18
- Tailwind CSS
- React Router
- Fuentes Google: Plus Jakarta Sans, Space Grotesk, Cormorant Garamond

Todo el contenido está hardcoded en `src/data/wine.js`. Cambiar ese archivo para
mostrar otro vino.

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Build de producción

```bash
npm run build
npm run preview
```

## Deploy en Vercel

1. Subir este repo a GitHub.
2. En Vercel, **Import Project** → seleccionar el repo.
3. Vercel detecta Vite automáticamente. El `vercel.json` ya incluye
   los rewrites SPA necesarios.
4. Build command: `npm run build` · Output: `dist`.

No requiere variables de entorno.
