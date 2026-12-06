import { siteInfo } from "../data/siteInfo.js";

// Título de la pestaña: "Guacamole · La Huerta" o, sin título, "La Huerta · Cocina Económica".
// También lo usa scripts/route-pages.mjs al generar las páginas de cada dirección.
export const pageTitle = (title) =>
  title ? `${title} · ${siteInfo.name}` : `${siteInfo.name} · ${siteInfo.tagline}`;
