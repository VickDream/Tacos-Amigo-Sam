import { AnimatePresence, motion } from "framer-motion";
import { formatMoney } from "../config/store.config";
import type { CartItem } from "../types/menu";
import { describeSelections } from "../utils/cart";
// Icons
import { Trash2, Scale, NotebookPen } from "lucide-react";

interface CartDrawerProps {
  open: boolean;
  lines: CartItem[];
  subtotal: number;
  hasPriceOnRequest: boolean;
  onClose: () => void;
  onChangeQuantity: (lineId: string, delta: number) => void;
  onRemove: (lineId: string) => void;
  onContinue: () => void;
}

function CartDrawer({
  open,
  lines,
  subtotal,
  hasPriceOnRequest,
  onClose,
  onChangeQuantity,
  onRemove,
  onContinue,
}: CartDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="overlay-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mi orden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
          >
            <header className="drawer__head">
              <div>
                <p className="eyebrow">Tu pedido</p>
                <h2>Mi orden</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={onClose}
                aria-label="Cerrar"
              >
                ✕
              </button>
            </header>

            <div className="drawer__body">
              {lines.length === 0 ? (
                <div className="empty-state">
                  <img
                    src="/imgs/taco-logo.jpg"
                    alt="Tacos Amigo Sam"
                    className="empty-state__img"
                  />
                  <p>Tu orden está vacía.</p>
                  <small>Agrega unos ricos tacos de asada y volvemos.</small>
                </div>
              ) : (
                <ul className="order-list">
                  {lines.map((line) => (
                    <motion.li
                      key={line.lineId}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="order-line"
                    >
                      <div className="order-line__top">
                        <h3>
                          {line.name}
                          {line.priceOnRequest && (
                            <span className="tag tag--gold">
                              Precio en caja
                            </span>
                          )}
                        </h3>
                        <button
                          type="button"
                          className="icon-button icon-button--sm"
                          onClick={() => onRemove(line.lineId)}
                          aria-label={`Eliminar ${line.name}`}
                        >
                          <Trash2 />
                        </button>
                      </div>

                      <ul className="order-line__details">
                        {describeSelections(line).map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                        {line.weightNotice && (
                          <li className="order-line__warn">
                            <Scale /> Confirmar gramaje en caja
                          </li>
                        )}
                        {line.note && (
                          <li>
                            <NotebookPen /> {line.note}
                          </li>
                        )}
                      </ul>

                      <div className="order-line__foot">
                        <div className="quantity-stepper quantity-stepper--sm">
                          <button
                            type="button"
                            onClick={() => onChangeQuantity(line.lineId, -1)}
                            aria-label="Quitar uno"
                          >
                            –
                          </button>
                          <span>{line.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onChangeQuantity(line.lineId, 1)}
                            aria-label="Agregar uno"
                          >
                            +
                          </button>
                        </div>
                        <strong className="order-line__price">
                          {line.priceOnRequest
                            ? "Por definir"
                            : formatMoney(
                                (line.basePrice + line.extrasUnit) *
                                  line.quantity,
                              )}
                        </strong>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="drawer__foot">
              <div className="total-row">
                <span>Total estimado</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>
              {hasPriceOnRequest && (
                <p className="drawer__helper">
                  ⚖️ Incluye platillos por peso: el precio final se confirma en
                  caja.
                </p>
              )}
              <button
                type="button"
                className="btn btn--primary btn--block"
                disabled={lines.length === 0}
                onClick={onContinue}
              >
                Continuar con la entrega
              </button>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
