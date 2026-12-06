// Menú de la tarde / noche: tacos, antojitos, cafés y bebidas.
//
// Platillos y precios del menú impreso vigente. Las fotos son de prueba
// (de internet) hasta tener fotos propias. Las etiquetas (tags) son de ejemplo.
// La versión anterior está guardada en menuNocheBorrador.js.
//
// Se llena igual que menuManana.js (ver los campos allá).

const img = (id) => `https://images.unsplash.com/photo-${id}`;

// Precios que se repiten en los antojitos con carne
const conCarne = (asada, tripa) => [
  { label: "Asada", price: asada },
  { label: "Chorizo corona", price: asada },
  { label: "Arrachera", price: asada },
  { label: "Tripa", price: tripa },
];

export const menuNoche = [
  // ================= TACOS =================
  {
    category: "Tacos",
    items: [
      { name: "Taco de asada", price: 18, tags: ["popular"], image: img("1599974579688-8dbdd335c77f") },
      { name: "Taco de chorizo corona", price: 18, image: img("1551504734-5ee1c4a1479b") },
      { name: "Taco de arrachera", price: 18, tags: ["popular"], image: img("1613514785940-daed07799d9b") },
      { name: "Taco de panela", price: 18, tags: ["vegetariano"], image: img("1565299585323-38d6b0865b47") },
      { name: "Taco de tripa", price: 20, image: img("1599974579688-8dbdd335c77f") },
      {
        name: "Taco torneado",
        options: [
          { label: "Asada", price: 40 },
          { label: "Chorizo corona", price: 40 },
          { label: "Arrachera", price: 40 },
          { label: "Panela", price: 40 },
          { label: "Tripa", price: 52 },
        ],
        tags: ["nuevo"],
        image: img("1504544750208-dc0358e63f7f"),
      },
    ],
  },

  // ================= ANTOJITOS =================
  {
    category: "Antojitos",
    items: [
      { name: "Quesadilla sencilla", price: 50, tags: ["vegetariano"], image: img("1618040996337-56904b7850b9") },
      { name: "Quesadilla con carne", options: conCarne(68, 79), image: img("1618040996337-56904b7850b9") },
      { name: "Pellizcada sencilla", price: 58, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUqB5pckmfJlh3KCFNUWC2m9lsLUGD6MhuqQ&s" },
      { name: "Pellizcada con carne", options: conCarne(70, 85), image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUqB5pckmfJlh3KCFNUWC2m9lsLUGD6MhuqQ&s" },
      { name: "Vampiro", options: conCarne(51, 65), tags: ["popular"], image: img("1534352956036-cd81e27dd615") },
      { name: "Queso fundido sencillo", price: 109, image: "https://images.squarespace-cdn.com/content/v1/60d10d728559613ed2afb7a7/8466b637-e90a-418d-a49d-df4d5e3d168e/3S6A9690.jpg" },
      {
        name: "Queso fundido con carne",
        options: conCarne(152, 179),
        tags: ["popular"],
        image: "https://images.squarespace-cdn.com/content/v1/60d10d728559613ed2afb7a7/8466b637-e90a-418d-a49d-df4d5e3d168e/3S6A9690.jpg",
      },
    ],
  },

  // ================= CAFÉS =================
  {
    category: "Cafés",
    items: [
      { name: "Café de olla", description: "450 ml", price: 35, image: img("1495474472287-4d71bcdd2085") },
      { name: "Café americano", description: "450 ml", price: 30, image: img("1514432324607-a09d9b4aefdd") },
      {
        name: "Capuchino",
        options: [
          { label: "Original", price: 50 },
          { label: "Crema irlandesa", price: 59 },
          { label: "Avellana", price: 59 },
          { label: "Caramelo", price: 59 },
          { label: "Moka", price: 59 },
          { label: "Vainilla", price: 59 },
        ],
        tags: ["popular"],
        image: img("1509042239860-f550ce710b93"),
      },
      {
        name: "Latte",
        options: [
          { label: "Original", price: 60 },
          { label: "Crema irlandesa", price: 69 },
          { label: "Avellana", price: 69 },
          { label: "Caramelo", price: 69 },
          { label: "Moka", price: 69 },
          { label: "Vainilla", price: 69 },
        ],
        image: img("1572442388796-11668a67e53d"),
      },
      {
        name: "Té chai",
        options: [
          { label: "Original", price: 69 },
          { label: "Coco", price: 72 },
          { label: "Menta", price: 69 },
        ],
        tags: ["nuevo"],
        image: img("1544787219-7f47ccb76574"),
      },
      { name: "Chocolate", price: 69, image: img("1542990253-0d0f5be5f0ed") },
    ],
  },

  // ================= FRAPEADOS =================
  {
    category: "Frapeados",
    items: [
      { name: "Frapeado de mazapán", price: 85, image: img("1461023058943-07fcbe16d735") },
      { name: "Frapeado de Oreo", price: 85, tags: ["popular"], image: img("1572490122747-3968b75cc699") },
      { name: "Frapeado de choco avellana", price: 89, image: img("1572490122747-3968b75cc699") },
      { name: "Frapeado de frutos rojos", price: 89, image: img("1553530666-ba11a7da3888") },
      { name: "Frapeado de caramelo", price: 85, image: img("1461023058943-07fcbe16d735") },
    ],
  },

  // ================= BEBIDAS =================
  {
    category: "Bebidas",
    items: [
      {
        name: "Soda italiana",
        options: [
          { label: "Mora azul y yerbabuena", price: 75 },
          { label: "Pepino, limón y chía", price: 75 },
          { label: "Tropical (maracuyá y pitahaya)", price: 83 },
        ],
        tags: ["nuevo"],
        image: img("1497534446932-c925b458314e"),
      },
      { name: "Limonada", price: 68, image: img("1621263764928-df1444c5e859") },
      { name: "Naranjada", price: 72, image: img("1613478223719-2ab802602423") },
      { name: "Fresada", price: 75, image: img("1499638673689-79a0b5115d87") },
      {
        name: "Agua fresca del día",
        options: [
          { label: "Medio litro", price: 20 },
          { label: "Litro", price: 35 },
        ],
        image: img("1556679343-c7306c1976bc"),
      },
      { name: "Refresco", description: "600 ml, variedad de la Coca", price: 35, image: img("1622483767028-3f66f32aef97") },
      { name: "Agua mineral", description: "Topo Chico", price: 33, image: img("1513558161293-cdaf765ed2fd") },
      { name: "Tonicol", description: "600 ml", price: 38, image: img("1581636625402-29b2a704ef13") },
    ],
  },

  // ================= POSTRES =================
  {
    category: "Postres",
    items: [
      {
        name: "Cheesecake",
        options: [
          { label: "Cajeta", price: 70 },
          { label: "Frutos rojos", price: 75 },
          { label: "Maracuyá", price: 79 },
        ],
        tags: ["popular"],
        image: img("1524351199678-941a58a3df50"),
      },
      {
        name: "Pastel de zanahoria",
        price: 75,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/2021-11-26_15_10_20_A_large_slice_of_carrot_cake_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg/960px-2021-11-26_15_10_20_A_large_slice_of_carrot_cake_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg",
      },
      { name: "Cake irlandés", price: 69, image: img("1571115177098-24ec42ed204d") },
    ],
  },
];
