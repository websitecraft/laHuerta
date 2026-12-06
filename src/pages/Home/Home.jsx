import { menus } from "../../data/menus.js";
import { useBodyTheme } from "../../hooks/useBodyTheme.js";
import StoreHeader from "../../components/menu/StoreHeader.jsx";
import MenuOptionCard from "../../components/menu/MenuOptionCard.jsx";
import "./Home.css";

// Página de inicio: el cliente elige qué menú quiere ver.
export default function Home() {
  // Estilo claro (cada tarjeta lleva además el estilo de su menú)
  useBodyTheme("manana");

  return (
    <>
      <StoreHeader />

      <main className="container home-menus">
        <h2 className="home-title">¿Qué menú quieres ver?</h2>
        <div className="home-grid">
          {menus.map((menu, i) => (
            <MenuOptionCard key={menu.id} menu={menu} index={i} />
          ))}
        </div>
      </main>
    </>
  );
}
