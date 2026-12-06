import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Link, useLocation, useNavigationType, useParams, useSearchParams } from "react-router-dom";

import { findMenu, menus } from "../../data/menus.js";
import { buildSections } from "../../utils/menu.js";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { useBodyTheme } from "../../hooks/useBodyTheme.js";
import StoreHeader from "../../components/menu/StoreHeader.jsx";
import MenuSwitch from "../../components/menu/MenuSwitch.jsx";
import SearchBar from "../../components/menu/SearchBar.jsx";
import CategoryTabs from "../../components/menu/CategoryTabs.jsx";
import MenuSection from "../../components/menu/MenuSection.jsx";
import FeaturedCarousel from "../../components/menu/FeaturedCarousel.jsx";
import HoursTable from "../../components/info/HoursTable.jsx";
import StatusNotice from "../../components/info/StatusNotice.jsx";
import NotFound from "../NotFound/NotFound.jsx";
import "./Menu.css";

// Página de un menú: /manana o /noche
export default function MenuPage() {
  const { menu: menuId } = useParams();
  const menu = findMenu(menuId);

  // Colores de este menú en toda la página (claro de mañana, oscuro de noche)
  useBodyTheme(menu?.id ?? "manana");

  if (!menu) return <NotFound />;

  // El encabezado y el selector se quedan al cambiar de menú (la píldora se desliza
  // y los colores cambian con transición). El contenido (key) empieza de cero:
  // scroll, búsqueda y pestañas.
  return (
    <>
      <StoreHeader menu={menu} />

      <div className="container menu-switch-bar">
        <MenuSwitch activeId={menu.id} />
        <StatusNotice key={menu.id} hours={menu.hours} />
      </div>

      <Menu key={menu.id} menu={menu} />
    </>
  );
}

function Menu({ menu }) {
  // La búsqueda vive en la dirección (?q=...) para conservarla al regresar de un platillo
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const setQuery = (value) => setSearchParams(value ? { q: value } : {}, { replace: true });

  const navigationType = useNavigationType();
  const location = useLocation();
  const toolbarRef = useRef(null);
  const resultsRef = useRef(null);
  const lastQuery = useRef(query);
  const scrollKey = `menu-scroll-${menu.id}`;

  const sections = useMemo(() => buildSections(menu.categories, query), [menu, query]);
  const comingSoon = menu.categories.length === 0;

  // Altura que tapa la barra fija (para no esconder los títulos de sección)
  const getOffset = useCallback(() => toolbarRef.current?.offsetHeight ?? 0, []);

  // Al volver con "atrás" desde un platillo, regresar al mismo punto.
  // Si se llegó con una categoría indicada (desde la página del platillo), ir a ella.
  useLayoutEffect(() => {
    const target = location.state?.scrollTo && document.getElementById(location.state.scrollTo);
    if (target) {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - getOffset() - 16, behavior: "instant" });
    } else if (navigationType === "POP") {
      window.scrollTo({ top: Number(sessionStorage.getItem(scrollKey)) || 0, behavior: "instant" });
    }

    // Guardar la posición al salir de la página
    return () => sessionStorage.setItem(scrollKey, String(window.scrollY));
    // Solo al entrar a la página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al cambiar la búsqueda, regresar al inicio de los resultados si ya se había bajado
  useEffect(() => {
    if (lastQuery.current === query) return;
    lastQuery.current = query;

    const results = resultsRef.current;
    const top = results.getBoundingClientRect().top + window.scrollY - getOffset();
    if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
  }, [query, getOffset]);

  usePageTitle(menu.title);

  const otherMenu = menus.find((m) => m.id !== menu.id);

  return (
    <div className="menu-content">
      {/* Lo más pedido (se oculta mientras se busca) */}
      {!query && <FeaturedCarousel menu={menu} />}

      {/* Barra fija con buscador y categorías (no aplica si el menú aún no tiene platillos) */}
      {!comingSoon && (
        <div className="menu-toolbar" ref={toolbarRef}>
          <div className="container">
            <SearchBar value={query} onChange={setQuery} />
            {sections.length > 0 && <CategoryTabs sections={sections} getOffset={getOffset} />}
          </div>
        </div>
      )}

      <main className="container menu-results" ref={resultsRef}>
        {sections.map((section) => (
          <MenuSection key={section.id} section={section} menuId={menu.id} />
        ))}

        {/* Menú todavía sin platillos */}
        {comingSoon && (
          <div className="menu-soon">
            <i className="fas fa-utensils" aria-hidden="true"></i>
            <h2>Muy pronto</h2>
            <p>
              Estamos preparando el {menu.title.toLowerCase()}: {menu.description.toLowerCase()}.
            </p>
            <div className="menu-soon-hours">
              <HoursTable hours={menu.hours} title={`Horario · ${menu.name}`} />
            </div>
            {otherMenu && (
              <Link to={`/${otherMenu.id}`} className="btn btn-dark">
                Ver {otherMenu.title.toLowerCase()}
              </Link>
            )}
          </div>
        )}

        {/* Búsqueda sin resultados */}
        {!comingSoon && sections.length === 0 && (
          <div className="menu-empty">
            <i className="fas fa-bowl-food"></i>
            <p>No encontramos platillos con “{query}”.</p>
            <button type="button" className="btn btn-dark btn-sm" onClick={() => setQuery("")}>
              Ver todo el menú
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
