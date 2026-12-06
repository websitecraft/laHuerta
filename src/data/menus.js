// Los dos menús del restaurante, cada uno con su horario.
// El aviso "Abierto / Cerrado" de cada menú usa su propio horario.
//
// Horario en formato de 24 horas, en orden de lunes a domingo.
// Para un día de descanso, usa: { day: "Martes", closed: true }

import { menuManana } from "./menuManana.js";
import { menuNoche } from "./menuNoche.js";
import portada from "../assets/images/portada.jpg";

export const menus = [
  {
    id: "manana", // aparece en la dirección: /manana
    name: "Mañana",
    icon: "fa-sun", // ícono del selector de menú (Font Awesome)
    title: "Menú de la mañana",
    description: "Desayunos y platillos caseros",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666", // foto de prueba
    categories: menuManana,
    hours: [
      { day: "Lunes", open: "06:45", close: "16:00" },
      { day: "Martes", open: "07:00", close: "16:00" },
      { day: "Miércoles", open: "07:00", close: "16:00" },
      { day: "Jueves", open: "07:00", close: "16:00" },
      { day: "Viernes", open: "07:00", close: "16:00" },
      { day: "Sábado", open: "07:00", close: "13:00" },
      { day: "Domingo", open: "07:00", close: "13:00" },
    ],
  },
  {
    id: "noche", // aparece en la dirección: /noche
    name: "Tarde / Noche",
    icon: "fa-moon",
    title: "Menú de la tarde y noche",
    description: "Tacos, bebidas y cafés",
    image: portada,
    categories: menuNoche,
    hours: [
      { day: "Lunes", open: "17:00", close: "23:00" },
      { day: "Martes", closed: true },
      { day: "Miércoles", open: "17:00", close: "23:00" },
      { day: "Jueves", open: "17:00", close: "23:00" },
      { day: "Viernes", open: "17:00", close: "23:00" },
      { day: "Sábado", open: "17:00", close: "23:00" },
      { day: "Domingo", open: "17:00", close: "23:00" },
    ],
  },
];

export const findMenu = (id) => menus.find((m) => m.id === id);
