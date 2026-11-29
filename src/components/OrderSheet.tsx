import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo } from 'react'
import {
  formatMoney,
  storeConfig,
  type FulfillmentSelection,
} from '../config/store.config'
import type { CartItem } from '../types/menu'
import { describeSelections } from '../utils/cart'
import { buildWhatsappMessage, buildWhatsappUrl } from '../utils/whatsappBuilder'
import FulfillmentSelector from './FulfillmentSelector'

interface OrderSheetProps {
  open: boolean
  lines: CartItem[]
  subtotal: number
  hasPriceOnRequest: boolean
  fulfillment: FulfillmentSelection | null
  onFulfillmentChange: (next: FulfillmentSelection) => void
  onClose: () => void
  onComplete: () => void
}

const isFulfillmentValid = (value: FulfillmentSelection | null): boolean => {
  if (!value) return false
  if (value.mode === 'mesa') return Boolean(value.table)
  return Boolean(value.name && value.name.trim().length >= 2)
}

function OrderSheet({
  open,
  lines,
  subtotal,
  hasPriceOnRequest,
  fulfillment,
  onFulfillmentChange,
  onClose,
  onComplete,
}: OrderSheetProps) {
  const message = useMemo(
    () =>
      fulfillment && lines.length > 0
        ? buildWhatsappMessage(lines, fulfillment)
        : '',
    [lines, fulfillment],
  )

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const ready = lines.length > 0 && isFulfillmentValid(fulfillment)

  const handleSend = () => {
    if (!ready || !fulfillment) return
    window.open(buildWhatsappUrl(message), '_blank', 'noopener,noreferrer')
    onComplete()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar pedido"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal__panel"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            <header className="modal__head">
              <div>
                <p className="eyebrow">Paso final</p>
                <h2>¿Cómo te servimos?</h2>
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

            <div className="modal__body">
              <FulfillmentSelector
                value={fulfillment}
                onChange={onFulfillmentChange}
                maxTable={storeConfig.maxTable}
              />

              <section className="ticket-preview">
                <h3>Resumen del ticket</h3>
                <ul>
                  {lines.map((line) => (
                    <li key={line.lineId}>
                      <div className="ticket-preview__item">
                        <span>
                          {line.quantity}x {line.name}
                        </span>
                        <strong>
                          {line.priceOnRequest
                            ? 'En caja'
                            : formatMoney(
                              (line.basePrice + line.extrasUnit) * line.quantity,
                            )}
                        </strong>
                      </div>
                      <ul className="ticket-preview__details">
                        {describeSelections(line).map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="pay-banner">
                <div>
                  <span>Total a pagar en caja</span>
                  <strong>{formatMoney(subtotal)}</strong>
                </div>
                <p>{storeConfig.payment}</p>
                {hasPriceOnRequest && (
                  <p className="pay-banner__warn">
                    ⚖️ El Corte del Día se cotiza según gramaje; el monto se ajusta en
                    caja.
                  </p>
                )}
              </div>
            </div>

            <footer className="modal__foot">
              <button
                type="button"
                className="btn btn--whatsapp btn--block"
                onClick={handleSend}
                disabled={!ready}
              >
                Enviar pedido por WhatsApp
              </button>
              {!ready && (
                <p className="modal__helper">
                  Completa la modalidad de entrega para enviar.
                </p>
              )}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default OrderSheet
