import { sheetsConfig } from "../config/sheets.config";
import type { MenuItem, OptionGroup } from "../types/menu";

export interface CorteDelDiaItem {
  id: string;
  name: string;
  price: number;
}

/**
 * Parsea el texto CSV devuelto por Google Sheets (gviz o exportación estándar).
 * Formato esperado en la hoja:
 * Columna 1: Nombre del corte (ej. "Ribeye", "Sirloin")
 * Columna 2: Precio (ej. " $ 100.00 ", "100")
 */
export const parseCortesCsv = (csvText: string): CorteDelDiaItem[] => {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const cortes: CorteDelDiaItem[] = [];

  for (const line of lines) {
    // Separa por coma considerando comillas
    const parts = line.split(",").map((p) => p.replace(/^"|"$/g, "").trim());
    if (parts.length < 2) continue;

    const name = parts[0];
    const rawPrice = parts[1].replace(/[$ ]/g, "").replace(/,/g, "");
    const price = parseFloat(rawPrice);

    const lowerName = name.toLowerCase();
    const isHeader =
      lowerName.includes("cortes del dia") ||
      lowerName === "cortes" ||
      lowerName === "corte";

    if (!isHeader && name.length > 0 && !isNaN(price) && price > 0) {
      const slug = name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "-");

      cortes.push({
        id: `corte-${slug}`,
        name,
        price,
      });
    }
  }

  return cortes;
};

/**
 * Consulta Google Sheets y devuelve la lista de cortes y precios del día.
 */
export const fetchCortesDelDia = async (): Promise<CorteDelDiaItem[]> => {
  if (!sheetsConfig.enabled) return [];

  try {
    const separator = sheetsConfig.csvExportUrl.includes("?") ? "&" : "?";
    const freshUrl = `${sheetsConfig.csvExportUrl}${separator}_t=${Date.now()}`;
    const response = await fetch(freshUrl, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      console.warn(
        `[Google Sheets] Error al consultar la hoja: ${response.status} ${response.statusText}`,
      );
      return [];
    }

    const csvText = await response.text();
    return parseCortesCsv(csvText);
  } catch (error) {
    console.warn(
      "[Google Sheets] No se pudo conectar con la hoja de cálculo. Se usarán datos locales por defecto.",
      error,
    );
    return [];
  }
};

/**
 * Aplica los cortes y precios dinámicos de Google Sheets a los items de Corte del Día en el menú.
 */
export const updateMenuWithCortes = (
  items: MenuItem[],
  cortes: CorteDelDiaItem[],
): MenuItem[] => {
  if (cortes.length === 0) return items;

  const minPrice = Math.min(...cortes.map((c) => c.price));
  const maxPrice = Math.max(...cortes.map((c) => c.price));
  const cortesNames = cortes.map((c) => c.name).join(" / ");
  const topCortes = cortes.slice(0, 3).map((c) => c.name).join(" / ");

  const priceLabel =
    minPrice === maxPrice
      ? `${minPrice} MXN`
      : `${minPrice} – ${maxPrice} MXN`;

  const corteGroup: OptionGroup = {
    id: "tipo-corte",
    label: "Elige tu corte",
    kind: "radio",
    required: true,
    hint: "Elige el corte de tu preferencia",
    options: cortes.map((corte) => ({
      id: corte.id,
      label: corte.name,
      price: corte.price - minPrice,
      description: `${corte.price} MXN`,
    })),
  };

  return items.map((item) => {
    // Aplica a "corte-del-dia-tacos" y "corte-del-dia"
    if (item.id === "corte-del-dia-tacos" || item.id === "corte-del-dia") {
      const otherGroups = item.groups.filter((g) => g.id !== "tipo-corte");

      return {
        ...item,
        price: minPrice,
        priceLabel,
        priceOnRequest: false,
        priceNote:
          minPrice === maxPrice
            ? undefined
            : `Elige tu corte: desde $${minPrice} hasta $${maxPrice} MXN`,
        badge: `🔥 ${topCortes}`,
        description: `Cortes finos a la plancha (${cortesNames}). Precios y disponibilidad actualizados al día.`,
        groups: [corteGroup, ...otherGroups],
      };
    }
    return item;
  });
};
