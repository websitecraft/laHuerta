import { useState } from "react";
import { Link } from "react-router-dom";

import { getPriceLabel, hasChoices, productPath } from "../../utils/menu.js";
import "./ProductCard.css";

// Tarjeta de un platillo. Al tocarla se abre su página.
export default function ProductCard({ item, menuId, categoryId }) {
  const [showImage, setShowImage] = useState(Boolean(item.image));
  const price = getPriceLabel(item);

  return (
    <Link to={productPath(menuId, categoryId, item)} className="product-card">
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
    </Link>
  );
}
