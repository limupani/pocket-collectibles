// ─────────────────────────────────────────────────────────────
//  PRODUCTS — add, remove or edit items here. No UI changes needed.
//
//  id        unique string (used by the cart — never reuse one)
//  name      shown on the card and in the WhatsApp message
//  price     number, in the store currency (see config/store.js)
//  image     path inside /public, e.g. '/products/my-item.jpg'
//            leave '' to show the built-in placeholder
//  category  optional label shown on the card
//  inStock   optional, set to false to disable "Add to cart"
// ─────────────────────────────────────────────────────────────

export const products = [
  { id: 'pc-001', name: 'Enzo Ferrai - Boulveard',      price: 4500, image: '/products/boulveard - enzo.jpg', category: 'Premium' },
  { id: 'pc-002', name: 'Retro Robot Keychain',     price: 700,  image: '', category: 'Basic' },
  { id: 'pc-003', name: 'Holo Sticker Pack (10)',   price: 700,  image: '', category: 'Basic' },
  { id: 'pc-004', name: 'Mini Arcade Cabinet',      price: 1500, image: '', category: 'Silver' },
  { id: 'pc-005', name: 'Enamel Pin — Saturn',      price: 3000,  image: '', category: 'Premium' },
  { id: 'pc-006', name: 'Blind Box — Space Series', price: 3000, image: '', category: 'Premium' },
  { id: 'pc-007', name: 'Acrylic Standee — Ghost',  price: 3000,  image: '', category: 'Premium' },
  { id: 'pc-008', name: 'Vintage Trading Card',     price: 3000, image: '', category: 'Premium', inStock: false },
]
