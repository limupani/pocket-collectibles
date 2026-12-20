import { useEffect, useMemo, useReducer } from 'react'
import { products } from '../data/products'
import { STORE } from '../config/store'
import { CartContext } from './cartContext'
import { CART_ACTIONS, cartReducer, resolveCartItems } from './cartReducer'

const STORAGE_KEY = 'pocket-collectibles-cart'

// Load the saved cart (if any) so a page refresh keeps it.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, [], loadCart)

  // Save on every change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable (private mode etc.) — cart still works for this visit */
    }
  }, [lines])

  const value = useMemo(() => {
    const items = resolveCartItems(lines, products)
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
    const deliveryFee = items.length ? STORE.delivery.fee : 0 // no charge on an empty cart
    return {
      items,
      totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      deliveryFee,
      grandTotal: subtotal + deliveryFee,
      getQuantity: (id) => items.find((item) => item.id === id)?.quantity ?? 0,

      addItem: (id) => dispatch({ type: CART_ACTIONS.ADD, id }),
      decrementItem: (id) => dispatch({ type: CART_ACTIONS.DECREMENT, id }),
      removeItem: (id) => dispatch({ type: CART_ACTIONS.REMOVE, id }),
      clearCart: () => dispatch({ type: CART_ACTIONS.CLEAR }),
    }
  }, [lines])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
