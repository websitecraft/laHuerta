import { siteInfo } from "../../data/siteInfo.js";
import OpenStatus from "../info/OpenStatus.jsx";
import logo from "../../assets/images/logo.jpg";
import portada from "../../assets/images/portada.jpg";
import "./StoreHeader.css";

// Encabezado: portada (con zoom lento), logo, nombre, dirección y botones de contacto y redes.
// Si se indica un menú, muestra junto al nombre si ese menú está abierto o cerrado.
export default function StoreHeader({ menu }) {
  const { address, phone, phoneLink } = siteInfo.contact;

  return (
    <header className="store-header">
      <div className="store-cover">
        <div className="store-cover-img" style={{ backgroundImage: `url(${portada})` }} />
      </div>

      <div className="container store-info">
        <img className="store-logo" src={logo} alt={`Logo de ${siteInfo.name}`} />

        <div className="store-text">
          <div className="store-title">
            <h1 className="store-name">{siteInfo.name}</h1>
            {menu && <OpenStatus hours={menu.hours} title={`Horario · ${menu.name}`} />}
          </div>
          <p className="store-tagline">{siteInfo.tagline}</p>
          <p className="store-address">
            <i className="fas fa-location-dot"></i> {address}
          </p>
        </div>

        <div className="store-actions">
          <a className="store-pill" href={`tel:${phoneLink}`}>
            <i className="fas fa-phone"></i> {phone}
          </a>
          {siteInfo.social.map((s) => (
            <a
              key={s.label}
              className="store-pill store-pill-icon"
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
            >
              <i className={s.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
