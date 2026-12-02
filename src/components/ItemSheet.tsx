import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { formatMoney } from '../config/store.config'
import type { CartItem, MenuItem } from '../types/menu'
import {
  buildCartItem,
  canSubmit,
  emptySelection,
  pendingGroups,
  toggleOption,
  type SelectionState,
} from '../utils/cart'
import OptionGroupField from './OptionGroupField'

interface ItemSheetProps {
  item: MenuItem | null
  onClose: () => void
  onAdd: (line: CartItem) => void
}

function ItemSheet({ item, onClose, onAdd }: ItemSheetProps) {
  const [selection, setSelection] = useState<SelectionState>(emptySelection)
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!item) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  const pending = useMemo(
    () => (item ? pendingGroups(item, selection) : []),
    [item, selection],
  )
  const ready = item ? canSubmit(item, selection) : false

  const extras = useMemo(() => {
    if (!item) return 0
    return item.groups.reduce((sum, group) => {
      const ids = selection[group.id] ?? []
      return (
        sum +
        ids.reduce((acc, id) => {
          const option = group.options.find((opt) => opt.id === id)
          return acc + (option?.price ?? 0) * (group.multiplier ?? 1)
        }, 0)
      )
    }, 0)
  }, [item, selection])

  const unitPrice = (item?.price ?? 0) + extras
  const lineTotal = unitPrice * quantity

  const handleAdd = () => {
    if (!item || !ready) return
    onAdd(buildCartItem(item, selection, quantity, note))
    onClose()
  }

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            className="overlay-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={`Personalizar ${item.name}`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
          >
            <div className="sheet__handle" aria-hidden="true" />

            <div className="sheet__scroll">
              <header className="sheet__head">
                <div className="sheet__head-info">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="sheet__thumb"
                    />
                  )}
                  <div>
                    <h2>{item.name}</h2>
                    {item.description && <p>{item.description}</p>}
                  </div>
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

              {item.priceOnRequest ? (
                <div className="notice notice--gold">
                  <strong>Precio según gramaje en existencia</strong>
                  <span>
                    Este platillo se pesa en barra. Al enviar el pedido, el total se
                    confirma en caja antes de cobrar.
                  </span>
                </div>
              ) : (
                <p className="sheet__base-price">
                  Precio base: <strong>{formatMoney(item.price ?? 0)}</strong>
                </p>
              )}

              {item.groups.map((group) => (
                <OptionGroupField
                  key={group.id}
                  group={group}
                  selected={selection[group.id] ?? []}
                  onToggle={(optionId) =>
                    setSelection((current) => toggleOption(group, current, optionId))
                  }
                />
              ))}

              {item.categoryId !== 'bebidas' && (
                <label className="note-field">
                  <span>Nota para la cocina (opcional)</span>
                  <textarea
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Ej. bien dorado, sin lácteos, etc."
                    rows={2}
                    maxLength={160}
                  />
                </label>
              )}
            </div>

            <footer className="sheet__foot">
              <div className="quantity-stepper" aria-label="Cantidad">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  aria-label="Quitar uno"
                >
                  –
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((value) => value + 1)}
                  aria-label="Agregar uno"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={handleAdd}
                disabled={!ready}
              >
                {ready ? (
                  <>
                    Agregar a mi orden ·{' '}
                    {item.priceOnRequest ? 'Precio en caja' : formatMoney(lineTotal)}
                  </>
                ) : (
                  `Completa: ${pending.map((group) => group.label).join(' y ')}`
                )}
              </button>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ItemSheet
