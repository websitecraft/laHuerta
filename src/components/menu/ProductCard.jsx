import { useState } from "react";

import { getPriceLabel, hasChoices } from "../../utils/menu.js";
import "./ProductCard.css";

// Tarjeta de un platillo. Al tocarla se abre el detalle.
export default function ProductCard({ item, onSelect }) {
  const [showImage, setShowImage] = useState(Boolean(item.image));
  const price = getPriceLabel(item);

  return (
    <button type="button" className="product-card" onClick={() => onSelect(item)}>
      <span className="product-card-info">
        <span className="product-card-name">{item.name}</span>
        {item.description && <span className="product-card-desc">{item.description}</span>}

        <span className="product-card-footer">
          {price && <span className="product-card-price">{price}</span>}
          {hasChoices(item) && <span className="product-card-tag">Opciones</span>}
        </span>
      </span>

      {showImage && (
        <img
          className="product-card-img"
          src={item.image}
          alt=""
          loading="lazy"
          onError={() => setShowImage(false)}
        />
      )}
    </button>
  );
}
