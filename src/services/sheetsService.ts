import { sheetsConfig } from "../config/sheets.config";
import type { MenuItem, MenuOption, OptionGroup } from "../types/menu";

export interface CorteDelDiaItem {
  id: string;
  name: string;
  price: number;
}

export interface SheetProductItem {
  name: string;
  cleanName: string;
  price: number;
  description?: string;
}

export interface SheetExtrasMap {
  tortillaHarina?: number;
  quesoTacos?: number;
  quesoTortas?: number;
  comboQuesoUnit?: number;
  comboHarinaUnit?: number;
  aguaLitroExtra?: number;
}

/**
 * Normaliza un texto para comparaciones flexibles (sin acentos, minúsculas, solo alfanuméricos).
 */
export const cleanString = (str: string): string =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

/**
 * Descarga el contenido CSV de una pestaña específica de Google Sheets.
 */
export const fetchTabCsv = async (tabName: string): Promise<string | null> => {
  if (!sheetsConfig.enabled) return null;

  try {
    const freshUrl = `${sheetsConfig.csvExportUrl}&sheet=${encodeURIComponent(
      tabName,
    )}&_t=${Date.now()}`;

    const response = await fetch(freshUrl, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      console.warn(
        `[Google Sheets] Error al descargar pestaña "${tabName}": ${response.status}`,
      );
      return null;
    }

    return await response.text();
  } catch (error) {
    console.warn(
      `[Google Sheets] No se pudo conectar a la pestaña "${tabName}".`,
      error,
    );
    return null;
  }
};

/**
 * Parsea una pestaña estándar de productos (Tacos, Preparados, Especialidades, Combos, Bebidas).
 * Columnas esperadas: [Nombre/Platillo, Precio, Descripción, Opciones...]
 */
export const parseProductsTab = (csvText: string): SheetProductItem[] => {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const products: SheetProductItem[] = [];

  for (const line of lines) {
    const parts = line.split(",").map((p) => p.replace(/^"|"$/g, "").trim());
    if (parts.length < 2) continue;

    const name = parts[0];
    const rawPriceCol = parts[1] || "";

    // Si la celda de precio contiene la palabra "precio" o está vacía, es la cabecera
    if (rawPriceCol.toLowerCase().includes("precio")) continue;

    const rawPrice = rawPriceCol.replace(/[$ ]/g, "").replace(/,/g, "");
    const price = parseFloat(rawPrice);

    // Debe ser un platillo con nombre y precio numérico válido mayor a 0
    if (isNaN(price) || price <= 0 || !name.trim()) continue;

    const description = parts[2] ? parts[2].trim() : undefined;
    const clean = cleanString(name);

    products.push({
      name,
      cleanName: clean,
      price,
      description: description || undefined,
    });
  }

  return products;
};

/**
 * Parsea la pestaña de Cortes del Día.
 */
