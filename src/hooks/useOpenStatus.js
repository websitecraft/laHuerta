import { useEffect, useState } from "react";

import { getOpenStatus } from "../utils/hours.js";

// Estado "Abierto / Cerrado" de un horario, actualizado cada minuto.
// Devuelve { isOpen, soon, label, detail, at, minutesLeft, state }, donde state es:
//   "open"    abierto (verde)
//   "closing" cierra en menos de 1 hora (amarillo)
//   "opening" abre en menos de 1 hora (amarillo)
//   "closed"  cerrado (rojo)
export function useOpenStatus(hours) {
  const [status, setStatus] = useState(() => getOpenStatus(hours));

  useEffect(() => {
    setStatus(getOpenStatus(hours));
    const timer = setInterval(() => setStatus(getOpenStatus(hours)), 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  let state = status.isOpen ? "open" : "closed";
  let label = status.label;
  if (status.soon) {
    state = status.isOpen ? "closing" : "opening";
    label = status.isOpen ? "Cierra pronto" : "Abre pronto";
  }
  return { ...status, label, state };
}

// 45 -> "45 min", 60 -> "1 hora"
export function formatMinutesLeft(minutes) {
  if (minutes >= 60) return "1 hora";
  return `${Math.max(minutes, 1)} min`;
}
