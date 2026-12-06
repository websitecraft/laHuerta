// Etiquetas que se pueden poner a un platillo en los datos del menú:
//   { name: "Guacamole", tags: ["popular", "vegetariano"], ... }
// Los platillos con "popular" aparecen en el carrusel "Lo más pedido".
export const TAGS = {
  popular: { label: "Popular", icon: "🔥" },
  nuevo: { label: "Nuevo", icon: "✨" },
  picante: { label: "Picante", icon: "🌶️" },
  vegetariano: { label: "Vegetariano", icon: "🌱" },
};

// Solo las etiquetas conocidas, en el orden de TAGS
export const getTags = (item) => Object.keys(TAGS).filter((id) => item.tags?.includes(id));

// Platillos marcados como "popular" que tienen foto (para el carrusel)
export function getPopularItems(categories, limit = 8) {
  const result = [];
  for (const category of categories) {
    const items = (category.subcategories ?? [{ items: category.items }]).flatMap((g) => g.items);
    for (const item of items) {
      if (item.tags?.includes("popular") && item.image) result.push({ item, category });
    }
  }
  return result.slice(0, limit);
}
