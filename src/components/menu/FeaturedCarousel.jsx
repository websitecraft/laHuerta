import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { imageSrc } from "../../utils/image.js";
import { getPriceLabel, productPath } from "../../utils/menu.js";
import { slugify } from "../../utils/text.js";
import { getPopularItems } from "../../utils/tags.js";
import TagBadges from "./TagBadges.jsx";
import "./FeaturedCarousel.css";

const AUTOPLAY_MS = 4500;

// Carrusel "Lo más pedido" con los platillos marcados como "popular".
// Se desliza con el dedo; en computadora tiene flechas. Avanza solo cada
// pocos segundos y se detiene mientras el cliente lo está usando.
export default function FeaturedCarousel({ menu }) {
  const items = getPopularItems(menu.categories);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Flechas: activas o no según la posición
  const updateEdges = () => {
    const t = trackRef.current;
    if (!t) return;
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  };

  const step = () => trackRef.current?.querySelector(".featured-card")?.offsetWidth + 14 || 260;

  const scrollByCards = (dir) => {
    trackRef.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  };

  // Estado inicial de las flechas (si todo cabe en pantalla, ambas desactivadas)
  useEffect(updateEdges, []);

  // Avance automático (no si el cliente prefiere menos movimiento)
  useEffect(() => {
    if (items.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const t = trackRef.current;
      if (!t || pausedRef.current || document.hidden) return;
      const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
      t.scrollTo({ left: atEnd ? 0 : t.scrollLeft + step(), behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  const pause = () => (pausedRef.current = true);
  const resume = () => (pausedRef.current = false);

  return (
    <section className="featured container" aria-labelledby="featured-title">
      <div className="featured-head">
        <h2 id="featured-title" className="featured-title">
          <span className="featured-title-icon" aria-hidden="true">🔥</span> Lo más pedido
        </h2>
        <div className="featured-arrows">
          <button type="button" onClick={() => scrollByCards(-1)} disabled={edges.start} aria-label="Anteriores">
            <i className="fas fa-chevron-left"></i>
          </button>
          <button type="button" onClick={() => scrollByCards(1)} disabled={edges.end} aria-label="Siguientes">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div
        className="featured-track"
        ref={trackRef}
        onScroll={updateEdges}
        onPointerEnter={pause}
        onPointerLeave={resume}
        onTouchStart={pause}
        onTouchEnd={() => setTimeout(resume, AUTOPLAY_MS)}
        onFocus={pause}
        onBlur={resume}
      >
        {items.map(({ item, category }, i) => (
          <Link
            key={`${category.category}-${item.name}`}
            to={productPath(menu.id, slugify(category.category), item)}
            className="featured-card"
            style={{ "--i": i }}
          >
            <img src={imageSrc(item.image, 480)} alt={item.name} loading={i < 2 ? "eager" : "lazy"} />
            <span className="featured-card-body">
              <TagBadges item={item} />
              <span className="featured-card-name">{item.name}</span>
              {getPriceLabel(item) && <span className="featured-card-price">{getPriceLabel(item)}</span>}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
