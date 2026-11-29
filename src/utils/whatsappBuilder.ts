import {
  formatMoney,
  storeConfig,
  type FulfillmentSelection,
} from "../config/store.config";
import type { CartItem } from "../types/menu";
import { cartTotals, describeSelections } from "./cart";

const EMOJI = {
  plate: "\u{1F37D}\u{FE0F}",
  chair: "\u{1FA91}",
  hourglass: "\u{23F3}",
  person: "\u{1F64B}",
  takeout: "\u{1F961}",
  fire: "\u{1F525}",
  scale: "\u{2696}\u{FE0F}",
  note: "\u{1F4DD}",
  money: "\u{1F4B0}",
  card: "\u{1F4B3}",
  pin: "\u{1F4CD}",
  taco: "\u{1F32E}",
} as const;

const buildDeliveryLines = (fulfillment: FulfillmentSelection): string[] => {
  switch (fulfillment.mode) {
    case "mesa":
      return [
        `${EMOJI.plate} *Modalidad:* Comer aquí`,
        `${EMOJI.chair} *Mesa:* ${fulfillment.table ?? "-"}`,
      ];
    case "fila":
      return [
        `${EMOJI.hourglass} *Modalidad:* Pedido en fila`,
        `${EMOJI.person} *Nombre:* ${fulfillment.name ?? "-"}`,
      ];
    case "llevar":
      return [
        `${EMOJI.takeout} *Modalidad:* Para llevar`,
        `${EMOJI.person} *Nombre:* ${fulfillment.name ?? "-"}`,
      ];
  }
};

export const buildWhatsappMessage = (
  lines: CartItem[],
  fulfillment: FulfillmentSelection,
): string => {
  const totals = cartTotals(lines);
  const now = new Date();
  const orderNumber = `SAM-${String(now.getHours()).padStart(2, "0")}${String(
    now.getMinutes(),
  ).padStart(2, "0")}`;
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  const out: string[] = [];
  out.push(`${EMOJI.fire} *${storeConfig.name.toUpperCase()}*`);
  out.push(`Pedido ${orderNumber}`);
  out.push("");
  out.push(...buildDeliveryLines(fulfillment));
  out.push("");
  out.push(
    `*MI ORDEN* (${itemCount} ${itemCount === 1 ? "artículo" : "artículos"})`,
  );
  out.push("--------------------------------");

  lines.forEach((line, index) => {
    out.push(`${index + 1}. *${line.quantity}x ${line.name}*`);
    describeSelections(line).forEach((detail) => out.push(`   • ${detail}`));

    if (line.weightNotice) {
      out.push(`   ${EMOJI.scale} Confirmar gramaje y precio en caja`);
    }

    if (line.note) {
      out.push(`   ${EMOJI.note} Nota: ${line.note}`);
    }

    if (!line.priceOnRequest) {
      const total = (line.basePrice + line.extrasUnit) * line.quantity;
      out.push(`   Subtotal: ${formatMoney(total)}`);
    } else {
      out.push("   Subtotal: por definir en caja");
    }
    out.push("");
  });

  out.push("--------------------------------");
  out.push(`*Subtotal:* ${formatMoney(totals.subtotal)}`);
  if (totals.hasPriceOnRequest) {
    out.push(
      `${EMOJI.scale} Incluye Corte del Día: precio por gramaje, se confirma en caja.`,
    );
  }
  out.push("");
  out.push(
    `${EMOJI.money} *Total a pagar en caja:* ${formatMoney(totals.subtotal)}`,
  );
  out.push(`${EMOJI.card} *Pago:* ${storeConfig.payment}`);
  out.push("");
  out.push(`${EMOJI.pin} ${storeConfig.address}`);
  out.push(`¡Gracias, compa! ${EMOJI.taco}`);

  return out.join("\n");
};

export const buildWhatsappUrl = (message: string): string =>
  `https://api.whatsapp.com/send?phone=${storeConfig.whatsappNumber}&text=${encodeURIComponent(message)}`;
