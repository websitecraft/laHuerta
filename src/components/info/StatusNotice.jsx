import { formatMinutesLeft, useOpenStatus } from "../../hooks/useOpenStatus.js";
import "./StatusNotice.css";

// Mensaje dentro del menú según el horario del local:
//   - cerrado: cuándo abre (en positivo, invitando a ver el menú)
//   - abre en menos de 1 hora / cierra en menos de 1 hora
// Mientras está abierto (con tiempo) no muestra nada.
// El menú siempre se puede consultar; lo que abre y cierra es el local.
export default function StatusNotice({ hours }) {
  const status = useOpenStatus(hours);
  if (status.state === "open") return null;

  const message = getMessage(status);
  if (!message) return null;

  return (
    <div className={`status-notice status-notice-${status.state}`} role="status">
      <i className="fas fa-utensils" aria-hidden="true"></i>
      <h2>{message.title}</h2>
      <p>{message.text}</p>
    </div>
  );
}

function getMessage(status) {
  const left = status.minutesLeft != null ? ` (en ${formatMinutesLeft(status.minutesLeft)})` : "";

  if (status.state === "opening") {
    return {
      title: "¡Abrimos pronto!",
      text: `El local abre hoy ${status.at}${left}. Ve eligiendo tu antojo.`,
    };
  }

  if (status.state === "closing") {
    return {
      title: "¡Cerramos pronto!",
      text: `El local cierra ${status.at}${left}. Aún estás a tiempo de pedir.`,
    };
  }

  // Cerrado: decir cuándo lo esperamos ("a. m." / "p. m." ya terminan en punto)
  if (!status.when) return null;

  if (status.when === "hoy") {
    return {
      title: `Hoy abrimos ${status.at}`,
      text: "Mientras tanto, échale un ojo al menú y elige tu antojo.",
    };
  }

  return {
    title: `¡Te esperamos ${status.when}!`,
    text: `El local abre ${status.when} ${status.at} Mientras tanto, échale un ojo al menú.`,
  };
}
