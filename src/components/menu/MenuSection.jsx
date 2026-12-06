import ProductCard from "./ProductCard.jsx";
import "./MenuSection.css";

// Una categoría del menú con sus platillos (y subcategorías, si tiene).
export default function MenuSection({ section, menuId }) {
  return (
    <section className="menu-section" id={section.id}>
      <h2 className="menu-section-title">{section.title}</h2>
      {section.description && <p className="menu-section-desc">{section.description}</p>}

      {section.groups.map((group) => (
        <div key={group.name ?? "items"} className="menu-group">
          {group.name && <h3 className="menu-group-title">{group.name}</h3>}
          <div className="menu-grid">
            {group.items.map((item, i) => (
              <ProductCard key={item.name} item={item} menuId={menuId} categoryId={section.id} index={i} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
