import { motion } from 'framer-motion'
import { formatMoney } from '../config/store.config'

interface StickyOrderBarProps {
  count: number
  subtotal: number
  visible: boolean
  onOpenCart: () => void
}

function StickyOrderBar({ count, subtotal, visible, onOpenCart }: StickyOrderBarProps) {
  return (
    <motion.div
      className="sticky-bar"
      initial={false}
      animate={visible ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      aria-hidden={!visible}
    >
      <button
        type="button"
        className="sticky-bar__button"
        onClick={onOpenCart}
        tabIndex={visible ? 0 : -1}
      >
        <span className="sticky-bar__count">
          {count} {count === 1 ? 'artículo' : 'artículos'}
        </span>
        <span className="sticky-bar__cta">Ver mi orden</span>
        <span className="sticky-bar__total">{formatMoney(subtotal)}</span>
      </button>
    </motion.div>
  )
}

export default StickyOrderBar
