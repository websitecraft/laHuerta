# La Huerta

Sitio web del restaurante La Huerta, hecho con React y Vite.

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
│   │                        MenuSection, ProductCard, ProductDetail
│   ├── contact/             ContactForm
│   └── info/                OpenStatus (abierto/cerrado), HoursTable (horario)
├── pages/                   una carpeta por página, con su JSX y su CSS
│   ├── Home/  Menu/  Product/  About/  Contact/  NotFound/
├── assets/images/           logo y foto de portada
├── data/
│   ├── menus.js             los dos menús (mañana y tarde/noche): nombre, foto y horario
│   ├── menuManana.js        platillos del menú de la mañana
│   ├── menuNoche.js         platillos del menú de la tarde/noche (vacío = "Muy pronto")
│   └── siteInfo.js          nombre, dirección, teléfono, correo, mapa y redes
├── hooks/useOpenStatus.js   abierto/cerrado de un horario, actualizado cada minuto
├── styles/global.css        reset, tipografía y espacio común de las páginas
└── utils/
    ├── text.js              normalize y slugify (quitar acentos, crear ids)
    ├── menu.js              precios, búsqueda, secciones y direcciones de platillos
    └── hours.js             calcula si está abierto según el horario y la zona horaria
```

- Para cambiar platillos o precios: `src/data/menuManana.js` o `src/data/menuNoche.js`.
  Cada platillo tiene su página, ej. `/manana/entradas/queso-fundido`.
- Para cambiar el horario de un menú: `src/data/menus.js`.
- Para cambiar teléfono, correo, dirección o redes sociales: `src/data/siteInfo.js`.
- Para cambiar el logo o la portada: reemplaza los archivos en `src/assets/images/` con el mismo nombre.

## Publicar

El sitio se publica solo en https://websitecraft.github.io/laHuerta/ cada vez que
se sube algo a la rama `main` (ver `.github/workflows/deploy.yml`). El avance se
ve en la pestaña **Actions** del repositorio; tarda uno o dos minutos.

Configuración necesaria (una sola vez): en GitHub, **Settings → Pages → Source:
GitHub Actions**.

Detalles:

- El sitio vive en `/laHuerta/`, por eso `vite.config.js` tiene `base: "/laHuerta/"`.
  Si algún día usas un dominio propio, cámbialo a `"/"`.
- GitHub Pages no conoce las rutas de React. Para que recargar `/laHuerta/contacto`
  funcione, `npm run build` copia `index.html` como `404.html`.
