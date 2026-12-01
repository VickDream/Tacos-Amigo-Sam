import { useCallback, useMemo, useRef, useState } from "react";
import type { CartItem } from "../types/menu";
import type { FulfillmentSelection } from "../config/store.config";
import { cartCount, cartTotals } from "../utils/cart";

export type OverlayId = "cart" | "order" | null;

export function useOrder() {
  const [lines, setLines] = useState<CartItem[]>([]);
  const [fulfillment, setFulfillment] = useState<FulfillmentSelection | null>(
    null,
  );
  const [overlay, setOverlay] = useState<OverlayId>(null);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [bump, setBump] = useState(0);
  const bumpTimer = useRef<number | undefined>(undefined);

  const addLine = useCallback((line: CartItem) => {
    setLines((current) => {
      const existing = current.find((entry) => entry.lineId === line.lineId);
      if (existing) return current;
      return [...current, line];
    });
    setBump((value) => value + 1);
    window.clearTimeout(bumpTimer.current);
    bumpTimer.current = window.setTimeout(() => setBump(0), 450);
  }, []);

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    setLines((current) =>
      current
        .map((line) =>
          line.lineId === lineId
            ? { ...line, quantity: Math.max(0, line.quantity + delta) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const removeLine = useCallback((lineId: string) => {
    setLines((current) => current.filter((line) => line.lineId !== lineId));
  }, []);

  const clearOrder = useCallback(() => {
    setLines([]);
    setFulfillment(null);
  }, []);

  const totals = useMemo(() => cartTotals(lines), [lines]);
  const count = useMemo(() => cartCount(lines), [lines]);

  const openCart = useCallback(() => setOverlay("cart"), []);
  const openOrder = useCallback(() => setOverlay("order"), []);
  const closeOverlay = useCallback(() => setOverlay(null), []);

  const completeOrder = useCallback(() => {
    const now = new Date();
    const id = `SAM-${String(now.getHours()).padStart(2, "0")}${String(
      now.getMinutes(),
    ).padStart(2, "0")}`;
    setLastOrderId(id);
    setLines([]);
    setOverlay(null);
  }, []);

  const dismissSuccess = useCallback(() => setLastOrderId(null), []);

  return {
    lines,
    totals,
    count,
    bump,
    fulfillment,
    setFulfillment,
    overlay,
    openCart,
    openOrder,
    closeOverlay,
    addLine,
    updateQuantity,
    removeLine,
    clearOrder,
    completeOrder,
    lastOrderId,
    dismissSuccess,
  };
}

export type OrderApi = ReturnType<typeof useOrder>;
