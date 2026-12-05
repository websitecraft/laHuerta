import { normalize, slugify } from "./text.js";

// Texto del precio de un platillo:
// - con precio fijo:          "$85"
// - con precio por opción:    "Desde $85"
// - sin precio:               null
export function getPriceLabel(item) {
  if (item.price) return `$${item.price}`;

  const optionPrices = (item.options ?? [])
    .map((o) => (typeof o === "object" ? o.price : null))
    .filter(Boolean);

  if (optionPrices.length) return `Desde $${Math.min(...optionPrices)}`;
  return null;
}

export const hasChoices = (item) => Boolean(item.options?.length || item.extras);

// Convierte menuData en secciones listas para mostrar y aplica la búsqueda.
// Cada sección: { id, title, description, groups: [{ name, items }] }
// Las secciones y grupos sin resultados se omiten.
export function buildSections(menuData, query = "") {
  const q = normalize(query.trim());
  const matches = (item) =>
    !q || normalize(`${item.name} ${item.description ?? ""}`).includes(q);

  return menuData
    .map((category) => {
      const groups = (category.subcategories ?? [{ name: null, items: category.items }])
        .map((group) => ({ name: group.name, items: group.items.filter(matches) }))
        .filter((group) => group.items.length > 0);

      return {
        id: slugify(category.category),
        title: category.category,
        description: category.description,
        groups,
      };
    })
    .filter((section) => section.groups.length > 0);
}
