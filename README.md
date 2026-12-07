# Lumen Market — sample e-commerce storefront

A practice project: a small storefront built with plain HTML, CSS and JavaScript. No frameworks, no build step, no external images and no backend.

**This is a practice project built for learning. It is not client work, not a real shop, and no product, price or order here is real.**

## What it does

- Eight fictional products (bags, home, tech, apparel), each drawn as an inline SVG line icon on its own CSS colour tint. No image files.
- Category filter buttons and a text search box that work together, plus a live result count and an empty state.
- Cart drawer with add, increase/decrease quantity, remove, item count badge and subtotal/total.
- Cart persists in `localStorage`, so it survives a page reload.
- Demo checkout form (name, address, card fields) that submits nowhere. It warns not to enter real card details and ends in a confirmation state with a fake order number.
- Keyboard support: `Escape` closes the cart or the checkout, focus returns to the cart button, visible focus rings and labelled controls throughout.
- Responsive layout that drops to two product columns on small phones.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: banner, header, catalog, cart drawer, checkout modal |
| `style.css` | Design tokens, layout, product cards, drawer and modal styles |
| `app.js` | Product data, filtering and search, cart state and rendering, checkout flow |
| `README.md` | This file |

## Run it locally

Open `index.html` in any modern browser. That is it, there is no build step and nothing to install.

## Put it on GitHub Pages

1. Create a new public repository named `sample-ecommerce-store`.
2. Upload the four files to the **root** of the repository (not inside a folder).
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`, then save.
4. Wait a minute or two. The site appears at `https://<your-username>.github.io/sample-ecommerce-store/`.

## Customising

- Products live in the `PRODUCTS` array at the top of `app.js`. Each entry needs `id`, `name`, `price`, `category`, `tint`, `blurb` and an inline SVG `icon`. Add one and it shows up in the grid, the filters and the cart automatically.
- Colours are CSS custom properties at the top of `style.css` (`--brand`, `--accent`, `--paper`, and so on).
- To reset a cart during testing, clear the `lumen-market-cart-v1` key in the browser's local storage.

## Limits

- No real payments, accounts, inventory, taxes or shipping logic.
- The cart is per-browser only; there is no server, so nothing syncs between devices.
- Product data is hard-coded in `app.js`.
