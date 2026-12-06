import { siteInfo } from "../../data/siteInfo.js";
import "./About.css";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function About() {
  usePageTitle("Nosotros");

  return (
    <main className="page-section about-section container">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-4">
          <h1 className="mb-4">Nuestra Historia</h1>
          <p>
            En <strong>{siteInfo.name}</strong> creemos en la comida real, preparada con
            ingredientes frescos y recetas caseras que conservan el sabor tradicional.
          </p>
          <p>
            Nuestro objetivo es ofrecer una experiencia saludable, natural y cercana, donde cada
            platillo refleje calidad y dedicación.
          </p>
        </div>

        <div className="col-lg-6 mb-4">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&q=70&auto=format&fit=crop"
            className="img-fluid rounded"
            alt="Cocina natural"
          />
        </div>
      </div>
    </main>
  );
}
