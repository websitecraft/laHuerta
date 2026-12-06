// Menú de la mañana: desayunos y platillos caseros.
//
// Platillos y precios del menú impreso vigente. Las fotos son de prueba
// (de internet) hasta tener fotos propias. Las etiquetas (tags) son de ejemplo.
// La versión anterior está guardada en menuMananaBorrador.js.
//
// Campos de cada platillo:
//   name, description, price, image, note,
//   options: ["Opción", ...]  o  [{ label: "Opción", price: 85 }, ...]
//   extras:  { label, price, items: [...] }
//   tags:    ["popular", "nuevo", "picante", "vegetariano"]

const img = (id) => `https://images.unsplash.com/photo-${id}`;

export const menuManana = [
  // ================= ENTRADAS =================
  {
    category: "Entradas",
    items: [
      {
        name: "Plato de jocoque",
        description: "250 gramos, con totopos para acompañar",
        price: 60,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfHAqQIJaG7xNEtCxCofxNCNblqc98HKMrSA&s",
      },
      {
        name: "Plato de fruta de temporada",
        description: "300 gramos",
        price: 50,
        tags: ["vegetariano"],
        extras: {
          label: "Extras para tu fruta",
          price: 15,
          items: ["Miel", "Lechera", "Arándanos", "Coco rallado", "Almendra", "Maple"],
        },
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr6-AQrjZiGZMSpL2I683JT5YpiJKEVk5xuA&s",
      },
      {
        name: "Bowl de fruta con yogurt y granola",
        description: "450 gramos de fruta de temporada con yogurt natural y granola",
        price: 75,
        tags: ["vegetariano"],
        extras: {
          label: "Extras para tu fruta",
          price: 15,
          items: ["Miel", "Lechera", "Arándanos", "Coco rallado", "Almendra", "Maple"],
        },
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777",
      },
      {
        name: "Mollete sencillo",
        description: "2 mitades de bolillo con frijol y queso gratinado, acompañados de salsa mexicana",
        price: 50,
        image: "https://i.pinimg.com/736x/3f/65/be/3f65bed55cd8d46136c19d14eed49894.jpg",
      },
      {
        name: "Mollete azucarado",
        description: "2 mitades de bolillo con mantequilla, azúcar y canela",
        note: "Opcional con lechera",
        price: 50,
        image: "https://img.freepik.com/fotos-premium/molletes-dulces-bolillo-mantequilla-azucar-comida-tradicional-mexicana_338367-3107.jpg",
      },
      {
        name: "Mollete especial",
        description: "2 mitades de bolillo con frijol, queso gratinado, arrachera o fajitas de pollo con salsa mexicana",
        price: 75,
        tags: ["popular"],
        image: "https://editorialtelevisa.brightspotcdn.com/4e/c3/253d03ab47f9b20ec754eb6ae0d9/molletes-de-chorizo-y-queso.JPG",
      },
      {
        name: "Quesadilla sencilla",
        description: "Tortilla de maíz o harina rellena de queso gratinado, con ensalada verde y salsas para acompañar",
        price: 40,
        tags: ["vegetariano"],
        image: "https://i.blogs.es/1def98/1366_2000-9-/450_1000.jpg",
      },
      {
        name: "Quesadilla de guisado",
        description: "Quesadilla de queso gratinado con guisado a tu elección, ensalada verde y salsas para acompañar",
        price: 50,
        options: ["Lengua de cerdo en salsa verde", "Carne con chile", "Chicharrón en salsa verde o roja"],
        image: "https://i.ytimg.com/vi/3ibH1Urc_NE/maxresdefault.jpg",
      },
      {
        name: "Quesadilla especial",
        description: "Quesadilla con queso gratinado y arrachera o fajitas de pollo, con ensalada verde y salsas para acompañar",
        price: 60,
        image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9",
      },
    ],
  },

  // ================= HUEVOS =================
  {
    category: "Huevos",
    description: "Huevo extra: $15",
    items: [
      {
        name: "Huevos estrellados o revueltos",
        description: "2 piezas acompañadas de chilaquiles, frijoles y panela",
        price: 110,
        image: img("1525351484163-7529414344d8"),
      },
      {
        name: "Huevos al gusto",
        description: "2 piezas acompañadas de chilaquiles, frijoles y panela",
        price: 115,
        options: ["Con jamón", "A la mexicana", "Rancheros", "Con tocino", "Con chorizo"],
        image: img("1482049016688-2d3e1b311543"),
      },
      {
        name: "Omelette de carnes frías",
        description: "2 piezas de huevo con jamón, salchicha y queso, acompañado de frijoles y ensalada verde",
        price: 100,
        image: "https://images.sabroson.com.mx/insecure/fit/300/300/ce/0/plain/https://sabroson-assests.s3.us-west-2.amazonaws.com/af268c/prods/bWEPP0MM0EnnB5RsuWlzq2H9Zo4WBro8FasDjPO0.jpg@webp",
      },
      {
        name: "Omelette veggie",
        description: "2 piezas de huevo con champiñones, morrón, cebolla, jitomate y espinaca, acompañado de frijoles y ensalada verde",
        price: 125,
        tags: ["vegetariano"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1JHnNSFmCnbFiyawuN-ATy4Ru7ykS8KpYOw&s",
      },
    ],
  },

  // ================= CHILAQUILES =================
  {
    category: "Chilaquiles",
    description: "Salsa a tu elección, rojos o verdes, acompañados de frijoles, crema, cebolla y queso",
    items: [
      {
        name: "Chilaquiles sencillos",
        description: "200 gramos",
        price: 85,
        tags: ["popular", "picante"],
        image: img("1640719028782-8230f1bdc42a"),
      },
      {
        name: "Chilaquiles con huevo",
        description: "2 piezas de huevo revueltos o estrellados",
        price: 100,
        tags: ["popular"],
        image: "https://tofuu.getjusto.com/orioneat-local/resized2/REJdYyCbdDrfueZBr-2400-x.webp",
      },
      {
        name: "Chilaquiles con arrachera o pollo",
        description: "120 gramos de arrachera o pollo",
        price: 125,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbM9gw6tHCRnZkFqw8FbbXuR37tVDPZDfmfw&s",
      },
    ],
  },

  // ================= PLATILLOS LA HUERTA =================
  {
    category: "Platillos Casa Huerta",
    description: "Todos los platillos llevan chilaquiles rojos o verdes y frijoles",
    items: [
      { name: "Lengua de cerdo en salsa verde", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgrkQCv2F5qGg1nNoEMWMYaINY3GfyKrgz8A&s" },
      { name: "Hígado encebollado", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7hTK5oahmHQSmxs-PJ8yXEKvvHjpyoRvc7A&s" },
      { name: "Carne con chile", price: 120, tags: ["picante"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1DTxgVDdYhcu-DHEkVcUHJWcC2R9D7al9yA&s" },
      { name: "Chicharrón en salsa verde o roja", price: 120, tags: ["picante"], image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa8FBFDJsxZEY5Dwe_l0z3BHx5BaGSAeSl5A&s" },
    ],
  },

  // ================= ESPECIALIDADES =================
  {
    category: "Especialidades",
    items: [
      {
        name: "Fajitas de pollo",
        description: "200 gramos de pollo acompañado de chilaquiles rojos o verdes, frijoles, ensalada verde y panela",
        price: 160,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvJT6J2k462yocMybFyRXDwwiwVE_Hb5TTkg&s",
      },
      {
        name: "Arrachera",
        description: "200 gramos de arrachera acompañada de chilaquiles rojos o verdes, frijoles, ensalada verde y chorizo corona",
        price: 165,
        tags: ["popular"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqqOMAgpyevYY-R2qTvcAcSZpkPA1RyYgyiQ&s",
      },
      {
        name: "Desayuno americano",
        description: "2 hotcakes con maple, fruta, 2 piezas de huevo (revuelto o estrellado) y 2 tiras de tocino",
        price: 130,
        tags: ["popular"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp2v8rvzfQVzvgSyd0B8ej1WuaAFYcbgU8Og&s",
      },
    ],
  },

  // ================= DULCE =================
  {
    category: "Dulce",
    description: "Endulzante extra: $15",
    items: [
      {
        name: "Hotcakes",
        description: "2 piezas acompañadas de fresa y plátano, azúcar glas y endulzante a tu elección",
        price: 110,
        options: ["Cajeta", "Lechera", "Miel", "Chocolate", "Maple"],
        tags: ["popular"],
        image: img("1565299543923-37dd37887442"),
      },
      {
        name: "Pan francés",
        description: "2 rebanadas de pan de masa madre con relleno a elección, acompañado de una bola de nieve",
        price: 135,
        options: ["Nutella", "Frutos rojos", "Cajeta"],
        tags: ["nuevo"],
        image: img("1484723091739-30a097e8f929"),
      },
    ],
  },

  // ================= SÁBADOS Y DOMINGOS =================
  {
    category: "Sábados y domingos",
    description: "Solo fines de semana",
    items: [{
        name: "Menudo blanco",
        price: 120,
        tags: ["nuevo"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Bowl_of_menudo_stew.jpg/960px-Bowl_of_menudo_stew.jpg",
      }],
  },

  // ================= BEBIDAS =================
  {
    category: "Bebidas",
    items: [
      {
        name: "Té de sobre",
        description: "400 ml de agua caliente, sabor a elegir",
        price: 25,
        options: ["Té negro", "Manzanilla", "Yerbabuena"],
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3",
      },
      { name: "Café de olla", description: "Con refill", price: 45, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },
      { name: "Café americano", description: "Con refill", price: 40, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd" },
      { name: "Café descafeinado soluble", description: "Con refill", price: 30, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574" },
      {
        name: "Vaso de leche",
        description: "335 ml, fría o caliente (entera o deslactosada)",
        price: 28,
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150",
      },
      { name: "Agua fresca del día", description: "Con refill", price: 30, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87" },
      {
        name: "Jugos",
        description: "335 ml",
        price: 48,
        options: ["Naranja", "Zanahoria", "Betabel", "Verde", "Combinado"],
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba",
      },
      {
        name: "Licuados",
        description: "530 ml, con leche entera o deslactosada",
        price: 55,
        options: ["Frutos rojos", "Plátano", "Fresa", "Manzana canela"],
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888",
      },
      {
        name: "Chocomilk",
        description: "530 ml, con leche entera o deslactosada",
        price: 55,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
      },
      { name: "Refresco de la Coca", description: "600 ml", price: 30, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97" },
      { name: "Tonicol", description: "355 ml", price: 25, image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" },
    ],
  },
];
