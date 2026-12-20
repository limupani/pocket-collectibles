# Pocket Collectibles

A lightweight product catalog with a cart, where customers order over WhatsApp.
React + Vite, no other libraries.

## Run it

```bash
npm install
npm run dev      # local dev server → http://localhost:5173
npm run build    # production build → /dist
npm run preview  # preview the production build
```

## Day-to-day edits

| What                                        | File                     |
| ------------------------------------------- | ------------------------ |
| WhatsApp number, delivery fee, message text | `src/config/store.js`    |
| Hero word / sentence                        | `src/config/store.js`    |
| Products (add / remove / price / sold out)  | `src/data/products.js`   |
| Product photos                              | `public/products/`       |
| Logo + favicon                              | `public/logo.png`        |
| Colours, fonts, corner radius               | `src/styles/tokens.css`  |

### Add a product

1. Put a square photo in `public/products/`, e.g. `saturn-pin.jpg` (about 800×800 px, under 200 KB).
2. Add a line to `src/data/products.js`:

```js
{ id: 'pc-009', name: 'Saturn Pin', price: 550, image: '/products/saturn-pin.jpg', category: 'Pins' },
```

Each `id` must be unique and never reused, because saved carts refer to it.
Add `inStock: false` to show a product as sold out.

### Replace the logo

Save the high-res cat logo as `public/logo.png`, replacing the current file (a square image, 512×512 px or larger).
It's used in the header, the browser tab icon and link previews.

## Project structure

```
src/
├── config/store.js          store-wide settings
├── data/products.js         product list
├── styles/                  tokens.css (theme) + global.css
├── utils/
│   ├── formatPrice.js       1800 → "Rs 1,800"
│   └── whatsapp.js          builds the order message + wa.me link
├── context/
│   ├── cartReducer.js       cart rules (pure functions)
│   ├── cartContext.js       React context object
│   └── CartProvider.jsx     cart state, totals, saved in the browser
├── hooks/useCart.js         use the cart from any component
├── components/
│   ├── ui/                  Pill (button), Asterisk
│   ├── layout/              Header, Footer
│   ├── product/             ProductCard, ProductGrid, ProductImage
│   └── cart/                CartDrawer, CartItem, QuantityStepper
├── pages/CatalogPage.jsx
├── App.jsx                  page + cart drawer + Place Order
└── main.jsx                 entry point
```

## Put it online (free)

Before deploying, set your real `whatsappNumber` in `src/config/store.js`.

**Option A: Netlify Drop (no account setup, ~1 minute)**
1. Run `npm run build`.
2. Go to <https://app.netlify.com/drop> and drag the `dist` folder onto the page.
3. You get a live link. Sign in to keep it and to rename the site.
   To update later, build again and drag the new `dist` folder onto your site's **Deploys** page.

**Option B: Vercel or Netlify from GitHub (auto-deploys on every push)**
1. Push this folder to a GitHub repository.
2. Import the repository on <https://vercel.com/new> or <https://app.netlify.com/start>.
3. The settings are detected automatically (build command `npm run build`, output folder `dist`).
   Every `git push` then updates the live site.

After deploying, change `og:image` in `index.html` to the full URL of your logo
(e.g. `https://your-site.netlify.app/logo.png`) so link previews on WhatsApp and Instagram show it.
