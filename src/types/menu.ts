export type CategoryId =
  | 'tacos'
  | 'tacos-preparados'
  | 'especialidades'
  | 'combos'
  | 'bebidas'

export type OptionGroupKind =
  | 'radio' // elegir una opción
  | 'proteinas' // elegir N proteínas
  | 'checkbox' // marcar varias
  | 'bebida' // bebida incluida en combo

export interface MenuOption {
  id: string
  label: string
  price?: number
  description?: string
}

export interface OptionGroup {
  id: string
  label: string
  kind: OptionGroupKind
  required?: boolean
  /** Cuántas opciones debe elegir el cliente (solo para 'proteinas'). */
  pick?: number
  /** Máximo de selecciones (solo para 'checkbox'). */
  maxSelect?: number
  hint?: string
  /** Precio de la opción dentro de un combo (ej. +$9 por taco). */
  multiplierLabel?: string
  /** Cuántas veces se cobra el extra (ej. 2 tacos en un combo). */
  multiplier?: number
  options: MenuOption[]
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price?: number
  /** Texto personalizado para mostrar como precio (ej. "150 – 200 MXN") */
  priceLabel?: string
  categoryId: CategoryId
  /** Ruta a la imagen del platillo */
  image?: string
  /** La etiqueta tachada / "Corte del día" no tiene precio fijo. */
  priceNote?: string
  /** Si el precio lo confirma el cliente en caja (corte del día). */
  priceOnRequest?: boolean
  badge?: string
  tag?: 'popular' | 'picante' | 'nuevo' | 'especial' | 'estrella'
  highlight?: boolean
  groups: OptionGroup[]
}

export interface MenuCategory {
  id: CategoryId
  name: string
  tagline: string
}

/* ------------------------------------------------------------------ */
/* Carrito                                                             */
/* ------------------------------------------------------------------ */

export type SelectionKind = 'radio' | 'checkbox' | 'proteinas' | 'bebida'

export interface CartSelection {
  groupId: string
  groupLabel: string
  kind: SelectionKind
  optionId: string
  optionLabel: string
  price: number
}

export interface CartItem {
  /** Id único de la línea (mismo platillo con distintas opciones = líneas distintas). */
  lineId: string
  itemId: string
  name: string
  basePrice: number
  priceOnRequest: boolean
  quantity: number
  selections: CartSelection[]
  /** Suma de extras pagados por este ítem (sin multiplicar por cantidad). */
  extrasUnit: number
  note?: string
  /** Nota tipo "confirmar gramaje" del corte del día. */
  weightNotice?: boolean
}

export interface CartTotals {
  subtotal: number
  itemsWithPrice: number
  hasPriceOnRequest: boolean
}
