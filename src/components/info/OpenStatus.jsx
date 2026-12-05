import { useEffect, useRef, useState } from "react";

import { useOpenStatus } from "../../hooks/useOpenStatus.js";
import HoursTable from "./HoursTable.jsx";
import "./OpenStatus.css";

// Aviso "Abierto / Cerrado" según un horario. Al tocarlo muestra el horario completo.
// title: título de la tabla de horario (ej. "Horario · Mañana")
export default function OpenStatus({ hours, title }) {
  const status = useOpenStatus(hours);
  const [showHours, setShowHours] = useState(false);
  const wrapperRef = useRef(null);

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

  return (
    <div className="open-status-wrapper" ref={wrapperRef}>
      <button
        type="button"
        className={`open-status open-status-${status.state}`}
        aria-expanded={showHours}
        onClick={() => setShowHours(!showHours)}
      >
        <StatusText status={status} />
        <i className={`fas fa-chevron-${showHours ? "up" : "down"}`} aria-hidden="true"></i>
      </button>

      {showHours && (
        <div className="open-status-popover">
          <HoursTable hours={hours} title={title} />
        </div>
      )}
    </div>
  );
}

// Versión sin botón (para usarla dentro de un enlace, como en las tarjetas de menú)
export function OpenStatusBadge({ hours }) {
  const status = useOpenStatus(hours);
  return (
    <span className={`open-status open-status-${status.state}`}>
      <StatusText status={status} />
    </span>
  );
}

function StatusText({ status }) {
  return (
    <>
      <span className="open-status-dot" aria-hidden="true"></span>
      <strong>{status.label}</strong>
      {status.detail && <span className="open-status-detail">· {status.detail}</span>}
    </>
  );
}
