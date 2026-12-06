# Casa Huerta

Sitio web del restaurante Casa Huerta (cocina · café · tacos), hecho con React y Vite.

## Comandos

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor de desarrollo en http://localhost:5173/laHuerta/
npm run build    # generar la versión para publicar en dist/
npm run preview  # ver la versión de dist/ antes de publicarla
```

Requiere Node.js 20 o más reciente.

## Estructura

```
src/
├── main.jsx                 punto de entrada (carga Bootstrap, íconos y CSS global)
├── App.jsx                  rutas: / (elegir menú), /manana, /noche, /:menu/:categoria/:platillo,
│                            /nosotros, /contacto
├── components/              piezas reutilizables, cada una con su CSS
│   ├── layout/              Layout, Navbar, Footer (aparecen en todas las páginas)
│   ├── menu/                StoreHeader, MenuOptionCard, MenuSwitch, SearchBar, CategoryTabs,
│   │                        MenuSection, ProductCard, ProductDetail, FeaturedCarousel
│   │                        ("Lo más pedido"), TagBadges (etiquetas), WhatsAppOrderButton
│   ├── contact/             ContactForm
│   └── info/                OpenStatus (abierto/cerrado), HoursTable (horario),
│                            StatusNotice (mensaje de "abrimos/cerramos pronto")
├── pages/                   una carpeta por página, con su JSX y su CSS
│   ├── Home/  Menu/  Product/  About/  Contact/  NotFound/
├── assets/images/           logo (logo.svg), logo anterior (logo-anterior.jpg, sin usar) y portada
├── data/
│   ├── menus.js             los dos menús (mañana y tarde/noche): nombre, foto y horario
│   ├── menuManana.js        platillos del menú de la mañana (menú impreso vigente)
│   ├── menuNoche.js         platillos del menú de la tarde/noche (menú impreso vigente)
│   ├── menuMananaBorrador.js  versión anterior del menú de la mañana (no se usa)
│   ├── menuNocheBorrador.js   versión anterior del menú de la noche (no se usa)
│   └── siteInfo.js          nombre, dirección, teléfono, correo, mapa y redes
├── hooks/
│   ├── useOpenStatus.js     abierto/cerrado de un horario, actualizado cada minuto
│   ├── usePageTitle.js      título de la pestaña de cada página
│   ├── useBodyTheme.js      pone el estilo del menú (claro u oscuro) en la página
│   └── useReveal.js         hace aparecer elementos con animación al hacer scroll
├── styles/
│   ├── global.css           reset, tipografía y espacio común de las páginas
│   ├── themes.css           colores de cada menú: mañana (claro) y noche (oscuro)
│   └── animations.css       animaciones comunes (y su versión sin movimiento)
└── utils/
    ├── text.js              normalize y slugify (quitar acentos, crear ids)
    ├── menu.js              precios, búsqueda, secciones y direcciones de platillos
    ├── hours.js             calcula si está abierto según el horario y la zona horaria
    ├── image.js             pide las fotos de Unsplash al tamaño en que se muestran
    ├── tags.js              etiquetas de platillos (Popular, Nuevo, Picante, Vegetariano)
    └── pageTitle.js         formato del título de las páginas
public/
├── favicon.png              ícono de la pestaña
└── og.jpg                   imagen al compartir el enlace (1200×630)
scripts/route-pages.mjs      crea una página por dirección al compilar (ver "Publicar")
```

- Para cambiar platillos o precios: `src/data/menuManana.js` o `src/data/menuNoche.js`.
  Cada platillo tiene su página, ej. `/manana/entradas/queso-fundido`.
- Para marcar un platillo, agrégale `tags`, ej. `tags: ["popular", "picante"]`.
  Opciones: `popular`, `nuevo`, `picante`, `vegetariano`. Los `popular` con foto
  salen en el carrusel "Lo más pedido". (Por ahora las etiquetas son de ejemplo.)
- Para cambiar los colores de un menú: `src/styles/themes.css`.
- Para cambiar el horario de un menú: `src/data/menus.js`.
- Para cambiar teléfono, correo, dirección o redes sociales: `src/data/siteInfo.js`.
- Para cambiar el logo o la portada: reemplaza los archivos en `src/assets/images/` con el mismo nombre.
  Si cambias la portada, actualiza también `public/og.jpg` (la imagen al compartir el enlace).
- Las fotos de los platillos son de prueba (de internet) hasta tener fotos propias.

## Publicar

El sitio se publica solo en https://websitecraft.github.io/laHuerta/ cada vez que
se sube algo a la rama `main` (ver `.github/workflows/deploy.yml`). El avance se
ve en la pestaña **Actions** del repositorio; tarda uno o dos minutos.

Configuración necesaria (una sola vez): en GitHub, **Settings → Pages → Source:
GitHub Actions**.

Detalles:

- El sitio vive en `/laHuerta/`, por eso `vite.config.js` tiene `base: "/laHuerta/"`.
  Si algún día usas un dominio propio, cámbialo a `"/"`.
- GitHub Pages no conoce las rutas de React. Al compilar, `scripts/route-pages.mjs`
  crea `dist/<dirección>/index.html` para cada página (menús, contacto, nosotros y
  cada platillo), con su título y su vista previa para WhatsApp/Facebook. Así esas
  direcciones responden bien (código 200) y Google las puede indexar.
- Para cualquier otra dirección, `npm run build` copia `index.html` como `404.html`.
