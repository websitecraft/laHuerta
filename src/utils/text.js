// "Café de Olla" -> "cafe de olla" (sin acentos ni mayúsculas, para comparar textos)
export const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

// "De la Milpa" -> "de-la-milpa" (para usar como id en la página)
export const slugify = (text) =>
  normalize(text)
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
