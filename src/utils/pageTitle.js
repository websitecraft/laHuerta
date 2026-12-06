import { siteInfo } from "../data/siteInfo.js";

// Título de la pestaña: "Capuchino · Casa Huerta" o, sin título, "Casa Huerta — Cocina · Café · Tacos".
// También lo usa scripts/route-pages.mjs al generar las páginas de cada dirección.
export const pageTitle = (title) =>
  title ? `${title} · ${siteInfo.name}` : `${siteInfo.name} — ${siteInfo.tagline}`;
