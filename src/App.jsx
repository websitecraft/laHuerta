import { Routes, Route, Navigate, useParams } from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home/Home.jsx";
import Menu from "./pages/Menu/Menu.jsx";
import Product from "./pages/Product/Product.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      {/* Inicio, menús y platillos: sin navbar, tienen su propio encabezado */}
      <Route element={<Layout navbar={false} />}>
        <Route path="/" element={<Home />} />
        <Route path="/:menu" element={<Menu />} />
        <Route path="/:menu/:categoria/:platillo" element={<Product />} />
        {/* enlaces anteriores de platillos (antes de separar mañana y noche) */}
        <Route path="/:categoria/:platillo" element={<OldProductLink />} />
      </Route>

      <Route element={<Layout />}>
        {/* la dirección anterior del menú sigue funcionando */}
        <Route path="/menu" element={<Navigate to="/manana" replace />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

// /entradas/guacamole -> /manana/entradas/guacamole
function OldProductLink() {
  const { categoria, platillo } = useParams();
  return <Navigate to={`/manana/${categoria}/${platillo}`} replace />;
}
