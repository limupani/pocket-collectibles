// ─────────────────────────────────────────────────────────────
//  STORE CONFIG — the one place to change store-wide settings.
// ─────────────────────────────────────────────────────────────

export const STORE = {
  name: 'Pocket Collectibles',
  // hero "dictionary entry" at the top of the catalog
  hero: {
    word: 'collectibles',
    wordType: '(n.)',
    definition:
      'Small things you keep on purpose. Browse the shelf, add what you like, and order straight on WhatsApp.',
  },
  logo: '/logo.png', // drop the high-res file into /public with this name

  // WhatsApp number in international format, digits only:
  // country code + number, no "+", spaces or leading 0.
  // e.g. Pakistan 0300 1234567  →  '923001234567'
  whatsappNumber: '923123213551',

  // Flat delivery charge added to every order (in store currency). Set fee: 0 for free delivery.
  delivery: {
    label: 'Standard delivery',
    fee: 300,
  },

  // WhatsApp order message
  order: {
    greeting: "Hi Pocket Collectibles! I'd like to place an order:",
    // blank lines added at the end for the customer to fill in — set [] to remove
    askFor: ['Name', 'Delivery address'],
  },

  currency: {
    code: 'PKR',
    symbol: 'Rs',
    locale: 'en-PK',
  },

  instagram: 'https://instagram.com/pocketcollectibles.pk', // optional, shown in footer
}
