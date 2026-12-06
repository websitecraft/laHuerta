import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { findMenu } from "../../data/menus.js";
import { siteInfo } from "../../data/siteInfo.js";
import { findProduct } from "../../utils/menu.js";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { useBodyTheme } from "../../hooks/useBodyTheme.js";
import ProductDetail from "../../components/menu/ProductDetail.jsx";
import ProductCard from "../../components/menu/ProductCard.jsx";
import WhatsAppOrderButton from "../../components/menu/WhatsAppOrderButton.jsx";
import NotFound from "../NotFound/NotFound.jsx";
import logo from "../../assets/images/logo.svg";
import "../../components/menu/MenuSection.css"; // estilos de .menu-grid
import "./Product.css";

// Página de un platillo, ej. /manana/entradas/queso-fundido
export default function Product() {
  const { menu: menuId, categoria, platillo } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const menu = findMenu(menuId);
  const product = menu && findProduct(menu.categories, categoria, platillo);
  const itemName = product?.item.name;

  usePageTitle(itemName);

  // Colores del menú al que pertenece el platillo (claro de mañana, oscuro de noche)
  useBodyTheme(menu?.id ?? "manana");

  if (!product) return <NotFound />;

  const { item, category, related } = product;
  const menuPath = `/${menu.id}`;

  // Si se llegó desde el menú, "atrás" regresa al mismo punto; si se abrió el enlace directo, va al menú.
  const goBack = () => {
    if (location.key !== "default") navigate(-1);
    else navigate(menuPath, { state: { scrollTo: category.id } });
  };

  return (
    <>
      <header className="product-topbar">
        <div className="container product-topbar-inner">
          <button type="button" className="product-back" onClick={goBack} aria-label="Regresar al menú">
            <i className="fas fa-arrow-left"></i>
          </button>

          <Link to="/" className="product-brand">
            <img src={logo} alt="" />
            <span>{siteInfo.name}</span>
          </Link>
        </div>
      </header>

      <main key={location.pathname} className="container product-page">
        <nav className="product-breadcrumb" aria-label="Ruta">
          <Link to={menuPath}>{menu.title}</Link>
          <i className="fas fa-chevron-right" aria-hidden="true"></i>
          <Link to={menuPath} state={{ scrollTo: category.id }}>{category.title}</Link>
        </nav>

        <ProductDetail item={item} categoryTitle={category.title}>
          <WhatsAppOrderButton item={item} menuTitle={menu.title} />
        </ProductDetail>

        {related.length > 0 && (
          <section className="product-related" aria-labelledby="related-title">
            <header className="product-related-header">
              <span className="product-related-icon" aria-hidden="true">
                <i className="fas fa-utensils"></i>
              </span>
              <div>
                <p className="product-related-kicker">También te puede gustar</p>
                <h2 id="related-title">Más de {category.title}</h2>
              </div>
              <Link className="product-related-all" to={menuPath} state={{ scrollTo: category.id }}>
                Ver todo <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </header>
            <div className="menu-grid">
              {related.map((r) => (
                <ProductCard key={r.name} item={r} menuId={menu.id} categoryId={category.id} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
