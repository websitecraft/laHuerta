import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { siteInfo } from "../../data/siteInfo.js";
import "./Navbar.css";

const links = [
  { to: "/", label: "Menú" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  // Menú desplegable en celular
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="navbar navbar-expand-lg bg-white fixed-top border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-semibold" to="/" onClick={close}>
          {siteInfo.name}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNavbar"
          aria-expanded={open}
          aria-label="Abrir menú de navegación"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse justify-content-end ${open ? "show" : ""}`}
          id="mainNavbar"
        >
          <ul className="navbar-nav gap-3">
            {links.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink className="nav-link" to={link.to} end onClick={close}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
