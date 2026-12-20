import { useCallback, useState } from 'react'
import { useCart } from './hooks/useCart'
import { buildOrderMessage, buildWhatsAppUrl } from './utils/whatsapp'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CartDrawer from './components/cart/CartDrawer'
import CatalogPage from './pages/CatalogPage'

export default function App() {
  const cart = useCart()
  const [isCartOpen, setCartOpen] = useState(false)
  const closeCart = useCallback(() => setCartOpen(false), [])

  function placeOrder() {
    const message = buildOrderMessage(cart)
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener')
  }

  return (
    <>
      <Header cartCount={cart.totalQuantity} onCartClick={() => setCartOpen(true)} />
      <CatalogPage />
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} onPlaceOrder={placeOrder} />
    </>
  )
}
