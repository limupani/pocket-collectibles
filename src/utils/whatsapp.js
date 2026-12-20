import { STORE } from '../config/store'
import { formatPrice } from './formatPrice'

// ─────────────────────────────────────────────────────────────
//  Turns cart items into a WhatsApp order message + link.
//  Edit the wording here (or the greeting in config/store.js).
//  *text* shows as bold in WhatsApp.
// ─────────────────────────────────────────────────────────────

// cart = { items, totalQuantity, subtotal, deliveryFee, grandTotal } from useCart()
export function buildOrderMessage({ items, totalQuantity, subtotal, deliveryFee, grandTotal }) {
  const lines = [STORE.order.greeting, '']

  items.forEach((item, i) => {
    lines.push(`${i + 1}. *${item.name}*`)
    lines.push(`    ${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(item.lineTotal)}`)
  })

  lines.push('')
  lines.push(`Subtotal (${totalQuantity} items): ${formatPrice(subtotal)}`)
  lines.push(`${STORE.delivery.label}: ${deliveryFee ? formatPrice(deliveryFee) : 'Free'}`)
  lines.push(`*Total: ${formatPrice(grandTotal)}*`)

  if (STORE.order.askFor.length) {
    lines.push('')
    STORE.order.askFor.forEach((field) => lines.push(`${field}: `))
  }

  return lines.join('\n')
}

// https://wa.me/<number>?text=<message> — opens the app on phones, WhatsApp Web on desktop.
export function buildWhatsAppUrl(message) {
  const number = String(STORE.whatsappNumber).replace(/\D/g, '') // keep digits only
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
