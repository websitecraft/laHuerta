document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".menu-section");
  const navContainer = document.querySelector(".menu-nav");

  const slugify = (text) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");

  // ===== SUBMENÚ DE CATEGORÍAS =====
  navContainer.innerHTML = menuData
    .map((cat) => `<a href="#${slugify(cat.category)}" class="menu-nav-link">${cat.category}</a>`)
    .join("");

  // ===== RENDER DE PLATILLOS =====
  const renderItems = (items) => `
    <div class="menu-bistro-list">
      ${items.map((item) => `
        <article class="menu-bistro-item">

          <img src="${item.image}" alt="${item.name}" class="bistro-img clickable-img" loading="lazy">

          <div class="bistro-content">

            <div class="bistro-header">
              <h3>${item.name}</h3>
              <span class="dots"></span>
              ${item.price ? `<span class="price">$${item.price} MXN</span>` : ""}
            </div>

            ${item.description ? `<p>${item.description}</p>` : ""}

            ${item.note ? `<p class="note">${item.note}</p>` : ""}

            ${item.options ? `
              <ul class="options">
                ${item.options.map((o) => `
                  <li>
                    ${typeof o === "string"
                      ? o
                      : `<span>${o.label}</span> <span>$${o.price} MXN</span>`}
                  </li>
                `).join("")}
              </ul>
            ` : ""}

            ${item.extras ? `
              <p class="extras">
                ${item.extras.label || "Extras"} $${item.extras.price}:
                ${item.extras.items.join(", ")}
              </p>
            ` : ""}

          </div>

        </article>
      `).join("")}
    </div>
  `;

  menuData.forEach((category) => {
    const section = document.createElement("section");
    section.className = "menu-category-bistro";
    section.id = slugify(category.category);

    let html = `
      <h2 class="menu-title-bistro">${category.category}</h2>
      ${category.description ? `<h5 class="menu-title-bistro-description">${category.description}</h5>` : ""}
    `;

    // Subcategorías (ej. Molletes)
    if (category.subcategories) {
      html += category.subcategories.map((sub) => `
        <h3 class="submenu-title">${sub.name}</h3>
        ${renderItems(sub.items)}
      `).join("");
    } else {
      html += renderItems(category.items);
    }

    section.innerHTML = html;
    container.appendChild(section);
  });

  // ===== POSICIÓN DEL SUBMENÚ BAJO EL NAVBAR =====
  // Se calcula con la altura real del navbar, en vez de un número fijo.
  const navbar = document.querySelector(".navbar");
  const navbarHeight = () => (navbar ? navbar.offsetHeight : 0);

  const placeMenuNav = () => {
    navContainer.style.top = `${navbarHeight()}px`;
  };
  placeMenuNav();
  window.addEventListener("resize", placeMenuNav);

  // ===== SCROLL SUAVE A CADA CATEGORÍA =====
  navContainer.addEventListener("click", (e) => {
    const link = e.target.closest(".menu-nav-link");
    if (!link) return;
    e.preventDefault();

    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (!target) return;

    const offset = navbarHeight() + navContainer.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });

  // ===== MODAL DE IMAGEN =====
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("imageModalImg");
  const closeBtn = document.querySelector(".image-modal-close");

  const openModal = (img) => {
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modal.style.display = "block";
  };

  const closeModal = () => {
    modal.style.display = "none";
  };

  // abrir imagen
  container.addEventListener("click", (e) => {
    if (e.target.classList.contains("clickable-img")) {
      openModal(e.target);
    }
  });

  // cerrar con X
  closeBtn.addEventListener("click", closeModal);

  // cerrar haciendo click fuera de la imagen
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // cerrar con la tecla Esc
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
