import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./CategoryTabs.css";

// Pestañas de categorías. Se marca la sección visible al hacer scroll
// (una línea de color se desliza hasta ella), y al hacer clic la página
// se desplaza a esa sección.
// getOffset: altura que tapan el navbar y la barra fija (para no esconder el título).
export default function CategoryTabs({ sections, getOffset }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState(null); // { left, width } de la pestaña activa

  // Detectar qué sección se está viendo
  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const offset = getOffset() + 24;
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;

      let current = sections[0]?.id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = s.id;
      }
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections, getOffset]);

  // Mover la línea de color debajo de la pestaña activa
  useLayoutEffect(() => {
    const place = () => {
      const tab = listRef.current?.querySelector(`[data-id="${activeId}"]`);
      if (tab) setIndicator({ left: tab.offsetLeft, width: tab.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeId, sections]);

  // Mantener visible la pestaña activa dentro de la barra horizontal
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector(`[data-id="${activeId}"]`);
    if (!tab) return;
    list.scrollTo({
      left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2,
      behavior: "smooth",
    });
  }, [activeId]);

  const goTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - getOffset() - 16;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav className="category-tabs" ref={listRef} aria-label="Categorías del menú">
      {sections.map((s) => (
        <a
          key={s.id}
          data-id={s.id}
          href={`#${s.id}`}
          className={`category-tab ${s.id === activeId ? "active" : ""}`}
          aria-current={s.id === activeId ? "true" : undefined}
          onClick={(e) => goTo(e, s.id)}
        >
          {s.title}
        </a>
      ))}
      {indicator && (
        <span
          className="category-tabs-indicator"
          aria-hidden="true"
          style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
        />
      )}
    </nav>
  );
}
