# La Huerta

Sitio web del restaurante La Huerta, hecho con React y Vite.

## Comandos

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # generar la versión para publicar en dist/
npm run preview  # ver la versión de dist/ antes de publicarla
```

Requiere Node.js 20 o más reciente.

## Estructura

```
src/
├── main.jsx                 punto de entrada (carga Bootstrap, íconos y CSS global)
├── App.jsx                  rutas: / (menú), /nosotros, /contacto
├── components/              piezas reutilizables, cada una con su CSS
│   ├── layout/              Layout, Navbar, Footer (aparecen en todas las páginas)
│   ├── menu/                StoreHeader, SearchBar, CategoryTabs, MenuSection,
│   │                        ProductCard, ProductModal
│   ├── contact/             ContactForm
│   └── info/                OpenStatus (abierto/cerrado), HoursTable (horario)
├── pages/                   una carpeta por página, con su JSX y su CSS
│   ├── Menu/  About/  Contact/  NotFound/
├── assets/images/           logo y foto de portada
├── data/
│   ├── menuData.js          platillos, precios e imágenes del menú
│   └── siteInfo.js          nombre, dirección, teléfono, correo, mapa, redes y horario
├── styles/global.css        reset, tipografía y espacio común de las páginas
└── utils/
    ├── text.js              normalize y slugify (quitar acentos, crear ids)
    ├── menu.js              precios ("Desde $85"), búsqueda y armado de secciones
    └── hours.js             calcula si está abierto según el horario y la zona horaria
```

- Para cambiar platillos o precios: `src/data/menuData.js`.
- Para cambiar teléfono, correo, dirección, redes sociales u horario: `src/data/siteInfo.js`.
- Para cambiar el logo o la portada: reemplaza los archivos en `src/assets/images/` con el mismo nombre.

## Publicar

El sitio usa rutas como `/nosotros` y `/contacto`. El hosting debe responder con
`index.html` en cualquier ruta (en Netlify y Vercel se configura con una regla
de "rewrite"); si no, al recargar `/contacto` aparecerá un error 404.
