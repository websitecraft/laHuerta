import { siteInfo } from "../../data/siteInfo.js";
import { formatTime, nowInRestaurant } from "../../utils/hours.js";
import "./HoursTable.css";

// Horario de la semana; el día de hoy aparece resaltado.
export default function HoursTable() {
  const { dayIndex } = nowInRestaurant();

  return (
    <table className="hours-table">
      <caption>Horario</caption>
      <tbody>
        {siteInfo.hours.map((h, i) => (
          <tr key={h.day} className={i === dayIndex ? "today" : undefined}>
            <th scope="row">{h.day}</th>
            <td>{h.closed ? "Cerrado" : `${formatTime(h.open)} – ${formatTime(h.close)}`}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
