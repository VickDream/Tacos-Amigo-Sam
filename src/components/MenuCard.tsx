import { motion } from 'framer-motion'
import { formatMoney } from '../config/store.config'
import type { MenuItem } from '../types/menu'

interface MenuCardProps {
  item: MenuItem
  onSelect: (item: MenuItem) => void
}

const emojiFor = (item: MenuItem): string => {
  if (item.categoryId === 'bebidas') return '🥤'
  if (item.id.includes('gringa')) return '🫓'
  if (item.id.includes('volcan')) return '🌋'
  if (item.id.includes('torta')) return '🥪'
  if (item.id.includes('alambre')) return '🍳'
  return '🌮'
}

function MenuCard({ item, onSelect }: MenuCardProps) {
  const hasOptions = item.groups.length > 0

  return (
    <motion.article
      className={`menu-card ${item.highlight ? 'menu-card--highlight' : ''}`}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="menu-card__media">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="menu-card__img"
            loading="lazy"
          />
        ) : (
          <span aria-hidden="true">{emojiFor(item)}</span>
        )}
        {item.badge && (
          <span
            className={`menu-card__badge ${
              item.highlight ? 'menu-card__badge--glow' : ''
            }`}
          >
            {item.badge}
          </span>
        )}
      </div>

      <div className="menu-card__body">
        <header className="menu-card__head">
          <h3 className={item.highlight ? 'menu-card__title--featured' : ''}>
            {item.name}
          </h3>
          {item.tag === 'estrella' && (
            <span className="tag tag--star">★ Estrella</span>
          )}
          {item.tag === 'popular' && <span className="tag tag--fire">Popular</span>}
          {item.tag === 'nuevo' && <span className="tag tag--gold">Nuevo</span>}
          {item.tag === 'especial' && <span className="tag tag--gold">Especial</span>}
        </header>

        {item.description && <p className="menu-card__desc">{item.description}</p>}

        {item.priceNote && (
          <p className="menu-card__note">
            <span aria-hidden="true">⚖️</span> {item.priceNote}
          </p>
        )}

        <footer className="menu-card__foot">
          <div className="menu-card__price">
            {item.priceOnRequest ? (
              <span className="price price--ask">Preguntar en caja</span>
            ) : item.priceLabel ? (
              <span className="price">{item.priceLabel}</span>
            ) : (
              <span className="price">{formatMoney(item.price ?? 0)}</span>
            )}
            {hasOptions && <span className="menu-card__hint">Personalizable</span>}
          </div>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onSelect(item)}
          >
            {hasOptions ? 'Personalizar' : 'Agregar'}
          </button>
        </footer>
      </div>
    </motion.article>
  )
}

export default MenuCard
