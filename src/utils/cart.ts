import type {
  CartItem,
  CartSelection,
  CartTotals,
  MenuItem,
  MenuOption,
  OptionGroup,
} from '../types/menu'

export type SelectionState = Record<string, string[]>

export const emptySelection = (): SelectionState => ({})

export const getUnitPrice = (option: MenuOption, group: OptionGroup): number =>
  (option.price ?? 0) * (group.multiplier ?? 1)

export const selectedCount = (state: SelectionState, groupId: string): number =>
  state[groupId]?.length ?? 0

/** Devuelve true si el grupo ya tiene una selección válida. */
export const isGroupSatisfied = (
  group: OptionGroup,
  state: SelectionState,
): boolean => {
  const count = selectedCount(state, group.id)
  if (group.kind === 'proteinas') return count === (group.pick ?? 1)
  if (!group.required) return true
  return count >= 1
}

/** Grupos obligatorios que aún no se han completado. */
export const pendingGroups = (
  item: MenuItem,
  state: SelectionState,
): OptionGroup[] => item.groups.filter((group) => !isGroupSatisfied(group, state))

export const canSubmit = (item: MenuItem, state: SelectionState): boolean =>
  pendingGroups(item, state).length === 0

/** Alterna una opción respetando el tipo de grupo (radio, checkbox o pick-N). */
export const toggleOption = (
  group: OptionGroup,
  state: SelectionState,
  optionId: string,
): SelectionState => {
  const current = state[group.id] ?? []

  if (group.kind === 'radio' || group.kind === 'bebida') {
    return { ...state, [group.id]: [optionId] }
  }

  if (group.kind === 'proteinas') {
    const limit = group.pick ?? 1
    if (current.includes(optionId)) {
      return { ...state, [group.id]: current.filter((id) => id !== optionId) }
    }
    if (current.length >= limit) {
      const next = [...current.slice(1), optionId]
      return { ...state, [group.id]: next }
    }
    return { ...state, [group.id]: [...current, optionId] }
  }

  if (group.id === 'salsas') {
    if (optionId === 'sin-salsa') {
      return { ...state, [group.id]: current.includes('sin-salsa') ? [] : ['sin-salsa'] }
    }
    const filtered = current.filter((id) => id !== 'sin-salsa')
    const next = filtered.includes(optionId)
      ? filtered.filter((id) => id !== optionId)
      : [...filtered, optionId]
    return { ...state, [group.id]: next }
  }

  const next = current.includes(optionId)
    ? current.filter((id) => id !== optionId)
    : [...current, optionId]

  if (group.maxSelect && next.length > group.maxSelect) return state
  return { ...state, [group.id]: next }
}

/** Convierte el estado del selector en selecciones listas para el carrito. */
export const toCartSelections = (
  item: MenuItem,
  state: SelectionState,
): CartSelection[] =>
  item.groups.flatMap((group) => {
    const ids = state[group.id] ?? []
    return ids.flatMap((optionId) => {
      const option = group.options.find((opt) => opt.id === optionId)
      if (!option) return []
      return [
        {
          groupId: group.id,
          groupLabel: group.label,
          kind: group.kind,
          optionId: option.id,
          optionLabel: option.label,
          price: getUnitPrice(option, group),
        },
      ]
    })
  })

export const buildCartItem = (
  item: MenuItem,
  state: SelectionState,
  quantity: number,
  note?: string,
): CartItem => {
  const selections = toCartSelections(item, state)
  const extrasUnit = selections.reduce((sum, selection) => sum + selection.price, 0)
  const trimmedNote = note?.trim()

  return {
    lineId: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    itemId: item.id,
    name: item.name,
    basePrice: item.price ?? 0,
    priceOnRequest: Boolean(item.priceOnRequest),
    quantity,
    selections,
    extrasUnit,
    note: trimmedNote ? trimmedNote : undefined,
    weightNotice: item.priceOnRequest,
  }
}

export const lineTotal = (line: CartItem): number =>
  (line.basePrice + line.extrasUnit) * line.quantity

export const cartTotals = (lines: CartItem[]): CartTotals =>
  lines.reduce<CartTotals>(
    (acc, line) => ({
      subtotal: acc.subtotal + lineTotal(line),
      itemsWithPrice: acc.itemsWithPrice + (line.priceOnRequest ? 0 : line.quantity),
      hasPriceOnRequest: acc.hasPriceOnRequest || line.priceOnRequest,
    }),
    { subtotal: 0, itemsWithPrice: 0, hasPriceOnRequest: false },
  )

export const cartCount = (lines: CartItem[]): number =>
  lines.reduce((sum, line) => sum + line.quantity, 0)

/** Descripción corta de un ítem del carrito (para el ticket y el resumen). */
export const describeSelections = (line: CartItem): string[] => {
  const grouped = new Map<string, string[]>()
  line.selections.forEach((selection) => {
    const list = grouped.get(selection.groupLabel) ?? []
    const label =
      selection.price > 0
        ? `${selection.optionLabel} (+$${selection.price})`
        : selection.optionLabel
    list.push(label)
    grouped.set(selection.groupLabel, list)
  })
  return [...grouped.entries()].map(([label, values]) => `${label}: ${values.join(', ')}`)
}
