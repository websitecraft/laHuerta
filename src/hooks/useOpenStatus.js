import { useEffect, useState } from "react";

import { getOpenStatus } from "../utils/hours.js";

// Estado "Abierto / Cerrado" de un horario, actualizado cada minuto.
// Devuelve { isOpen, soon, label, detail, state }, donde state es
// "open" | "closing" (cierra en menos de 30 min) | "closed".
export function useOpenStatus(hours) {
  const [status, setStatus] = useState(() => getOpenStatus(hours));

  useEffect(() => {
    setStatus(getOpenStatus(hours));
    const timer = setInterval(() => setStatus(getOpenStatus(hours)), 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  const state = status.isOpen ? (status.soon ? "closing" : "open") : "closed";
  const label = status.isOpen && status.soon ? "Cierra pronto" : status.label;
  return { ...status, label, state };
}