export const parseCortesTab = (csvText: string): CorteDelDiaItem[] => {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const cortes: CorteDelDiaItem[] = [];

  for (const line of lines) {
    const parts = line.split(",").map((p) => p.replace(/^"|"$/g, "").trim());
    if (parts.length < 2) continue;

    const name = parts[0];
    const rawPriceCol = parts[1] || "";

    if (rawPriceCol.toLowerCase().includes("precio")) continue;

    const rawPrice = rawPriceCol.replace(/[$ ]/g, "").replace(/,/g, "");
    const price = parseFloat(rawPrice);

    if (isNaN(price) || price <= 0 || !name.trim()) continue;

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

  return cortes;
};

/**
 * Parsea la pestaña de "Extras con Costo".
 */
export const parseExtrasTab = (csvText: string): SheetExtrasMap => {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const extras: SheetExtrasMap = {};

  for (const line of lines) {
    const parts = line.split(",").map((p) => p.replace(/^"|"$/g, "").trim());
    if (parts.length < 3) continue;

    const opcion = parts[1] || parts[0];
    const rawPrice = (parts[2] || parts[1] || "")
      .replace(/[$ ]/g, "")
      .replace(/,/g, "");
    const price = parseFloat(rawPrice);
    if (isNaN(price)) continue;

    const clean = cleanString(opcion);

    if (clean.includes("tortilladeharinax2tacos")) {
      extras.comboHarinaUnit = price / 2;
    } else if (clean.includes("conquesox2tacos")) {
      extras.comboQuesoUnit = price / 2;
    } else if (
      clean.includes("tortapastor") ||
      (clean.includes("tortilla") && clean.includes("torta"))
    ) {
      extras.quesoTortas = price;
    } else if (clean.includes("tortilladeharina")) {
      extras.tortillaHarina = price;
    } else if (clean.includes("conqueso")) {
      extras.quesoTacos = price;
    } else if (clean.includes("aguadeldia1litro") || clean.includes("1litro")) {
      extras.aguaLitroExtra = price;
    }
  }

  return extras;
};

/**
 * Parsea la pestaña de "Salsa".
 */
export const parseSalsasTab = (csvText: string): string[] => {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const salsas: string[] = [];

  for (const line of lines) {
    const parts = line.split(",").map((p) => p.replace(/^"|"$/g, "").trim());
    const name = parts[0];
    if (!name) continue;

    const clean = cleanString(name);
    if (clean === "salsas" || clean === "salsa" || clean === "nombre") continue;

    salsas.push(name);
  }

  return salsas;
};

/**
 * Actualiza los grupos de opciones de un platillo con los precios vivos de extras y salsas.
 */
export const updateOptionGroups = (
  groups: OptionGroup[],
  extras: SheetExtrasMap,
  salsas: string[],
): OptionGroup[] => {
  return groups.map((group) => {
    // 1. Grupo de Tortilla
    if (group.id === "tortilla") {
      const harinaPrice = extras.tortillaHarina ?? 5;
      return {
        ...group,
        options: group.options.map((opt) =>
          opt.id === "harina" ? { ...opt, price: harinaPrice } : opt,
        ),
      };
    }

    // 2. Grupo de Queso general (tacos y preparados)
    if (group.id === "queso") {
      const quesoPrice = extras.quesoTacos ?? 9;
      return {
        ...group,
        options: group.options.map((opt) =>
          opt.id === "con-queso" ? { ...opt, price: quesoPrice } : opt,
        ),
      };
    }

    // 3. Grupo de Queso en Tortas
    if (group.id === "queso-torta") {
      const quesoTortaPrice = extras.quesoTortas ?? 10;
      return {
        ...group,
        options: group.options.map((opt) => {
          if (opt.id === "con-queso") {
            return {
              ...opt,
              label: opt.label.includes("(")
                ? `Con queso ($${quesoTortaPrice + 70})`
                : opt.label,
              price: quesoTortaPrice,
            };
          }
          return opt;
        }),
      };
    }

    // 4. Grupo de Mejoras de Combos (x2 tacos)
    if (group.id === "extras-combo") {
      const comboQueso = extras.comboQuesoUnit ?? 9;
      const comboHarina = extras.comboHarinaUnit ?? 5;
      return {
        ...group,
        options: group.options.map((opt) => {
          if (opt.id === "combo-queso") return { ...opt, price: comboQueso };
          if (opt.id === "combo-harina") return { ...opt, price: comboHarina };
          return opt;
        }),
      };
    }

    // 5. Grupo de Tamaño de Agua
    if (group.id === "tamano-agua") {
      const extraLitro = extras.aguaLitroExtra ?? 20;
      return {
        ...group,
        options: group.options.map((opt) =>
          opt.id === "agua-litro" ? { ...opt, price: extraLitro } : opt,
        ),
      };
    }

    // 6. Grupo de Salsas de la casa
    if (group.id === "salsas" && salsas.length > 0) {
      const salsaOptions: MenuOption[] = salsas.map((salsaName) => {
        const slug = salsaName
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\s+/g, "-");
        return {
          id: `salsa-${slug}`,
          label: salsaName.startsWith("Salsa")
            ? salsaName
            : `Salsa ${salsaName}`,
        };
      });

      salsaOptions.push({ id: "sin-salsa", label: "Sin salsa" });

      return {
        ...group,
        options: salsaOptions,
      };
    }

    return group;
  });
};

/**
 * Consulta todas las pestañas de Google Sheets y devuelve el menú enriquecido.
 */
