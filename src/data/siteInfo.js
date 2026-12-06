// Datos generales del restaurante. Cámbialos aquí y se actualizan en todo el sitio.

// WhatsApp: número con lada de país (52 = México), sin espacios ni signos.
// Se usa en el ícono de redes y en el botón "Pedir por WhatsApp" de cada platillo.
const whatsapp = "523334560634";

export const siteInfo = {
  name: "Casa Huerta",
  // Dirección pública del sitio (para la vista previa al compartir en WhatsApp/Facebook)
  url: "https://websitecraft.github.io/laHuerta/",
  tagline: "Cocina · Café · Tacos",
  description:
    "Casa Huerta es un restaurante que ofrece comida fresca, ingredientes naturales y platillos hechos en casa.",

  contact: {
    address: "Abasolo #1143, Fracc. Huerta Residencial, 63070 Tepic, Nay.",
    phone: "333 456 0634",
    phoneLink: "+523334560634",
    whatsapp,
    email: "contacto@lahuerta.com",
  },

  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.7784519596586!2d-104.91594268494035!3d21.51817460228154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8427372ced97bdc5%3A0x87d08684f8c739bf!2sLa%20Huerta%20Cocina%20Econ%C3%B3mica!5e0!3m2!1ses!2smx!4v1708469149634!5m2!1ses!2smx",

  social: [
    { label: "WhatsApp", href: `https://wa.me/${whatsapp}`, icon: "fab fa-whatsapp" },
    { label: "Facebook", href: "https://www.facebook.com/share/1WkLpj5s5X/", icon: "fab fa-facebook-f" },
    { label: "Instagram", href: "https://www.instagram.com/lahuerta.cocina", icon: "fab fa-instagram" },
  ],

  // Zona horaria del restaurante (Tepic, Nayarit). Sirve para que el aviso
  // "Abierto / Cerrado" sea correcto aunque el visitante esté en otra ciudad.
  timeZone: "America/Mazatlan",

  // Los horarios de cada menú (mañana y tarde/noche) están en src/data/menus.js
};
