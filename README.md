# Plantilla 19 - Transporte / Mudanzas / Delivery

Plantilla completa, profesional y funcional diseñada para empresas de transporte, mudanzas y servicios de delivery. Enfocada en mostrar servicios y facilitar la solicitud de presupuestos por WhatsApp.

## 🚀 Características
- **Diseño integrado:** tonos azul marino, gris y naranja para representar movilidad y confianza.
- **Fotografías reales:** imágenes de Pexels integradas en el hero, categorías, servicios y promociones.
- **Catálogo de servicios:** transporte, mudanzas y delivery con filtros por categoría.
- **Presupuestos rápidos:** formulario estratégico que envía la solicitud directamente por WhatsApp.
- **Responsive:** adaptada para celulares, tablets y escritorio.
- **Independiente:** totalmente autogestionable desde `config/site-config.js`.

## 📁 Estructura
```
index.html
config/site-config.js      Datos del negocio, servicios, promociones y mensajes
css/style.css              Estilos generales y paleta de colores
css/responsive.css         Ajustes para móviles y tablets
js/main.js                 Menú, datos de configuración, mapa y enlaces de WhatsApp
js/catalog.js              Categorías, servicios, filtros y promociones
js/contact.js              Formulario de cotización por WhatsApp
assets/logo/favicon.svg    Icono vectorial del sitio
assets/logo/logo.svg       Logo horizontal completo
assets/icons/              Iconos PNG, apple-touch-icon y favicon.ico
assets/images/             Fotografías (JPG), ilustraciones SVG de respaldo y créditos
assets/images/social/      Imagen Open Graph para redes sociales
favicon.ico                Favicon clásico (16, 32 y 48 px)
site.webmanifest           Manifest PWA (iconos, colores y nombre)
browserconfig.xml          Icono para Windows / Edge
robots.txt                 Reglas para buscadores
sitemap.xml                Mapa del sitio
```

## ✨ Detalles técnicos incluidos
- Favicon en SVG, ICO y PNG (16, 32 y 48 px), más `apple-touch-icon` y máscara para PWA.
- Manifest instalable con iconos normales y `maskable`.
- Metadatos Open Graph y Twitter Card con imagen de vista previa 1200×630.
- Datos estructurados JSON-LD (`MovingCompany`) con dirección, horarios, redes y catálogo de servicios.
- `robots.txt`, `sitemap.xml`, canonical, `theme-color` y precarga de la imagen principal.
- Accesibilidad: enlace para saltar al contenido, textos alternativos, `aria-pressed` en filtros, menú con estado `aria-expanded` y aviso de estado del formulario.
- Aviso `noscript` y respaldo automático de imágenes del catálogo.
- **Nota sobre el favicon:** la vista previa integrada de algunos editores no muestra el icono en su pestaña. Compruébalo en Chrome/Edge; si la pestaña ya estaba abierta, ciérrala y vuelve a abrirla, porque el navegador cachea el favicon.

## ⚙️ Personalización
1. Abre `config/site-config.js` y actualiza el nombre del negocio, teléfono, WhatsApp, correo, dirección, horarios y redes sociales. Si cambias de ubicación, actualiza también `mapEmbedUrl` y `mapLink`.
2. Edita los arreglos `categories`, `products` y `promotions` para cambiar los servicios, descripciones y precios.
3. Ajusta los colores desde las variables CSS al inicio de `css/style.css`.

> Los mensajes de WhatsApp se configuran en `messages` dentro de `site-config.js`.

## 🌐 Antes de publicar
La plantilla usa datos de ejemplo. Sustitúyelos por los reales:

1. **Dominio:** reemplaza `https://transportemudanzasdelivery.pe/` en `index.html` (canonical, Open Graph, Twitter y JSON-LD), `robots.txt` y `sitemap.xml`. Si el sitio se publica en una subcarpeta, ajusta también `start_url` y `scope` en `site.webmanifest`.
2. **Teléfono, correo y redes:** actualízalos en `config/site-config.js`, en el enlace de WhatsApp del aviso `noscript` y en el bloque JSON-LD de `index.html`.
3. **Imagen para redes:** reemplaza `assets/images/social/og-image.jpg` manteniendo 1200×630 px y actualiza su URL absoluta en `index.html`.
4. **Datos estructurados:** si cambian dirección, horarios o precios, edita el bloque `application/ld+json` de `index.html`.
5. **Iconos:** si cambias el logo, regenera `assets/icons/` y `favicon.ico`, o edita los SVG de `assets/logo/`.
6. **Verificación:** abre la página sin conexión a internet para comprobar que las fotos locales cargan; solo la fuente Inter y el mapa requieren conexión.

## 🖼️ Cómo cambiar las imágenes

La plantilla ya incluye **fotografías reales** en `assets/images/` y también conserva las **ilustraciones SVG originales** como respaldo. No necesitas crear imágenes para que la página se vea completa.

Los créditos de las fotos están en `assets/images/CREDITS.md`. Todas provienen de Pexels y se usan bajo su licencia gratuita.

Si quieres usar tus propias fotos:

1. Consigue fotos propias o de bancos gratuitos como Unsplash o Pexels (revisa su licencia).
2. Guárdalas dentro de `assets/images/`:
   - `hero/` → foto principal (recomendado 1200×1000 px).
   - `about/` → foto de la empresa o almacén (1200×1000 px).
   - `categories/` → una por categoría (800×600 px).
   - `products/` → una por servicio (800×600 px).
   - `promotions/` → una por promoción (1000×750 px).
3. Actualiza las rutas:
   - En `config/site-config.js` cambia el campo `image` de cada categoría, servicio y promoción. Ejemplo:
     ```js
     image: 'assets/images/products/mi-foto-mudanza.jpg'
     ```
   - En `index.html` cambia las rutas de la foto principal y la de “Nosotros”: `assets/images/hero/hero.jpg` y `assets/images/about/local.jpg`.
4. Si una imagen no carga, el catálogo genera automáticamente una ilustración de respaldo.

**Logo vectorial:** el icono del sitio está en `assets/logo/favicon.svg` y el logo horizontal completo en `assets/logo/logo.svg`. Las ilustraciones SVG originales siguen disponibles en `assets/images/` (mismos nombres, extensión `.svg`). Para volver a usarlas, cambia las rutas `.jpg` por `.svg` en `config/site-config.js` e `index.html`.

**Consejo:** usa fotos con buena iluminación, horizontales y de al menos 1200 px de ancho para que se vean nítidas en pantallas grandes.

---
Diseñado por **Sumaq Code Studio**
