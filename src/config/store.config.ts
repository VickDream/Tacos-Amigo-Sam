export type FulfillmentMode = "mesa" | "fila" | "llevar";

export interface FulfillmentSelection {
  mode: FulfillmentMode;
  table?: string;
  name?: string;
}

export interface FulfillmentOption {
  id: FulfillmentMode;
  title: string;
  description: string;
  icon: "table" | "queue" | "bag";
}

/* ------------------------------------------------------------------ */
/* Configuración de la tienda (White-Label)                            */
/* ------------------------------------------------------------------ */

export const storeConfig = {
  name: "Tacos de Asada Amigo Sam",
  shortName: "Amigo Sam",
  tagline: "Parrilla nocturna de asada",
  address: "Calle Aztecas S/N, Col. La Joya, Zinacantepec",
  currency: "MXN",
  /** Número de WhatsApp a 52 dígitos, sin "+", espacios ni guiones. */
  whatsappNumber: "527223508841",
  hours: "Jue a Dom · 6:00 pm – 11:00 pm",
  /** Cobro en persona, siempre. */
  payment: "Cobro en caja (efectivo o transferencia)",
  maxTable: 12,
} as const;

export const theme = {
  colors: {
    background: "#121212",
    surface: "#1E1E1E",
    surfaceElevated: "#262626",
    primary: "#FF5722",
    primaryDeep: "#E64A19",
    secondary: "#FFC107",
    text: "#FAFAFA",
    textMuted: "#A3A3A3",
    border: "rgba(250, 250, 250, 0.08)",
    success: "#22C55E",
  },
  fonts: {
    display: "'Anton', 'Oswald', 'Bebas Neue', system-ui, sans-serif",
    heading: "'Oswald', 'Barlow Condensed', system-ui, sans-serif",
    body: "'Inter', 'Segoe UI', system-ui, sans-serif",
  },
  radii: {
    card: "18px",
    sheet: "24px",
    pill: "999px",
  },
} as const;

export const fulfillmentOptions: FulfillmentOption[] = [
  {
    id: "mesa",
    title: "Comer aquí",
    description: "Elige tu número de mesa",
    icon: "table",
  },
  {
    id: "fila",
    title: "Pedido en fila",
    description: "Mesas llenas: espera tu nombre",
    icon: "queue",
  },
  {
    id: "llevar",
    title: "Para llevar",
    description: "Te llamamos cuando esté listo",
    icon: "bag",
  },
];

export const formatMoney = (value: number): string =>
  `${new Intl.NumberFormat("es-MX", {
    maximumFractionDigits: 0,
  }).format(value)} MXN`;

/* ------------------------------------------------------------------ */
/* Configuración de Google Sheets (Cortes del Día)                    */
/* ------------------------------------------------------------------ */
export { sheetsConfig } from "./sheets.config";
