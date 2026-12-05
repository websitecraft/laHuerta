import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import Menu from "./pages/Menu/Menu.jsx";
import Product from "./pages/Product/Product.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      {/* Menú y platillos: sin navbar, tienen su propio encabezado */}
      <Route element={<Layout navbar={false} />}>
        <Route path="/" element={<Menu />} />
        <Route path="/:categoria/:platillo" element={<Product />} />
      </Route>

      <Route element={<Layout />}>
        {/* la dirección anterior del menú sigue funcionando */}
        <Route path="/menu" element={<Navigate to="/" replace />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
