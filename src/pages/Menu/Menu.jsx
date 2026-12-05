import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { menuData } from "../../data/menuData.js";
import { buildSections } from "../../utils/menu.js";
import StoreHeader from "../../components/menu/StoreHeader.jsx";
import SearchBar from "../../components/menu/SearchBar.jsx";
import CategoryTabs from "../../components/menu/CategoryTabs.jsx";
import MenuSection from "../../components/menu/MenuSection.jsx";
import ProductModal from "../../components/menu/ProductModal.jsx";
import "./Menu.css";

export default function Menu() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const toolbarRef = useRef(null);
  const resultsRef = useRef(null);

  const sections = useMemo(() => buildSections(menuData, query), [query]);
  const closeModal = useCallback(() => setSelected(null), []);

  // Altura que tapa la barra fija (para no esconder los títulos de sección)
  const getOffset = useCallback(() => toolbarRef.current?.offsetHeight ?? 0, []);

  // Fondo beige solo en esta página
  useEffect(() => {
    document.body.classList.add("menu-page");
    return () => document.body.classList.remove("menu-page");
  }, []);

  // Al buscar, regresar al inicio de los resultados si ya se había bajado
  useEffect(() => {
    const results = resultsRef.current;
    if (!results) return;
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
          <MenuSection key={section.id} section={section} onSelect={setSelected} />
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

      <ProductModal item={selected} onClose={closeModal} />
    </>
  );
}
