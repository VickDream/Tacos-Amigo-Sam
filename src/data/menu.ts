import type { MenuCategory, MenuItem, OptionGroup } from "../types/menu";

/* ------------------------------------------------------------------ */
/* Grupos reutilizables                                                */
/* ------------------------------------------------------------------ */

const tortillaGroup: OptionGroup = {
  id: "tortilla",
  label: "Tortilla",
  kind: "radio",
  required: false,
  hint: "Se sirve con tortilla de maíz",
  options: [
    { id: "maiz", label: "Tortilla de maíz", price: 0 },
    { id: "harina", label: "Tortilla de harina", price: 5 },
  ],
};

const quesoGroup: OptionGroup = {
  id: "queso",
  label: "Extras con costo",
  kind: "checkbox",
  hint: "Opcional",
  options: [{ id: "con-queso", label: "Con queso", price: 9 }],
};

const verduraGroup: OptionGroup = {
  id: "verdura",
  label: "Preparación",
  kind: "checkbox",
  hint: "Sin costo · elige cómo lo quieres",
  options: [
    { id: "con-todo", label: "Con todo" },
    { id: "con-nopales", label: "Nopales" },
    { id: "con-jitomate", label: "Jitomate" },
    { id: "con-papa", label: "Papa" },
    { id: "con-cebolla", label: "Cebolla Caramelizada" },
    { id: "sin-verdura", label: "Sin Verdura" },
  ],
};

const salsasGroup: OptionGroup = {
  id: "salsas",
  label: "Salsas de la casa",
  kind: "checkbox",
  hint: "Sin costo · puedes elegir varias",
  options: [
    { id: "salsa-jamaica", label: "Salsa Jamaica" },
    { id: "salsa-verde", label: "Salsa Verde" },
    { id: "salsa-pina", label: "Salsa de Piña" },
    // { id: "sin-salsa", label: "Sin salsa" },
  ],
};

const tacoModifiers = (): OptionGroup[] => [
  quesoGroup,
  tortillaGroup,
  verduraGroup,
  salsasGroup,
];

const proteinas = (options: string[]): OptionGroup["options"] =>
  options.map((label) => ({
    id: label
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-"),
    label,
  }));

const drinkGroup = (): OptionGroup => ({
  id: "bebida",
  label: "Bebida incluida",
  kind: "bebida",
  required: true,
  hint: "Elige tu bebida",
  options: [
    { id: "agua-medio", label: "1 Vaso de Agua 1/2 L (diferentes sabores)" },
    { id: "refresco-355", label: "Refresco 355ml" },
  ],
});

