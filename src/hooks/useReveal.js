import { useCallback } from "react";

// Un solo observador para todos los elementos (más ligero que uno por tarjeta).
let observer = null;

function getObserver() {
  if (!observer && typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
  }
  return observer;
}

// Hace que un elemento aparezca con animación cuando entra en pantalla.
// Uso: const ref = useReveal();  <div ref={ref} className="reveal">
export function useReveal() {
  return useCallback((el) => {
    if (!el) return;
    const obs = getObserver();
    if (obs) obs.observe(el);
    else el.classList.add("is-visible"); // navegador sin IntersectionObserver
  }, []);
}
