import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useLocation, useNavigationType, useSearchParams } from "react-router-dom";

import { menuData } from "../../data/menuData.js";
import { buildSections } from "../../utils/menu.js";
import StoreHeader from "../../components/menu/StoreHeader.jsx";
import SearchBar from "../../components/menu/SearchBar.jsx";
import CategoryTabs from "../../components/menu/CategoryTabs.jsx";
import MenuSection from "../../components/menu/MenuSection.jsx";
import "./Menu.css";

const SCROLL_KEY = "menu-scroll";

export default function Menu() {
  // La búsqueda vive en la dirección (?q=...) para conservarla al regresar de un platillo
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const setQuery = (value) => setSearchParams(value ? { q: value } : {}, { replace: true });

  const navigationType = useNavigationType();
  const location = useLocation();
  const toolbarRef = useRef(null);
  const resultsRef = useRef(null);
  const lastQuery = useRef(query);

  const sections = useMemo(() => buildSections(menuData, query), [query]);

  // Altura que tapa la barra fija (para no esconder los títulos de sección)
  const getOffset = useCallback(() => toolbarRef.current?.offsetHeight ?? 0, []);

  // Fondo beige solo en esta página
  useEffect(() => {
    document.body.classList.add("menu-page");
    return () => document.body.classList.remove("menu-page");
  }, []);

  // Al volver con "atrás" desde un platillo, regresar al mismo punto.
  // Si se llegó con una categoría indicada (desde la página del platillo), ir a ella.
  useLayoutEffect(() => {
    const target = location.state?.scrollTo && document.getElementById(location.state.scrollTo);
    if (target) {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - getOffset() - 16 });
    } else if (navigationType === "POP") {
      window.scrollTo({ top: Number(sessionStorage.getItem(SCROLL_KEY)) || 0 });
    }

    // Guardar la posición al salir de la página
    return () => sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    // Solo al entrar a la página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al cambiar la búsqueda, regresar al inicio de los resultados si ya se había bajado
  useEffect(() => {
    if (lastQuery.current === query) return;
    lastQuery.current = query;

    const results = resultsRef.current;
    const top = results.getBoundingClientRect().top + window.scrollY - getOffset();
    if (window.scrollY > top) window.scrollTo({ top });
  }, [query, getOffset]);

  return (
    <>
      <StoreHeader />

      <div className="menu-toolbar" ref={toolbarRef}>
        <div className="container">
          <SearchBar value={query} onChange={setQuery} />
          {sections.length > 0 && <CategoryTabs sections={sections} getOffset={getOffset} />}
        </div>
      </div>

      <main className="container menu-results" ref={resultsRef}>
        {sections.map((section) => (
          <MenuSection key={section.id} section={section} />
        ))}

        {sections.length === 0 && (
          <div className="menu-empty">
            <i className="fas fa-bowl-food"></i>
            <p>No encontramos platillos con “{query}”.</p>
            <button type="button" className="btn btn-dark btn-sm" onClick={() => setQuery("")}>
              Ver todo el menú
            </button>
          </div>
        )}
      </main>
    </>
  );
}
