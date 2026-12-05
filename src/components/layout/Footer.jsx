import { NavLink } from "react-router-dom";

import { siteInfo } from "../../data/siteInfo.js";
import "./Footer.css";

const links = [
  { to: "/", label: "Menú" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label="Páginas del sitio">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="social-icons">
        {siteInfo.social.map((s) => (
          <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
            <i className={s.icon}></i>
          </a>
        ))}
      </div>

      <div className="footer-copy">© {new Date().getFullYear()} {siteInfo.name}</div>
    </footer>
  );
}
