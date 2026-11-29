import { motion } from 'framer-motion'
import type { MenuCategory } from '../types/menu'

interface CategoryTabsProps {
  categories: MenuCategory[]
  active: MenuCategory['id']
  onChange: (id: MenuCategory['id']) => void
  countsByCategory: Record<string, number>
}

function CategoryTabs({
  categories,
  active,
  onChange,
  countsByCategory,
}: CategoryTabsProps) {
  return (
    <nav className="category-tabs" aria-label="Categorías del menú">
      {categories.map((category) => {
        const isActive = category.id === active
        return (
          <button
            key={category.id}
            type="button"
            className={`category-tab${isActive ? ' is-active' : ''}`}
            onClick={() => onChange(category.id)}
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.span
                layoutId="category-pill"
                className="category-tab__background"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="category-tab__label">{category.name}</span>
            {countsByCategory[category.id] > 0 && (
              <span className="category-tab__count">
                {countsByCategory[category.id]}
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )
}

export default CategoryTabs
