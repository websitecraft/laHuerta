import { Link } from "react-router-dom";

import { imageSrc } from "../../utils/image.js";
import { OpenStatusBadge } from "../info/OpenStatus.jsx";
import "./MenuOptionCard.css";

// Tarjeta grande para elegir un menú (Mañana o Tarde / Noche).
export default function MenuOptionCard({ menu }) {
  const comingSoon = menu.categories.length === 0;

  return (
    <Link to={`/${menu.id}`} className="menu-option">
      <span className="menu-option-img" style={{ backgroundImage: `url(${imageSrc(menu.image, 800)})` }}>
        {comingSoon && <span className="menu-option-soon">Muy pronto</span>}
      </span>

      <span className="menu-option-body">
        <span className="menu-option-name">{menu.name}</span>
        <span className="menu-option-desc">{menu.description}</span>
        <OpenStatusBadge hours={menu.hours} />
        <span className="menu-option-cta">
          Ver menú <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </span>
      </span>
    </Link>
  );
}
