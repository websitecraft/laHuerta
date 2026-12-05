import { siteInfo } from "../data/siteInfo.js";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SOON_MINUTES = 30; // "Cierra pronto" / "Abre pronto"

// "07:00" -> 420 (minutos desde la medianoche)
const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

// "16:00" -> "4:00 p. m."
export function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h < 12 ? "a. m." : "p. m.";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

// Día (0 = lunes … 6 = domingo) y minuto actuales en la zona horaria del restaurante
export function nowInRestaurant(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: siteInfo.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    dayIndex: WEEKDAYS.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

// Estado actual según un horario (lista de lunes a domingo):
// { isOpen, soon, label, detail }
//   label:  "Abierto" | "Cerrado"
//   detail: "Cierra a las 4:00 p. m." | "Abre mañana a las 7:00 a. m." ...
export function getOpenStatus(hours, date = new Date()) {
  const { dayIndex, minutes } = nowInRestaurant(date);
  const today = hours[dayIndex];

  if (!today.closed) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);

    if (minutes >= open && minutes < close) {
      return {
        isOpen: true,
        soon: close - minutes <= SOON_MINUTES,
        label: "Abierto",
        detail: `Cierra a las ${formatTime(today.close)}`,
      };
    }

    if (minutes < open) {
      return {
        isOpen: false,
        soon: open - minutes <= SOON_MINUTES,
        label: "Cerrado",
        detail: `Abre hoy a las ${formatTime(today.open)}`,
      };
    }
  }

  // Buscar el siguiente día con servicio
  for (let i = 1; i <= 7; i++) {
    const next = hours[(dayIndex + i) % 7];
    if (next.closed) continue;
    const when = i === 1 ? "mañana" : `el ${next.day.toLowerCase()}`;
    return {
      isOpen: false,
      soon: false,
      label: "Cerrado",
      detail: `Abre ${when} a las ${formatTime(next.open)}`,
    };
  }

  return { isOpen: false, soon: false, label: "Cerrado", detail: "" };
}
