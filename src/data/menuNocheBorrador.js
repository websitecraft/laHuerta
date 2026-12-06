// BORRADOR — menú de la tarde/noche anterior (platillos y precios provisionales).
// Se guarda como referencia; el sitio NO lo usa. El menú vigente está en menuNoche.js.

// Menú de la tarde / noche: tacos, bebidas y cafés.
//
// ⚠️ DATOS DE EJEMPLO: platillos, precios e imágenes son provisionales
// para llenar el menú mientras llega el real. Reemplázalos cuando lo tengas
// (la Parrillada y la Media parrillada sí son del menú real).
//
// Se llena igual que menuManana.js. Si la lista queda vacía ([]),
// la página muestra "Muy pronto".

const img = (id) => `https://images.unsplash.com/photo-${id}?w=800`;

export const menuNocheBorrador = [
  // ================= TACOS =================
  {
    category: "Tacos",
    description: "Tortilla de maíz hecha a mano, con cebolla, cilantro y salsas de la casa",
    items: [
      { name: "Taco de asada", price: 25, image: img("1599974579688-8dbdd335c77f") },
      { name: "Taco al pastor", tags: ["popular"], description: "Con piña asada", price: 22, image: img("1565299585323-38d6b0865b47") },
      { name: "Taco de arrachera", price: 32, image: img("1613514785940-daed07799d9b") },
      { name: "Taco de chorizo", tags: ["picante"], price: 22, image: img("1551504734-5ee1c4a1479b") },
      { name: "Taco de tripa", description: "Dorada al gusto", price: 28, image: img("1599974579688-8dbdd335c77f") },
      { name: "Taco campechano", tags: ["nuevo"], description: "Asada con chorizo", price: 27, image: img("1613514785940-daed07799d9b") },
      {
        name: "Orden de 5 tacos",
        tags: ["popular"],
        description: "Acompañada de cebollitas asadas y frijoles charros",
        options: [
          { label: "Asada", price: 115 },
          { label: "Pastor", price: 100 },
          { label: "Arrachera", price: 150 },
          { label: "Surtida", price: 120 }
        ],
        image: img("1551504734-5ee1c4a1479b")
      }
    ]
  },

  // ================= GRINGAS Y QUESADILLAS =================
  {
    category: "Gringas y quesadillas",
    items: [
      { name: "Gringa de pastor", tags: ["popular"], description: "Tortilla de harina, queso gratinado y pastor con piña", price: 55, image: img("1618040996337-56904b7850b9") },
      { name: "Gringa de asada", description: "Tortilla de harina, queso gratinado y asada", price: 60, image: img("1618040996337-56904b7850b9") },
      {
        name: "Quesadilla",
        tags: ["vegetariano"],
        description: "Tortilla de maíz o harina con queso",
        price: 35,
        extras: { label: "Agrega guisado", price: 15, items: ["Asada", "Pastor", "Chorizo"] },
        image: img("1618040996337-56904b7850b9")
      },
      { name: "Volcán", tags: ["nuevo"], description: "Tostada con queso gratinado y carne al gusto", price: 30, image: img("1599974579688-8dbdd335c77f") }
    ]
  },

  // ================= PARA COMPARTIR =================
  {
    category: "Para compartir",
    items: [
      {
        name: "Parrillada",
        tags: ["popular"],
        description: "Arrachera en tasajo picaña en tasajo, chistorra, chorizo corona, quesadilla, sope, queso fundido, nopales, cebolla cambray, chile jalapeño y guacamole",
        price: 850,
        image: img("1544025162-d76694265947")
      },
      {
        name: "Media parrillada",
        price: 500,
        image: img("1544025162-d76694265947")
      },
      { name: "Queso fundido con chorizo", tags: ["picante"], description: "Con tortillas de harina", price: 95, image: img("1513456852971-30c0b8199d4d") },
      { name: "Nachos", tags: ["picante"], description: "Totopos con queso, frijoles, pico de gallo, crema y jalapeños", price: 90, image: img("1513456852971-30c0b8199d4d") },
      { name: "Papas a la francesa", tags: ["vegetariano"], price: 60, image: img("1573080496219-bb080dd4f877") }
    ]
  },

  // ================= BEBIDAS =================
  {
    category: "Bebidas",
    items: [
      {
        name: "Agua fresca",
        options: [
          { label: "Medio litro", price: 25 },
          { label: "Litro", price: 40 }
        ],
        note: "Jamaica, horchata o del día",
        image: img("1556679343-c7306c1976bc")
      },
      { name: "Limonada natural", price: 35, image: img("1621263764928-df1444c5e859") },
      { name: "Limonada mineral", tags: ["nuevo"], price: 40, image: img("1513558161293-cdaf765ed2fd") },
      { name: "Refresco de lata", price: 28, image: img("1622483767028-3f66f32aef97") }
    ]
  },

  // ================= CAFÉS =================
  {
    category: "Cafés",
    items: [
      { name: "Café americano", price: 35, image: img("1514432324607-a09d9b4aefdd") },
      { name: "Café de olla", description: "Con canela y piloncillo", price: 35, image: img("1495474472287-4d71bcdd2085") },
      { name: "Capuchino", price: 50, image: img("1509042239860-f550ce710b93") },
      { name: "Latte", price: 50, image: img("1572442388796-11668a67e53d") },
      { name: "Chocolate caliente", price: 45, image: img("1542990253-0d0f5be5f0ed") },
      {
        name: "Frappé",
        tags: ["popular", "nuevo"],
        options: ["Moka", "Cajeta", "Vainilla", "Oreo"],
        price: 65,
        image: img("1461023058943-07fcbe16d735")
      }
    ]
  },

  // ================= POSTRES =================
  {
    category: "Postres",
    items: [
      { name: "Churros con cajeta", tags: ["popular"], description: "Orden de 4 piezas", price: 45, image: img("1624371414361-e670edf4898d") },
      { name: "Pastel de chocolate", description: "Rebanada", price: 55, image: img("1578985545062-69928b1d9587") }
    ]
  }
];
