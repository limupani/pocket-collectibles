import { STORE } from '../config/store'

// 1800 → "Rs 1,800"
export function formatPrice(amount) {
  const { symbol, locale } = STORE.currency
  return `${symbol} ${Number(amount).toLocaleString(locale)}`
}
