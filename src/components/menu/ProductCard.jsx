import { useState } from "react";
import { Link } from "react-router-dom";

import { useReveal } from "../../hooks/useReveal.js";
import { imageSrc } from "../../utils/image.js";
import { getPriceLabel, hasChoices, productPath } from "../../utils/menu.js";
import TagBadges from "./TagBadges.jsx";
import "./ProductCard.css";

// Tarjeta de un platillo. Al tocarla se abre su página.
// index: posición en la lista (escalona la animación de aparición de cada fila).
export default function ProductCard({ item, menuId, categoryId, index = 0 }) {
  const [showImage, setShowImage] = useState(Boolean(item.image));
  const revealRef = useReveal();
  const price = getPriceLabel(item);

  return (
    <Link
      ref={revealRef}
      to={productPath(menuId, categoryId, item)}
      className="product-card reveal"
      style={{ "--reveal-delay": `${(index % 3) * 80}ms` }}
    >
      <span className="product-card-info">
        <TagBadges item={item} className="product-card-tags" />
        <span className="product-card-name">{item.name}</span>
        {item.description && <span className="product-card-desc">{item.description}</span>}

        <span className="product-card-footer">
          {price && <span className="product-card-price">{price}</span>}
          {hasChoices(item) && <span className="product-card-tag">Opciones</span>}
        </span>
      </span>

      {showImage && (
        <span className="product-card-media">
          <img
            className="product-card-img"
            src={imageSrc(item.image, 240)}
            alt={item.name}
            loading="lazy"
            onError={() => setShowImage(false)}
          />
        </span>
      )}
    </Link>
  );
}
