import { useState } from "react";

import { imageSrc } from "../../utils/image.js";
import { getPriceLabel } from "../../utils/menu.js";
import TagBadges from "./TagBadges.jsx";
import "./ProductDetail.css";

// Ficha completa de un platillo: foto grande, precio, descripción, nota, opciones y extras.
// children: se muestra al final de los datos (ej. el botón "Pedir por WhatsApp").
export default function ProductDetail({ item, categoryTitle, children }) {
  const price = getPriceLabel(item);

  return (
    <article className="product-detail">
      <ProductImage key={item.name} src={item.image} alt={item.name} />

      <div className="product-detail-info">
        {categoryTitle && <p className="product-detail-category">{categoryTitle}</p>}
        <TagBadges item={item} className="product-detail-tags" />
        <h1 className="product-detail-name">{item.name}</h1>

        {price && <p className="product-detail-price">{price}</p>}

        {item.description && <p className="product-detail-desc">{item.description}</p>}

        {item.note && (
          <p className="product-detail-note">
            <i className="fas fa-circle-info"></i> {item.note}
          </p>
        )}

        {item.options && (
          <div className="product-detail-group">
            <h2>Opciones</h2>
            <ul className="product-detail-options">
              {item.options.map((o) => {
                const label = typeof o === "string" ? o : o.label;
                return (
                  <li key={label}>
                    <span>{label}</span>
                    {typeof o === "object" && <span className="product-detail-option-price">${o.price}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {item.extras && (
          <div className="product-detail-group">
            <h2>
              {item.extras.label || "Extras"}{" "}
              <span className="product-detail-extra-price">+${item.extras.price} c/u</span>
            </h2>
            <div className="product-detail-chips">
              {item.extras.items.map((extra) => (
                <span key={extra} className="product-detail-chip">{extra}</span>
              ))}
            </div>
          </div>
        )}

        {children}
      </div>
    </article>
  );
}

// Foto del platillo; si no tiene o no carga, se muestra un ícono en su lugar.
function ProductImage({ src, alt }) {
  const [ok, setOk] = useState(Boolean(src));

  if (!ok) {
    return (
      <div className="product-detail-img product-detail-img-empty" aria-hidden="true">
        <i className="fas fa-utensils"></i>
      </div>
    );
  }
  return <img className="product-detail-img" src={imageSrc(src, 900)} alt={alt} onError={() => setOk(false)} />;
}