export const fetchFullMenuFromSheets = async (
  defaultItems: MenuItem[],
): Promise<MenuItem[]> => {
  if (!sheetsConfig.enabled) return defaultItems;

  try {
    const { tabs } = sheetsConfig;

    const [
      cortesCsv,
      tacosCsv,
      prepCsv,
      especCsv,
      combosCsv,
      bebidasCsv,
      extrasCsv,
      salsasCsv,
    ] = await Promise.all([
      fetchTabCsv(tabs.cortes),
      fetchTabCsv(tabs.tacos),
      fetchTabCsv(tabs.preparados),
      fetchTabCsv(tabs.especialidades),
      fetchTabCsv(tabs.combos),
      fetchTabCsv(tabs.bebidas),
      fetchTabCsv(tabs.extras),
      fetchTabCsv(tabs.salsas),
    ]);

    const extrasMap = extrasCsv ? parseExtrasTab(extrasCsv) : {};
    const salsasList = salsasCsv ? parseSalsasTab(salsasCsv) : [];

    const sheetTacos = tacosCsv ? parseProductsTab(tacosCsv) : [];
    const sheetPrep = prepCsv ? parseProductsTab(prepCsv) : [];
    const sheetEspec = especCsv ? parseProductsTab(especCsv) : [];
    const sheetCombos = combosCsv ? parseProductsTab(combosCsv) : [];
    const sheetBebidas = bebidasCsv ? parseProductsTab(bebidasCsv) : [];
    const sheetCortes = cortesCsv ? parseCortesTab(cortesCsv) : [];

    const categorySheets: Record<string, SheetProductItem[]> = {
      tacos: sheetTacos,
      "tacos-preparados": sheetPrep,
      especialidades: sheetEspec,
      combos: sheetCombos,
      bebidas: sheetBebidas,
    };

    let corteGroup: OptionGroup | null = null;
    let minCortePrice = 0;
    let maxCortePrice = 0;
    let cortesNames = "";
    let topCortes = "";
    let priceLabelCortes = "";

    if (sheetCortes.length > 0) {
      minCortePrice = Math.min(...sheetCortes.map((c) => c.price));
      maxCortePrice = Math.max(...sheetCortes.map((c) => c.price));
      cortesNames = sheetCortes.map((c) => c.name).join(" / ");
      topCortes = sheetCortes.slice(0, 3).map((c) => c.name).join(" / ");
      priceLabelCortes =
        minCortePrice === maxCortePrice
          ? `${minCortePrice} MXN`
          : `${minCortePrice} – ${maxCortePrice} MXN`;

      corteGroup = {
        id: "tipo-corte",
        label: "Elige tu corte",
        kind: "radio",
        required: true,
        hint: "Elige el corte de tu preferencia",
        options: sheetCortes.map((corte) => ({
          id: corte.id,
          label: corte.name,
          price: corte.price - minCortePrice,
          description: `${corte.price} MXN`,
        })),
      };
    }

    // Taco Sam es la especialidad y aparece tanto en "tacos" como en "tacos-preparados".
    // Unificamos su precio para que si el negocio lo actualiza en cualquiera de las 2 pestañas,
    // ambas categorías de la web muestren el precio actualizado.
    const tacoSamInPrep = sheetPrep.find((s) => s.cleanName.includes("tacosam"));
    const tacoSamInTacos = sheetTacos.find((s) => s.cleanName.includes("tacosam"));

    let unifiedTacoSam: SheetProductItem | undefined = undefined;
    if (tacoSamInPrep && tacoSamInTacos) {
      if (tacoSamInPrep.price !== 57) {
        unifiedTacoSam = tacoSamInPrep;
      } else if (tacoSamInTacos.price !== 57) {
        unifiedTacoSam = tacoSamInTacos;
      } else {
        unifiedTacoSam = tacoSamInPrep;
      }
    } else {
      unifiedTacoSam = tacoSamInPrep || tacoSamInTacos;
    }

    return defaultItems.map((item) => {
      // 1. Caso especial: Cortes del Día
      if (item.id === "corte-del-dia-tacos" || item.id === "corte-del-dia") {
        if (!corteGroup) return item;

        const otherGroups = updateOptionGroups(
          item.groups.filter((g) => g.id !== "tipo-corte"),
          extrasMap,
          salsasList,
        );

        return {
          ...item,
          price: minCortePrice,
          priceLabel: priceLabelCortes,
          priceOnRequest: false,
          priceNote:
            minCortePrice === maxCortePrice
              ? undefined
              : `Elige tu corte: desde $${minCortePrice} hasta $${maxCortePrice} MXN`,
          badge: `🔥 ${topCortes}`,
          description: `Cortes finos a la plancha (${cortesNames}). Precios y disponibilidad actualizados al día.`,
          groups: [corteGroup, ...otherGroups],
        };
      }

      // 2. Platillos estándar: busca en su categoría
      const categoryList = categorySheets[item.categoryId] || [];
      const itemClean = cleanString(item.name);

      let match = categoryList.find((s) => s.cleanName === itemClean);

      // Taco Sam unificado entre Tacos y Preparados
      if (item.id === "taco-sam" || itemClean.includes("tacosam")) {
        if (unifiedTacoSam) {
          match = unifiedTacoSam;
        }
      }

      if (!match && item.id === "agua-dia") {
        match = categoryList.find(
          (s) =>
            s.cleanName.includes("aguadeldia12litro") ||
            s.cleanName.includes("aguadeldia"),
        );
      }

      if (!match) {
        match = [
          ...sheetTacos,
          ...sheetPrep,
          ...sheetEspec,
          ...sheetCombos,
          ...sheetBebidas,
        ].find((s) => s.cleanName === itemClean);
      }

      const updatedGroups = updateOptionGroups(
        item.groups,
        extrasMap,
        salsasList,
      );

      if (match) {
        return {
          ...item,
          price: match.price,
          description: match.description || item.description,
          groups: updatedGroups,
        };
      }

      return {
        ...item,
        groups: updatedGroups,
      };
    });
  } catch (error) {
    console.warn(
      "[Google Sheets] Error al sincronizar el menú completo. Se usarán datos locales.",
      error,
    );
    return defaultItems;
  }
};
