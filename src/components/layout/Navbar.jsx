import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { siteInfo } from "../../data/siteInfo.js";
import logo from "../../assets/images/logo.svg";
import "./Navbar.css";

const links = [
  { to: "/", label: "Menú", icon: "fa-utensils" },
  { to: "/nosotros", label: "Nosotros", icon: "fa-seedling" },
  { to: "/contacto", label: "Contacto", icon: "fa-location-dot" },
];

// Barra de navegación de Nosotros y Contacto: logo, enlaces, WhatsApp y "Llamar".
// Al bajar la página se compacta y toma un fondo translúcido.
// En celular los enlaces se abren en un panel desde el botón de menú.
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const whatsapp = siteInfo.social.find((s) => s.label === "WhatsApp");
  const { phone, phoneLink } = siteInfo.contact;

  // Cerrar el panel al cambiar de página
  useEffect(() => setOpen(false), [pathname]);

  // Compactar al bajar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar con Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="container site-nav-inner">
        <Link className="site-nav-brand" to="/">
          <img src={logo} alt="" className="site-nav-logo" />
          <span className="site-nav-brand-text">
            <span className="site-nav-name">{siteInfo.name}</span>
            <span className="site-nav-tagline">{siteInfo.tagline}</span>
          </span>
        </Link>

        <nav id="site-nav-links" className="site-nav-links" aria-label="Principal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className="site-nav-link">
              <i className={`fas ${link.icon}`} aria-hidden="true"></i>
              {link.label}
            </NavLink>
          ))}

          <div className="site-nav-actions">
            {whatsapp && (
              <a
                className="site-nav-whatsapp"
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escríbenos por WhatsApp"
              >
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
                <span className="site-nav-whatsapp-text">WhatsApp</span>
              </a>
            )}
            <a className="site-nav-cta" href={`tel:${phoneLink}`} aria-label={`Llamar al ${phone}`}>
              <i className="fas fa-phone" aria-hidden="true"></i> Llamar
            </a>
          </div>
        </nav>

        <button
          type="button"
          className="site-nav-toggle"
          aria-controls="site-nav-links"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
