import { siteInfo } from "../../data/siteInfo.js";
import "./ContactForm.css";

// Abre el programa de correo del visitante con el mensaje ya escrito.
export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    const nombre = form.nombre.value.trim();
    const correo = form.correo.value.trim();
    const mensaje = form.mensaje.value.trim();

    const subject = `Mensaje de ${nombre} desde la página web`;
    const body = `${mensaje}\n\n${nombre}\n${correo}`;

    window.location.href =
      `mailto:${siteInfo.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form mx-auto mx-md-0" onSubmit={handleSubmit}>
      <div className="mb-3">
        <input type="text" name="nombre" className="form-control" placeholder="Nombre" aria-label="Nombre" required />
      </div>
      <div className="mb-3">
        <input type="email" name="correo" className="form-control" placeholder="Correo electrónico" aria-label="Correo electrónico" required />
      </div>
      <div className="mb-3">
        <textarea name="mensaje" className="form-control" rows="5" placeholder="Mensaje" aria-label="Mensaje" required></textarea>
      </div>
      <button type="submit" className="btn btn-dark w-100">Enviar</button>
    </form>
  );
}
