import { Link } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function NotFound() {
  usePageTitle("Página no encontrada");

  return (
    <main className="page-section container text-center">
      <h1 className="mb-3">Página no encontrada</h1>
      <p className="mb-4">La página que buscas no existe.</p>
      <Link to="/" className="btn btn-dark">Ver el menú</Link>
    </main>
  );
}
