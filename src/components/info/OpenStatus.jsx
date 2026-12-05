import { useEffect, useRef, useState } from "react";

import { getOpenStatus } from "../../utils/hours.js";
import HoursTable from "./HoursTable.jsx";
import "./OpenStatus.css";

// Aviso "Abierto / Cerrado" según el horario. Al tocarlo muestra el horario completo.
export default function OpenStatus() {
  const [status, setStatus] = useState(() => getOpenStatus());
  const [showHours, setShowHours] = useState(false);
  const wrapperRef = useRef(null);

  // Recalcular cada minuto
  useEffect(() => {
    const timer = setInterval(() => setStatus(getOpenStatus()), 60_000);
    return () => clearInterval(timer);
  }, []);

  // Cerrar el horario al tocar fuera o con Esc
  useEffect(() => {
    if (!showHours) return;
    const onClick = (e) => {
      if (!wrapperRef.current.contains(e.target)) setShowHours(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setShowHours(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [showHours]);

  const state = status.isOpen ? (status.soon ? "closing" : "open") : "closed";

  return (
    <div className="open-status-wrapper" ref={wrapperRef}>
      <button
        type="button"
        className={`open-status open-status-${state}`}
        aria-expanded={showHours}
        onClick={() => setShowHours(!showHours)}
      >
        <span className="open-status-dot" aria-hidden="true"></span>
        <strong>{status.isOpen && status.soon ? "Cierra pronto" : status.label}</strong>
        {status.detail && <span className="open-status-detail">· {status.detail}</span>}
        <i className={`fas fa-chevron-${showHours ? "up" : "down"}`} aria-hidden="true"></i>
      </button>

      {showHours && (
        <div className="open-status-popover">
          <HoursTable />
        </div>
      )}
    </div>
  );
}
