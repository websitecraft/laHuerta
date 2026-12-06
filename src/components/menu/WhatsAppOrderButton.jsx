import { siteInfo } from "../../data/siteInfo.js";
import { getPriceLabel } from "../../utils/menu.js";
import "./WhatsAppOrderButton.css";

// Botón que abre WhatsApp con el pedido ya escrito, ej.:
//   "¡Hola! Quiero ordenar: Guacamole ($90) del menú de la mañana."
export default function WhatsAppOrderButton({ item, menuTitle }) {
  const price = getPriceLabel(item);
  const dish = price ? `${item.name} (${price.charAt(0).toLowerCase()}${price.slice(1)})` : item.name;
  const message = `¡Hola! Quiero ordenar: ${dish} del ${menuTitle.toLowerCase()}.`;
  const href = `https://wa.me/${siteInfo.contact.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="whatsapp-order">
      <a className="whatsapp-order-btn" href={href} target="_blank" rel="noopener noreferrer">
        <i className="fab fa-whatsapp" aria-hidden="true"></i>
        Pedir por WhatsApp
      </a>
    </div>
  );
}
