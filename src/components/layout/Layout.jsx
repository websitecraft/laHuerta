import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Páginas que no muestran el navbar superior (tienen su propio encabezado)
const PAGES_WITHOUT_NAVBAR = ["/"];

// Estructura común de todas las páginas: navbar arriba, footer abajo.
export default function Layout() {
  const { pathname } = useLocation();
  const showNavbar = !PAGES_WITHOUT_NAVBAR.includes(pathname);

  // Al cambiar de página, volver al inicio.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {showNavbar && <Navbar />}
      <Outlet />
      <Footer />
    </>
  );
}
