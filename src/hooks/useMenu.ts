import { useEffect, useRef, useState } from "react";
import { sheetsConfig } from "../config/sheets.config";
import { categories, menuItems as defaultMenuItems } from "../data/menu";
import {
  fetchCortesDelDia,
  updateMenuWithCortes,
} from "../services/sheetsService";
import type { MenuCategory, MenuItem } from "../types/menu";

export const useMenu = () => {
  const [items, setItems] = useState<MenuItem[]>(defaultMenuItems);
  const [loading, setLoading] = useState(false);
  const lastHashRef = useRef<string>("");

  useEffect(() => {
    let isMounted = true;

    // Función para consultar y aplicar cambios si los hay
    const checkAndUpdateCortes = async (showLoadingState = false) => {
      if (showLoadingState) setLoading(true);

      const cortes = await fetchCortesDelDia();
      if (!isMounted) return;

      if (cortes.length > 0) {
        // Generamos una firma para saber si realmente hubo cambios
        const currentHash = JSON.stringify(cortes);

        if (currentHash !== lastHashRef.current) {
          lastHashRef.current = currentHash;
          setItems(updateMenuWithCortes(defaultMenuItems, cortes));
        }
      }

      if (showLoadingState) setLoading(false);
    };

    // 1. Carga inicial inmediata
    void checkAndUpdateCortes(true);

    // 2. Polling periódico en segundo plano
    const intervalId = setInterval(() => {
      // Solo consulta si la pestaña está visible para optimizar recursos
      if (document.visibilityState === "visible") {
        void checkAndUpdateCortes(false);
      }
    }, sheetsConfig.refreshIntervalMs);

    // 3. Verificación al regresar a la pestaña del navegador
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        void checkAndUpdateCortes(false);
      }
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
    };
  }, []);

  const getItemsByCategory = (categoryId: MenuCategory["id"]): MenuItem[] =>
    items.filter((item) => item.categoryId === categoryId);

  return {
    categories,
    items,
    loading,
    getItemsByCategory,
  };
};
