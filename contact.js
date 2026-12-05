// Formulario de contacto: abre el programa de correo del visitante
// con el mensaje ya escrito, dirigido al correo del restaurante.
const CONTACT_EMAIL = "contacto@lahuerta.com";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = form.nombre.value.trim();
    const correo = form.correo.value.trim();
    const mensaje = form.mensaje.value.trim();

    const subject = `Mensaje de ${nombre} desde la página web`;
    const body = `${mensaje}\n\n${nombre}\n${correo}`;

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
