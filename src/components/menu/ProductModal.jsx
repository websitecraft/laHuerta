import { useEffect, useRef, useState } from "react";

import { getPriceLabel } from "../../utils/menu.js";
import "./ProductModal.css";

// Detalle de un platillo: foto grande, descripción, opciones y extras.
// item = platillo seleccionado, o null (cerrado).
export default function ProductModal({ item, onClose }) {
  const closeRef = useRef(null);

  // Mientras está abierto: cerrar con Esc y evitar que la página de atrás haga scroll
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="product-modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <button ref={closeRef} type="button" className="product-modal-close" aria-label="Cerrar" onClick={onClose}>
          <i className="fas fa-xmark"></i>
        </button>

        <ModalImage key={item.name} src={item.image} alt={item.name} />

        <div className="product-modal-body">
          <h2 id="product-modal-title">{item.name}</h2>

          {getPriceLabel(item) && <p className="product-modal-price">{getPriceLabel(item)}</p>}

          {item.description && <p className="product-modal-desc">{item.description}</p>}

          {item.note && (
            <p className="product-modal-note">
              <i className="fas fa-circle-info"></i> {item.note}
            </p>
          )}

          {item.options && (
            <div className="product-modal-group">
              <h3>Opciones</h3>
              <ul className="product-modal-options">
                {item.options.map((o) => {
                  const label = typeof o === "string" ? o : o.label;
                  return (
                    <li key={label}>
                      <span>{label}</span>
                      {typeof o === "object" && <span className="product-modal-option-price">${o.price}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {item.extras && (
            <div className="product-modal-group">
              <h3>
                {item.extras.label || "Extras"}{" "}
                <span className="product-modal-extra-price">+${item.extras.price} c/u</span>
              </h3>
              <div className="product-modal-chips">
                {item.extras.items.map((extra) => (
                  <span key={extra} className="product-modal-chip">{extra}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Foto del platillo; si no existe o no carga, no se muestra.
function ModalImage({ src, alt }) {
  const [ok, setOk] = useState(Boolean(src));
  if (!ok) return null;
  return <img className="product-modal-img" src={src} alt={alt} onError={() => setOk(false)} />;
}
