import { siteInfo } from "../../data/siteInfo.js";
import { menus } from "../../data/menus.js";
import ContactForm from "../../components/contact/ContactForm.jsx";
import OpenStatus from "../../components/info/OpenStatus.jsx";
import HoursTable from "../../components/info/HoursTable.jsx";
import "./Contact.css";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function Contact() {
  usePageTitle("Contacto");

  const { address, phone, phoneLink, email } = siteInfo.contact;

  return (
    <>
      {/* MAPA */}
      <section className="map-section mb-5">
        <iframe
          src={siteInfo.mapEmbedUrl}
          title={`Ubicación de ${siteInfo.name} en Google Maps`}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </section>

      <section className="contact-section container mb-5">
        <div className="row align-items-start">
          {/* Información de contacto */}
          <div className="col-md-6 mb-5 mb-md-0 text-center text-md-start">
            <h2 className="mb-4">Contacto</h2>
            <p>
              <i className="fas fa-map-marker-alt"></i> {address}
            </p>
            <p>
              <i className="fas fa-phone"></i> <a href={`tel:${phoneLink}`}>Tel. {phone}</a>
            </p>
            <p>
              <i className="fas fa-envelope"></i> <a href={`mailto:${email}`}>{email}</a>
            </p>

            {/* Horario de cada menú (mañana y tarde / noche) */}
            {menus.map((menu) => (
              <div key={menu.id} className="contact-schedule">
                <h4>{menu.title}</h4>
                <OpenStatus hours={menu.hours} title={`Horario · ${menu.name}`} />
                <div className="contact-hours">
                  <HoursTable hours={menu.hours} title="Horario" />
                </div>
              </div>
            ))}
          </div>

          {/* Formulario */}
          <div className="col-md-6">
            <h3 className="text-center text-md-start mb-4">Envíanos un mensaje</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
