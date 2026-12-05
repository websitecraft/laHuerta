import { useEffect } from "react";

import { menus } from "../../data/menus.js";
import StoreHeader from "../../components/menu/StoreHeader.jsx";
import MenuOptionCard from "../../components/menu/MenuOptionCard.jsx";
import "./Home.css";

// Página de inicio: el cliente elige qué menú quiere ver.
export default function Home() {
  // Fondo beige, igual que el menú
  useEffect(() => {
    document.body.classList.add("menu-page");
    return () => document.body.classList.remove("menu-page");
  }, []);

  return (
    <>
      <StoreHeader />

      <main className="container home-menus">
        <h2 className="home-title">¿Qué menú quieres ver?</h2>
        <div className="home-grid">
          {menus.map((menu) => (
            <MenuOptionCard key={menu.id} menu={menu} />
          ))}
        </div>
      </main>
    </>
  );
}
