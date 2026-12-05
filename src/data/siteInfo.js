// Datos generales del restaurante. Cámbialos aquí y se actualizan en todo el sitio.

export const siteInfo = {
  name: "La Huerta",
  tagline: "Cocina Económica",
  description:
    "La Huerta es un restaurante que ofrece comida fresca, ingredientes naturales y platillos hechos en casa.",

  contact: {
    address: "Calle Mariano Abasolo 1143, Col. La Huerta, 63070",
    phone: "311 112 7771",
    phoneLink: "+523111127771",
    email: "contacto@lahuerta.com",
  },

  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.7784519596586!2d-104.91594268494035!3d21.51817460228154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8427372ced97bdc5%3A0x87d08684f8c739bf!2sLa%20Huerta%20Cocina%20Econ%C3%B3mica!5e0!3m2!1ses!2smx!4v1708469149634!5m2!1ses!2smx",

  social: [
    // wa.me + número con lada de país (52 = México), sin espacios ni signos
    { label: "WhatsApp", href: "https://wa.me/523111127771", icon: "fab fa-whatsapp" },
    { label: "Facebook", href: "https://www.facebook.com/share/1WkLpj5s5X/", icon: "fab fa-facebook-f" },
    { label: "Instagram", href: "https://www.instagram.com/lahuerta.cocina", icon: "fab fa-instagram" },
  ],

  // Zona horaria del restaurante (Tepic, Nayarit). Sirve para que el aviso
  // "Abierto / Cerrado" sea correcto aunque el visitante esté en otra ciudad.
  timeZone: "America/Mazatlan",

  // Horario en formato de 24 horas. El orden es lunes → domingo.
  // Para un día de descanso, usa: { day: "Domingo", closed: true }
  hours: [
    { day: "Lunes", open: "06:45", close: "16:00" },
    { day: "Martes", open: "07:00", close: "16:00" },
    { day: "Miércoles", open: "07:00", close: "16:00" },
    { day: "Jueves", open: "07:00", close: "16:00" },
    { day: "Viernes", open: "07:00", close: "16:00" },
    { day: "Sábado", open: "07:00", close: "13:00" },
    { day: "Domingo", open: "07:00", close: "13:00" },
  ],
};
