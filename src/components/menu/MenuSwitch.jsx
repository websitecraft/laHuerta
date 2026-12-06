import { NavLink } from "react-router-dom";

import { menus } from "../../data/menus.js";
import "./MenuSwitch.css";

// Selector para cambiar entre el menú de la mañana y el de la tarde / noche.
// La píldora de color se desliza hasta el menú elegido.
export default function MenuSwitch({ activeId }) {
  const activeIndex = Math.max(0, menus.findIndex((m) => m.id === activeId));

  return (
    <nav
      className="menu-switch"
      aria-label="Elegir menú"
      style={{ "--count": menus.length, "--active": activeIndex }}
    >
      <span className="menu-switch-pill" aria-hidden="true"></span>
      {menus.map((m) => (
        <NavLink key={m.id} to={`/${m.id}`} className="menu-switch-option">
          {m.icon && <i className={`fas ${m.icon}`} aria-hidden="true"></i>}
          {m.name}
        </NavLink>
      ))}
    </nav>
  );
}
