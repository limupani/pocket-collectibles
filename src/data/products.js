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
  { id: 'pc-002', name: 'F1 - McLaren',     price: 4000,  image: '/products/f1 - mclaren.jpg', category: 'Premium' },
  { id: 'pc-003', name: 'F1 - Sauber',   price: 4000,  image: '/products/f1 - sauber.jpg', category: 'Premium' },
  { id: 'pc-004', name: 'Chevy',   price: 3000,  image: '/products/aero - chevy.jpg', category: 'Premium' },
  { id: 'pc-0050', name: 'Czinger 21C',   price: 1500,  image: '/products/czinger-21c.png', category: 'Silver' },
  { id: 'pc-090', name: 'BMW',   price: 4500,  image: '/products/fnf - bmw.jpg', category: 'Premium', inStock: false},
  { id: 'pc-091', name: 'F1 - Redbull',      price: 5000, image: '/products/f1 - redbull.jpg', category: 'Premium', inStock: false},
  { id: 'pc-092', name: 'F1 - Ferrari',   price: 5000,  image: '/products/f1 - ferrari.jpg', category: 'Premium', inStock: false},
  { id: 'pc-093', name: 'F1 - Alpine',   price: 4000,  image: '/products/f1 - alpine.jpg', category: 'Premium', inStock: false },
  { id: 'pc-094', name: 'F1 - Atlassian',   price: 4000,  image: '/products/f1 - atlassian.jpg', category: 'Premium', inStock: false },
  
]

