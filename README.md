# Villas Miland · San Benito Beach — Sitio web

Página web de una sola pantalla (landing page) para dar a conocer las villas y recibir
reservaciones directo por **WhatsApp**.

## 🚀 Cómo verla
- **Local:** haz doble clic en `index.html` (se abre en tu navegador).
- **Publicarla gratis:** sube esta carpeta a [Netlify Drop](https://app.netlify.com/drop),
  [Vercel](https://vercel.com) o GitHub Pages. No necesita servidor ni base de datos.

## 📁 Archivos que SÍ se suben al publicar
```
index.html        ← la página
css/styles.css    ← estilos / diseño
js/main.js        ← interactividad (galerías, reservación, animaciones)
img/              ← fotos optimizadas para web (27 imágenes)
```
> La carpeta `assets/` son las **fotos originales del brochure** (respaldo).
> No hace falta subirla. Las fotos del sitio (en `img/`) se tomaron de tus
> carpetas de Google Drive (áreas comunes + villas 1, 2 y 3), optimizadas para web.

**Galería:** es un carrusel en movimiento continuo (dos filas). Para cambiar
las fotos, edita el arreglo `galleryItems` en `js/main.js`.
**Carrusel de cada villa:** las fotos están en `villas[].imgs` en `js/main.js`.

## ✏️ Cómo editar lo más común

**Teléfonos / WhatsApp** y **anfitrionas** → en `js/main.js` (constante `defaultHost`)
y en `index.html` (sección `#reservar`, los enlaces `wa.me/...`). El formato es
`52` + 10 dígitos. Ej: `529999474107`.

**Precios** → en `index.html`, sección `<!-- PRECIOS -->` (busca `2,800` y `3,000`).

**Amenidades, reglas, negocios cercanos, descripción de villas** → en `js/main.js`,
arriba del todo (arreglos `amenGeneral`, `amenVilla`, `rules`, `nearby`, `villas`).

**Fotos** → reemplaza los archivos dentro de `img/` manteniendo el mismo nombre,
o cambia los nombres referenciados en `js/main.js` (arreglo `villas` → `imgs`).

**Ubicación del mapa** → en `index.html`, sección `#ubicacion`, cambia el `src` del
`<iframe>` por las coordenadas exactas cuando las tengas.

## 📞 Contactos configurados
- Lizzette Rubio — 999 947 4107
- Milena Rubio — 229 160 0504

---
Hecho a partir del brochure oficial de Villas Miland.
