import { formatMinutesLeft, useOpenStatus } from "../../hooks/useOpenStatus.js";
import "./StatusNotice.css";

// Mensaje dentro del menú cuando falta menos de 1 hora para abrir o para cerrar.
// En otro momento no muestra nada (el aviso del encabezado ya dice Abierto / Cerrado).
export default function StatusNotice({ hours, menuTitle }) {
  const status = useOpenStatus(hours);
  if (status.state !== "opening" && status.state !== "closing") return null;

  const opening = status.state === "opening";
  const left = formatMinutesLeft(status.minutesLeft);

  return (
    <div className={`status-notice status-notice-${status.state}`} role="status">
      <i className={`fas ${opening ? "fa-clock" : "fa-hourglass-half"}`} aria-hidden="true"></i>
      <p>
        <strong>{opening ? "¡Abrimos pronto!" : "¡Cerramos pronto!"}</strong>{" "}
        {opening
          ? `El ${menuTitle.toLowerCase()} abre hoy ${status.at} (en ${left}).`
          : `El ${menuTitle.toLowerCase()} cierra ${status.at} (en ${left}). Aún estás a tiempo de pedir.`}
      </p>
    </div>
  );
}
