import { useEffect, useRef, useState } from "react";
import { sheetsConfig } from "../config/sheets.config";
import { categories, menuItems as defaultMenuItems } from "../data/menu";
import { fetchFullMenuFromSheets } from "../services/sheetsService";
import type { MenuCategory, MenuItem } from "../types/menu";

export const useMenu = () => {
  const [items, setItems] = useState<MenuItem[]>(defaultMenuItems);
  const [loading, setLoading] = useState(false);
  const lastHashRef = useRef<string>("");

  useEffect(() => {
    let isMounted = true;

    // Función para consultar y aplicar cambios si los hay en cualquier pestaña
    const checkAndUpdateMenu = async (showLoadingState = false) => {
      if (showLoadingState) setLoading(true);

      const updatedItems = await fetchFullMenuFromSheets(defaultMenuItems);
      if (!isMounted) return;

      // Generamos una firma para saber si realmente hubo cambios en precios o grupos
      const currentHash = JSON.stringify(
        updatedItems.map((i) => ({
          id: i.id,
          price: i.price,
          desc: i.description,
          groups: i.groups,
        })),
      );

      if (currentHash !== lastHashRef.current) {
        lastHashRef.current = currentHash;
        setItems(updatedItems);
      }

      if (showLoadingState) setLoading(false);
    };

    // 1. Carga inicial inmediata
    void checkAndUpdateMenu(true);

    // 2. Polling periódico en segundo plano
    const intervalId = setInterval(() => {
      if (document.visibilityState === "visible") {
        void checkAndUpdateMenu(false);
      }
    }, sheetsConfig.refreshIntervalMs);

    // 3. Verificación al regresar a la pestaña del navegador
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        void checkAndUpdateMenu(false);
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
