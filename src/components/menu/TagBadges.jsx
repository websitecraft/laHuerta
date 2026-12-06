import { TAGS, getTags } from "../../utils/tags.js";
import "./TagBadges.css";

// Etiquetas de colores de un platillo: 🔥 Popular, ✨ Nuevo, 🌶️ Picante, 🌱 Vegetariano
export default function TagBadges({ item, className = "" }) {
  const tags = getTags(item);
  if (tags.length === 0) return null;

  return (
    <span className={`tag-badges ${className}`}>
      {tags.map((id) => (
        <span key={id} className={`tag-badge tag-badge-${id}`}>
          <span aria-hidden="true">{TAGS[id].icon}</span> {TAGS[id].label}
        </span>
      ))}
    </span>
  );
}
