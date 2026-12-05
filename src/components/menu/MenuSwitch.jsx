import { NavLink } from "react-router-dom";

import { menus } from "../../data/menus.js";
import "./MenuSwitch.css";

// Selector para cambiar entre el menú de la mañana y el de la tarde / noche.
export default function MenuSwitch() {
  return (
    <nav className="menu-switch" aria-label="Elegir menú">
      {menus.map((m) => (
        <NavLink key={m.id} to={`/${m.id}`} className="menu-switch-option">
          {m.name}
        </NavLink>
      ))}
    </nav>
  );
}
