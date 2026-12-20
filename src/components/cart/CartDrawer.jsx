import { useEffect, useRef } from 'react'
import { STORE } from '../../config/store'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import Asterisk from '../ui/Asterisk'
import Pill from '../ui/Pill'
import CartItem from './CartItem'
import styles from './CartDrawer.module.css'

// Slide-out cart panel. Full screen on phones, side panel on desktop.
// onPlaceOrder opens WhatsApp with the order message (see utils/whatsapp.js).
export default function CartDrawer({ isOpen, onClose, onPlaceOrder }) {
  const { items, totalQuantity, subtotal, deliveryFee, grandTotal, clearCart } = useCart()
  const closeRef = useRef(null)

  // Esc to close, lock page scroll, move focus into the panel.
  useEffect(() => {
    if (!isOpen) return
    const opener = document.activeElement // the Cart button, usually
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus?.()
    }
  }, [isOpen, onClose])

  const isEmpty = items.length === 0

  return (
    <div className={`${styles.root} ${isOpen ? styles.open : ''}`} aria-hidden={!isOpen}>
      <div className={styles.backdrop} onClick={onClose} />

      <aside
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        inert={!isOpen}
      >
        <header className={styles.head}>
          <h2 className={styles.title}>
            Cart <span className={styles.count}>({totalQuantity})</span>
          </h2>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </header>

        {isEmpty ? (
          <div className={styles.empty}>
            <Asterisk size={40} color="var(--ink)" />
            <p className="label">Your cart is empty</p>
            <Pill onClick={onClose}>Browse the catalog</Pill>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>

            <footer className={styles.summary}>
              <div className={styles.row}>
                <span className="label">Subtotal · {totalQuantity} items</span>
                <span className={styles.mono}>{formatPrice(subtotal)}</span>
              </div>
              <div className={styles.row}>
                <span className="label">{STORE.delivery.label}</span>
                <span className={styles.mono}>{deliveryFee ? formatPrice(deliveryFee) : 'Free'}</span>
              </div>
              <div className={`${styles.row} ${styles.totalRow}`}>
                <span className="label">Total</span>
                <span className={styles.total}>{formatPrice(grandTotal)}</span>
              </div>

              <Pill
                variant="solid"
                className={styles.order}
                onClick={onPlaceOrder}
                disabled={!onPlaceOrder}
              >
                <WhatsAppIcon />
                Place order on WhatsApp
              </Pill>
              <p className={`${styles.hint} label`}>Opens WhatsApp with your order ready to send</p>
              <button type="button" className={`${styles.clear} label`} onClick={clearCart}>
                Clear cart
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z" />
    </svg>
  )
}
