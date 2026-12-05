import { formatMinutesLeft, useOpenStatus } from "../../hooks/useOpenStatus.js";
import "./StatusNotice.css";

// Mensaje dentro del menú cuando todavía no abre, cuando abre en menos de 1 hora
// o cuando cierra en menos de 1 hora. Mientras está abierto (con tiempo) no muestra nada.
export default function StatusNotice({ hours, menuTitle }) {
  const status = useOpenStatus(hours);
  if (status.state === "open") return null;

  const menu = menuTitle.toLowerCase();
  const left = status.minutesLeft != null ? ` (en ${formatMinutesLeft(status.minutesLeft)})` : "";

  const messages = {
    opening: {
      icon: "fa-clock",
      title: "¡Abrimos pronto!",
      text: `El ${menu} abre hoy ${status.at}${left}.`,
    },
    closing: {
      icon: "fa-hourglass-half",
      title: "¡Cerramos pronto!",
      text: `El ${menu} cierra ${status.at}${left}. Aún estás a tiempo de pedir.`,
    },
    closed: {
      icon: "fa-moon",
      title: "Por ahora estamos cerrados.",
      text: status.detail
        ? `El ${menu} ${status.detail.charAt(0).toLowerCase()}${status.detail.slice(1)}${status.detail.endsWith(".") ? "" : "."} Puedes ver el menú mientras tanto.`
        : `Puedes ver el ${menu} mientras tanto.`,
    },
  };
  const message = messages[status.state];

  return (
    <div className={`status-notice status-notice-${status.state}`} role="status">
      <i className={`fas ${message.icon}`} aria-hidden="true"></i>
      <p>
        <strong>{message.title}</strong> {message.text}
      </p>
    </div>
  );
}