const comboExtras = (): OptionGroup[] => [
  {
    id: "extras-combo",
    label: "Mejora tus tacos",
    kind: "checkbox",
    hint: "Precio por taco",
    multiplier: 2,
    multiplierLabel: "por taco",
    options: [
      { id: "combo-queso", label: "Con queso", price: 9 },
      { id: "combo-harina", label: "Tortilla de harina", price: 5 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Categorías                                                          */
/* ------------------------------------------------------------------ */

export const categories: MenuCategory[] = [
  {
    id: "tacos",
    name: "Tacos",
    tagline: "Sencillos, especiales y campechanos",
  },
  {
    id: "tacos-preparados",
    name: "Preparados",
    tagline: "Cargados, con todo el sabor de la plancha",
  },
  {
    id: "especialidades",
    name: "Especialidades",
    tagline: "Volcanes, gringas y tortas",
  },
  { id: "combos", name: "Combos", tagline: "Tacos + bebida al mejor precio" },
  { id: "bebidas", name: "Bebidas", tagline: "Refrescos y aguas frescas" },
];

/* ------------------------------------------------------------------ */
/* Ítems                                                               */
/* ------------------------------------------------------------------ */

export const menuItems: MenuItem[] = [
  /* ----------------------------- TACOS ----------------------------- */
  {
    id: "taco-sam",
    name: "Taco Sam (La Especialidad)",
    description:
      "¡La joya de la casa! Exquisita variedad de carnes, jamón, tocino doradito y piña asada directo de la plancha.",
    price: 57,
    categoryId: "tacos",
    badge: "⭐ Especialidad de la Casa",
    tag: "estrella",
    highlight: true,
    image: "/imgs/taco-sam.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "corte-del-dia-tacos",
    name: "Corte del Día (Premium)",
    description:
      "Cortes finos a la plancha (Ribeye / Sirloin / T-Bone / Costilla Entrecot / Aguja Norteña / Picaña / Tampiqueña / New York). Cada fin de semana varía: pregunta con Amigo Sam cuál fue hoy.",
    categoryId: "tacos",
    priceOnRequest: true,
    priceNote: "Precio según gramaje — Pregunta con Amigo Sam cuál fue hoy",
    badge: "🔥 Ribeye / Sirloin / T-Bone",
    tag: "estrella",
    highlight: true,
    image: "/imgs/corte-del-dia.jpg",
    groups: [
      {
        id: "termino",
        label: "Término de cocción",
        kind: "radio",
        required: true,
        options: proteinas(["Término medio", "Tres cuartos", "Bien cocido"]),
      },
      verduraGroup,
      salsasGroup,
    ],
  },
  {
    id: "taco-sencillo",
    name: "Taco Sencillo",
    description: "Tortilla de maíz, carne a la plancha y cebolla.",
    price: 39,
    categoryId: "tacos",
    tag: "popular",
    image: "/imgs/taco-sencillo.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige tu carne",
        kind: "radio",
        required: true,
        options: proteinas([
          "Bistec",
          "Chorizo",
          "Cecina Natural",
          "Pechuga de Pollo",
        ]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "taco-especial",
    name: "Taco Especial",
    description: "Corte premium a la plancha con cebolla y salsas.",
    price: 49,
    categoryId: "tacos",
    image: "/imgs/taco-especial.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige tu carne",
        kind: "radio",
        required: true,
        options: proteinas([
          "Costilla",
          "Arrachera",
          "Chistorra",
          "Chorizo Argentino",
        ]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "campechano",
    name: "Campechano",
    description: "Dos carnes en un mismo taco. Tú eliges la combinación.",
    price: 49,
    categoryId: "tacos",
    badge: "2 carnes",
    image: "/imgs/campechano.jpg",
    groups: [
      {
        id: "proteinas",
        label: "Elige 2 carnes",
        kind: "proteinas",
        required: true,
        pick: 2,
        hint: "Selecciona exactamente 2",
        options: proteinas(["Bistec", "Cecina", "Chorizo", "Pollo"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "campechano-especial",
    name: "Campechano Especial",
    description: "Dos carnes especiales de la casa a la plancha.",
    price: 59,
    categoryId: "tacos",
    badge: "2 carnes",
    tag: "especial",
    image: "/imgs/campechano-especial.jpg",
    groups: [
      {
        id: "proteinas",
        label: "Elige 2 carnes especiales",
        kind: "proteinas",
        required: true,
        pick: 2,
        hint: "Selecciona exactamente 2",
        options: proteinas([
          "Costilla",
          "Arrachera",
          "Chistorra",
          "Chorizo Argentino",
        ]),
      },
      ...tacoModifiers(),
    ],
  },

  /* ------------------------ TACO PREPARADO ------------------------- */
  {
    id: "al-pastor",
    name: "Al Pastor",
    description: "Pastor a la plancha, piña y cebolla.",
    price: 45,
    categoryId: "tacos-preparados",
    tag: "popular",
    image: "/imgs/al-pastor.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "choriqueso",
    name: "Choriqueso",
    description: "Chorizo con queso fundido.",
    price: 50,
    categoryId: "tacos-preparados",
    image: "/imgs/choriqueso.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "queso-carne",
    name: "Queso Carne Bistec",
    description: "Bistec con queso derretido.",
    price: 50,
    categoryId: "tacos-preparados",
    image: "/imgs/queso-carne.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "hawaiano",
    name: "Hawaiano",
    description: "Bistec, jamón, piña y queso.",
    price: 57,
    categoryId: "tacos-preparados",
    image: "/imgs/hawaiano.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "alambre",
    name: "Alambre",
    description: "Pollo o bistec, tocino, pimiento y queso.",
    price: 57,
    categoryId: "tacos-preparados",
    image: "/imgs/alambre.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige la proteína",
        kind: "radio",
        required: true,
        options: proteinas(["Pollo", "Bistec"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "taco-sam",
    name: "Taco Sam (La Especialidad)",
    description:
      "¡La especialidad de la casa! Variedad de carnes selectas, jamón, tocino y piña asada.",
    price: 57,
    categoryId: "tacos-preparados",
    badge: "⭐ Especialidad de la Casa",
    tag: "estrella",
    highlight: true,
    image: "/imgs/taco-sam.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "pollito-tropical",
    name: "Pollito Tropical",
    description: "Pollo a la plancha con piña y queso.",
    price: 65,
    categoryId: "tacos-preparados",
    image: "/imgs/pollito-tropical.jpg",
    groups: [...tacoModifiers()],
  },
  {
    id: "alambre-especial",
    name: "Alambre Especial",
    description:
      "Corte a la plancha: carnes, tocino, pimiento y queso fundido.",
    price: 149,
    categoryId: "tacos-preparados",
    badge: "Corte a la plancha",
    image: "/imgs/alambre-especial.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige la proteína",
        kind: "radio",
        required: true,
        options: proteinas(["Pollo", "Bistec", "Mixto"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "corte-del-dia",
    name: "Corte del Día (Premium)",
    description:
      "Cortes finos a la plancha según disponibilidad (Ribeye, Sirloin, Costilla, Aguja norteña). Cada fin de semana varía los cortes. Pregunta con el Amigo Sam cuál fue el corte de hoy. El precio se confirma al pesar el corte.",
    categoryId: "tacos-preparados",
    priceOnRequest: true,
    priceNote: "Precio según gramaje — Pregunta con Amigo Sam cuál fue hoy",
    badge:
      "🔥 Ribeye / Sirloin / T-Bone / Costilla Entrecot / Aguja Norteña / Picaña / Tampiqueña / New York",
    tag: "estrella",
    highlight: true,
    image: "/imgs/corte-del-dia.jpg",
    groups: [
      {
        id: "termino",
        label: "Término de cocción",
        kind: "radio",
        required: true,
        options: proteinas(["Término medio", "Tres cuartos", "Bien cocido"]),
      },
      verduraGroup,
      salsasGroup,
    ],
  },

  /* ------------------------- ESPECIALIDADES ------------------------ */
  {
    id: "volcan",
    name: "Volcán",
    description: "Tostada crujiente con queso gratinado.",
    price: 57,
    categoryId: "especialidades",
    image: "/imgs/volcan.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige 1 carne",
        kind: "radio",
        required: true,
        options: proteinas(["Bistec", "Chorizo", "Cecina", "Pollo"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "volcan-especial",
    name: "Volcán Especial",
    description: "Tostada con corte especial y queso gratinado.",
    price: 65,
    categoryId: "especialidades",
    image: "/imgs/volcan-especial.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige 1 carne",
        kind: "radio",
        required: true,
        options: proteinas(["Arrachera", "Chistorra", "Costilla"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "gringa",
    name: "Gringa",
    description: "Tortilla de harina, carne y queso fundido.",
    price: 70,
    categoryId: "especialidades",
    tag: "popular",
    image: "/imgs/gringa.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige 1 carne",
        kind: "radio",
        required: true,
        options: proteinas(["Bistec", "Chorizo", "Pollo"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "gringa-especial",
    name: "Gringa Especial",
    description: "Tortilla de harina con carne especial.",
    price: 80,
    categoryId: "especialidades",
    image: "/imgs/gringa-especial.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige 1 carne",
        kind: "radio",
        required: true,
        options: proteinas(["Al Pastor", "Arrachera", "Costilla"]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "torta-pastor",
    name: "Torta de Al Pastor",
    description:
      "En pan crujiente sin verdura. Con queso $80 o sencilla sin queso $70.",
    price: 70,
    categoryId: "especialidades",
    image: "/imgs/torta-pastor.jpg",
    groups: [
      {
        id: "queso-torta",
        label: "Opción de queso",
        kind: "radio",
        required: true,
        options: [
          { id: "sin-queso", label: "Sin queso ($70)", price: 0 },
          { id: "con-queso", label: "Con queso ($80)", price: 10 },
        ],
      },
      {
        id: "ajustes",
        label: "Ingredientes adicionales",
        kind: "checkbox",
        hint: "Sin costo",
        options: [{ id: "sin-aguacate", label: "Sin aguacate" }],
      },
      salsasGroup,
    ],
  },
  {
    id: "torta-especial",
    name: "Torta Especial",
    description: "Combinación de la casa en pan crujiente sin verdura.",
    price: 80,
    categoryId: "especialidades",
    image: "/imgs/torta-especial.jpg",
    groups: [
      {
        id: "proteina",
        label: "Elige tu carne",
        kind: "radio",
        required: true,
        options: proteinas([
          "Bistec",
          "Arrachera",
          "Pollo",
          "Chorizo Argentino",
        ]),
      },
      {
        id: "queso-torta",
        label: "Queso",
        kind: "checkbox",
        hint: "Opcional",
        options: [{ id: "con-queso", label: "Con queso extra", price: 10 }],
      },
      {
        id: "ajustes",
        label: "Ingredientes adicionales",
        kind: "checkbox",
        hint: "Sin costo",
        options: [{ id: "sin-aguacate", label: "Sin aguacate" }],
      },
      salsasGroup,
    ],
  },

  /* ----------------------------- COMBOS ---------------------------- */
  {
    id: "combo-duo",
    name: "Combo Dúo",
    description: "2 tacos + bebida. La proteína se sirve en ambos tacos.",
    price: 99,
    categoryId: "combos",
    tag: "popular",
    image: "/imgs/combo-duo.jpg",
    groups: [
      {
        id: "proteina",
        label: "Proteína de tus 2 tacos",
        kind: "radio",
        required: true,
        options: proteinas(["Bistec", "Cecina", "Chorizo", "Pollo"]),
      },
      drinkGroup(),
      ...comboExtras(),
    ],
  },
  {
    id: "combo-especial",
    name: "Combo Especial",
    description: "2 tacos especiales + bebida.",
    price: 120,
    categoryId: "combos",
    image: "/imgs/combo-especial.jpg",
    groups: [
      {
        id: "proteina",
        label: "Proteína de tus 2 tacos",
        kind: "radio",
        required: true,
        options: proteinas([
          "Costilla",
          "Arrachera",
          "Chistorra",
          "Chorizo Argentino",
        ]),
      },
      drinkGroup(),
      ...comboExtras(),
    ],
  },

  /* ---------------------------- BEBIDAS ---------------------------- */
  {
    id: "refresco-355",
    name: "Refresco 355ml",
    description: "Refresco frío en lata.",
    price: 25,
    categoryId: "bebidas",
    image: "/imgs/refresco-355.jpg",
    groups: [],
  },
  {
    id: "refresco-600",
    name: "Refresco 600ml",
    description: "Refresco frío botella 600ml.",
    price: 30,
    categoryId: "bebidas",
    image: "/imgs/refresco-355.jpg",
    groups: [],
  },
  {
    id: "jugo-embotellado",
    name: "Jugo Embotellado",
    description: "Jugo embotellado de diferentes sabores.",
    price: 30,
    categoryId: "bebidas",
    image: "/imgs/jugo-embotellado.jpg",
    groups: [],
  },
  {
    id: "agua-dia",
    name: "Agua del Día (Diferentes sabores)",
    description: "Agua fresca del día de diferentes sabores.",
    price: 30,
    categoryId: "bebidas",
    image: "/imgs/agua-medio.jpg",
    groups: [
      {
        id: "tamano-agua",
        label: "Tamaño",
        kind: "radio",
        required: true,
        options: [
          { id: "agua-medio", label: "1/2 Litro", price: 0 },
          { id: "agua-litro", label: "1 Litro", price: 20 },
        ],
      },
    ],
  },
];

export const getItemById = (id: string): MenuItem | undefined =>
  menuItems.find((item) => item.id === id);

export const getItemsByCategory = (
  categoryId: MenuCategory["id"],
): MenuItem[] => menuItems.filter((item) => item.categoryId === categoryId);
