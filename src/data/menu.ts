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
  label: "Verdura",
  kind: "checkbox",
  hint: "Sin costo · elige tu preparación",
  options: [
    { id: "con-todo", label: "Con todo" },
    { id: "sin-cebolla", label: "Sin cebolla" },
    { id: "sin-cilantro", label: "Sin cilantro" },
  ],
};

const salsasGroup: OptionGroup = {
  id: "salsas",
  label: "Salsas de la casa",
  kind: "checkbox",
  hint: "Sin costo · puedes elegir varias",
  options: [
    { id: "salsa-roja", label: "Salsa roja" },
    { id: "salsa-verde", label: "Salsa verde" },
    { id: "salsa-piña", label: "Salsa de piña" },
    { id: "limones", label: "Limones" },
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
    { id: "agua-medio", label: "1 Vaso de Agua 1/2 L" },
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
  { id: "bebidas", name: "Bebidas", tagline: "Bien frías" },
];

/* ------------------------------------------------------------------ */
/* Ítems                                                               */
/* ------------------------------------------------------------------ */

export const menuItems: MenuItem[] = [
  /* ----------------------------- TACOS ----------------------------- */
  {
    id: "taco-sencillo",
    name: "Taco Sencillo",
    description: "Tortilla de maíz, carne a la plancha, cebolla y cilantro.",
    price: 39,
    categoryId: "tacos",
    tag: "popular",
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
    description: "Corte premium a la plancha con verdura fresca.",
    price: 49,
    categoryId: "tacos",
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
    groups: [
      {
        id: "proteinas",
        label: "Elige 2 carnes",
        kind: "proteinas",
        required: true,
        pick: 2,
        hint: "Selecciona exactamente 2",
        options: proteinas([
          "Bistec",
          "Cecina",
          "Chorizo",
          "Chuleta Ahumada",
          "Pollo",
        ]),
      },
      ...tacoModifiers(),
    ],
  },
  {
    id: "campechano-especial",
    name: "Campechano Especial",
    description: "Dos carnes especiales de la casa.",
    price: 59,
    categoryId: "tacos",
    badge: "2 carnes",
    tag: "especial",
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
    description: "Trompo, piña, cebolla y cilantro.",
    price: 45,
    categoryId: "tacos-preparados",
    tag: "popular",
    groups: [...tacoModifiers()],
  },
  {
    id: "choriqueso",
    name: "Choriqueso",
    description: "Chorizo con queso fundido.",
    price: 50,
    categoryId: "tacos-preparados",
    groups: [...tacoModifiers()],
  },
  {
    id: "queso-carne",
    name: "Queso Carne Bistec",
    description: "Bistec con queso derretido.",
    price: 50,
    categoryId: "tacos-preparados",
    groups: [...tacoModifiers()],
  },
  {
    id: "hawaiano",
    name: "Hawaiano",
    description: "Bistec, jamón, piña y queso.",
    price: 57,
    categoryId: "tacos-preparados",
    groups: [...tacoModifiers()],
  },
  {
    id: "alambre",
    name: "Alambre",
    description: "Pollo o bistec, tocino, pimiento y queso.",
    price: 57,
    categoryId: "tacos-preparados",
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
    name: "Taco Sam",
    description: "Variedad de carnes, jamón, tocino y piña.",
    price: 57,
    categoryId: "tacos-preparados",
    tag: "nuevo",
    groups: [...tacoModifiers()],
  },
  {
    id: "pollito-tropical",
    name: "Pollito Tropical",
    description: "Pollo a la plancha con piña y queso.",
    price: 65,
    categoryId: "tacos-preparados",
    groups: [...tacoModifiers()],
  },
  {
    id: "alambre-especial",
    name: "Alambre Especial",
    description: "Para compartir: carnes, tocino, pimiento y queso.",
    price: 149,
    categoryId: "tacos-preparados",
    badge: "Para compartir",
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
    name: "Corte del Día",
    description:
      "Corte a la parrilla según disponibilidad. El precio se confirma al pesar el corte.",
    categoryId: "tacos-preparados",
    priceOnRequest: true,
    priceNote: "Precio según gramaje en existencia — Preguntar en caja",
    badge: "Precio variable",
    tag: "especial",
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
    description: "Pastor, queso, aguacate, cebolla y cilantro.",
    price: 70,
    categoryId: "especialidades",
    groups: [
      {
        id: "ajustes",
        label: "Quitar ingredientes",
        kind: "checkbox",
        hint: "Sin costo",
        options: [
          { id: "sin-cebolla", label: "Sin cebolla" },
          { id: "sin-cilantro", label: "Sin cilantro" },
          { id: "sin-aguacate", label: "Sin aguacate" },
        ],
      },
      salsasGroup,
    ],
  },
  {
    id: "torta-especial",
    name: "Torta Especial",
    description: "Combinación de la casa en pan crujiente.",
    price: 80,
    categoryId: "especialidades",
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
        id: "ajustes",
        label: "Quitar ingredientes",
        kind: "checkbox",
        hint: "Sin costo",
        options: [
          { id: "sin-cebolla", label: "Sin cebolla" },
          { id: "sin-cilantro", label: "Sin cilantro" },
          { id: "sin-aguacate", label: "Sin aguacate" },
        ],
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
    groups: [
      {
        id: "proteina",
        label: "Proteína de tus 2 tacos",
        kind: "radio",
        required: true,
        options: proteinas([
          "Bistec",
          "Cecina",
          "Chorizo",
          "Pollo",
          "Chuleta Ahumada",
        ]),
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
    description: "Bien frío.",
    price: 25,
    categoryId: "bebidas",
    groups: [],
  },
  {
    id: "refresco-600",
    name: "Refresco 600ml",
    description: "Bien frío, para compartir.",
    price: 30,
    categoryId: "bebidas",
    groups: [],
  },
  {
    id: "jugo-embotellado",
    name: "Jugo Embotellado",
    description: "Sabor del día.",
    price: 30,
    categoryId: "bebidas",
    groups: [],
  },
  {
    id: "agua-medio",
    name: "Agua del Día 1/2 L",
    description: "Natural o de sabor.",
    price: 30,
    categoryId: "bebidas",
    groups: [],
  },
  {
    id: "agua-litro",
    name: "Agua del Día 1 L",
    description: "Natural o de sabor.",
    price: 50,
    categoryId: "bebidas",
    groups: [],
  },
];

export const getItemById = (id: string): MenuItem | undefined =>
  menuItems.find((item) => item.id === id);

export const getItemsByCategory = (
  categoryId: MenuCategory["id"],
): MenuItem[] => menuItems.filter((item) => item.categoryId === categoryId);
