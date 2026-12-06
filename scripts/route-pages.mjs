// Se ejecuta después de "vite build" (ver package.json).
//
// GitHub Pages solo conoce archivos: si alguien abre directo /laHuerta/manana,
// no existe ese archivo y responde con 404.html (el sitio carga, pero con código 404,
// así que Google no indexa la página y WhatsApp/Facebook no muestran la vista previa).
//
// Este script crea dist/<dirección>/index.html para cada página del sitio
// (inicio, menús, contacto, nosotros y cada platillo), con su propio título,
// descripción e imagen para la vista previa al compartir el enlace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { menuManana } from "../src/data/menuManana.js";
import { menuNoche } from "../src/data/menuNoche.js";
import { siteInfo } from "../src/data/siteInfo.js";
import { productPath } from "../src/utils/menu.js";
import { slugify } from "../src/utils/text.js";
import { imageSrc } from "../src/utils/image.js";
import { pageTitle } from "../src/utils/pageTitle.js";

const DIST = "dist";
const template = readFileSync(join(DIST, "index.html"), "utf8");
const defaultImage = `${siteInfo.url}og.jpg`;

// Mismos id y títulos que src/data/menus.js
// (ese archivo importa una imagen .jpg y no se puede leer desde aquí).
const menus = [
  { id: "manana", title: "Menú de la mañana", description: "Desayunos y platillos caseros", categories: menuManana },
  { id: "noche", title: "Menú de la tarde y noche", description: "Tacos, bebidas y cafés", categories: menuNoche },
];

const pages = [
  { path: "/contacto", title: "Contacto", description: `Dirección, teléfono y horario de ${siteInfo.name}: ${siteInfo.contact.address}.` },
  { path: "/nosotros", title: "Nosotros", description: siteInfo.description },
];

for (const menu of menus) {
  pages.push({
    path: `/${menu.id}`,
    title: menu.title,
    description: `${menu.description} en ${siteInfo.name}, cocina, café y tacos en Tepic. Consulta precios y horario.`,
  });

  for (const category of menu.categories) {
    const categoryId = slugify(category.category);
    const items = (category.subcategories ?? [{ items: category.items }]).flatMap((g) => g.items);
    for (const item of items) {
      pages.push({
        path: productPath(menu.id, categoryId, item),
        title: item.name,
        description: [item.description, `${category.category} · ${menu.title}`].filter(Boolean).join(" — "),
        image: item.image ? imageSrc(item.image, 1200) : null,
      });
    }
  }
}

const escape = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Reemplaza el content="" de una etiqueta <meta> (por name o property)
const setMeta = (html, key, value) => {
  const re = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`Falta <meta ${key}> en index.html`);
  return html.replace(re, `$1${escape(value)}$2`);
};

const seen = new Set();
for (const page of pages) {
  if (seen.has(page.path)) {
    console.warn(`⚠ Dirección repetida (dos platillos con el mismo nombre en una categoría): ${page.path}`);
    continue;
  }
  seen.add(page.path);

  const title = pageTitle(page.title);
  const url = siteInfo.url + page.path.slice(1);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`);
  html = setMeta(html, "description", page.description);
  html = setMeta(html, "og:title", title);
  html = setMeta(html, "og:description", page.description);
  html = setMeta(html, "og:url", url);
  if (page.image) {
    html = setMeta(html, "og:image", page.image);
    // la foto del platillo no mide 1200x630: quitar las medidas de la imagen por defecto
    html = html.replace(/\s*<meta property="og:image:(width|height)" content="[^"]*" \/>/g, "");
  } else {
    html = setMeta(html, "og:image", defaultImage);
  }

  const file = join(DIST, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

console.log(`✓ ${seen.size} páginas creadas (además del inicio y 404.html)`);
