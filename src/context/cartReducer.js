// ─────────────────────────────────────────────────────────────
//  CART LOGIC — pure functions, no React, no UI.
//  The cart only stores { id, quantity }. Names and prices are
//  always read from data/products.js, so price edits apply instantly.
// ─────────────────────────────────────────────────────────────

export const CART_ACTIONS = {
  ADD: 'add',
  DECREMENT: 'decrement',
  REMOVE: 'remove',
  CLEAR: 'clear',
}

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD: {
      const existing = state.find((line) => line.id === action.id)
      if (existing) {
        return state.map((line) =>
          line.id === action.id ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      return [...state, { id: action.id, quantity: 1 }]
    }

    case CART_ACTIONS.DECREMENT:
      return state
        .map((line) => (line.id === action.id ? { ...line, quantity: line.quantity - 1 } : line))
        .filter((line) => line.quantity > 0)

    case CART_ACTIONS.REMOVE:
      return state.filter((line) => line.id !== action.id)

    case CART_ACTIONS.CLEAR:
      return []

    default:
      return state
  }
}

// Join cart lines with product data → full items for display.
// Lines whose product was deleted or is now sold out are dropped.
export function resolveCartItems(lines, products) {
  return lines
    .map((line) => {
      const product = products.find((p) => p.id === line.id)
      if (!product || product.inStock === false) return null
      return { ...product, quantity: line.quantity, lineTotal: product.price * line.quantity }
    })
    .filter(Boolean)
}
