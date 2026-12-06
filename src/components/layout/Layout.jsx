import { useEffect } from "react";
import { Outlet, useLocation, useNavigate, useNavigationType } from "react-router-dom";

import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Estructura común de las páginas: navbar arriba (opcional) y footer abajo.
// navbar={false} se usa en el menú y en los platillos, que tienen su propio encabezado.
export default function Layout({ navbar = true }) {
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const scrollTarget = state?.scrollTo; // el menú se desplaza solo a esa categoría
  const navigationType = useNavigationType();

  // GitHub Pages agrega una "/" al final al abrir directo una dirección
  // (/contacto -> /contacto/). Se quita para que los enlaces activos se marquen bien.
  // (useEffect y no useLayoutEffect: el router aún no escucha cambios en ese momento)
  useEffect(() => {
    if (pathname.length > 1 && pathname.endsWith("/")) {
      navigate(pathname.replace(/\/+$/, "") + search + hash, { replace: true, state });
    }
  }, [pathname, search, hash, state, navigate]);

  // Nosotros manejamos el scroll (el navegador lo haría mal en una página de React)
  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  // Al abrir otra página, empezar arriba. Con "atrás" no, para que el menú
  // pueda regresar al punto donde estaba.
  useEffect(() => {
    // "instant": Bootstrap activa el scroll suave y la página se vería bajar/subir animada
    if (navigationType !== "POP" && !scrollTarget) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigationType, scrollTarget]);

  return (
    <>
      {navbar && <Navbar />}
      <Outlet />
      <Footer />
    </>
  );
}
