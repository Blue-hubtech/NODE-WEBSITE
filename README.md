# NODE — a front-end-only e-shop demo

A demo furniture & gadgets storefront built with plain **HTML, CSS, and
JavaScript** — no frameworks, no build step, no backend, no database, no
APIs. Everything lives in memory while the tab is open; refresh the page
and the cart, wishlist, filters, and search all reset. That's intentional
— this is a learning project, not a real store.

## Getting started

1. Unzip the whole download (or make sure `index.html`, `style.css`,
   `script.js`, and the `images/` folder are all in the **same folder**).
2. Double-click `index.html` to open it in your browser. That's it — no
   server, no `npm install`, no build step.
3. If you want to publish it, drop the same folder onto any static host
   (GitHub Pages, Firebase Hosting, Netlify, etc.).

**Important:** the `images/` folder has to sit right next to
`index.html`. If you only copy `index.html` on its own, all the product
photos will show as broken images, because they're referenced by
relative path (`images/halo-earbuds-1.jpg`, etc.), not absolute URLs.

## File structure

```
index.html    → page structure/markup only
style.css     → all styling
script.js     → all behaviour (product data, cart, filters, effects…)
images/       → every local product photo, referenced by script.js
```

Kept deliberately as three flat files (plus one images folder) rather
than a framework project, since the goal was learning plain HTML/CSS/JS.

## What's actually in here

### Shop & browsing
- Category sidebar with live counts, search (debounced), sort (price /
  name / rating), and filter chips (New / On sale / Wishlist)
- "Clear filters" appears only when a filter or search is active
- Grid/list view toggle
- "Add all to bag" bulk action for whatever's currently filtered
- Compare tool — pick up to 3 objects and see specs side by side
- Recently viewed strip, related products, skeleton loading state

### Product detail
- Photo gallery with a variant picker for products with multiple shots
- Click the main photo for a fullscreen lightbox
- Star ratings, fake reviews, tag pills (Handmade / Limited run / etc.)
- Live low-stock warnings and a sale countdown on discounted items
- Estimated delivery date, "Buy now" (skips straight to checkout),
  wishlist heart, and a copy-link share button — on both the card and
  in the detail view

### Cart & checkout
- Promo codes (`WELCOME10` = 10% off, `NODE20` = 20% off)
- Free-shipping progress bar, gift wrap, save-for-later
- Undo on remove, animated totals, a live "points you'll earn" preview
- Demo checkout generates a fake order number and logs it to an
  in-memory **order history** panel (nav icon) — gone on refresh, same
  as everything else
- Print a cart summary or copy it as plain text

### Personalization
- Light/dark mode, currency switcher (USD/EUR/GBP), text-size control,
  loyalty points, newsletter signup (front-end only)

### The four "Framer-style" effects, rebuilt in vanilla CSS/JS
- **Liquid background** — blurred gradient blobs drifting behind the
  hero text
- **Dynamic info ticker** — rotating bar at the very top (shipping info,
  a live flash-sale countdown, announcements)
- **Gallery line** — auto-scrolling strip of every product photo
- **Cursor dot trail** — a dot + lagging ring that follow the mouse
  (desktop only, auto-hidden on touch devices and when the OS's
  "reduce motion" setting is on)

### Accessibility & performance details
- Skip-to-content link, visible `:focus-visible` outlines, arrow-key
  navigation through the grid
- Respects `prefers-reduced-motion` — disables blobs, marquee, cursor
  trail, and confetti for anyone who's asked their OS for less motion
- Carousel/ticker/gallery pause while the browser tab is in the
  background, so nothing spins uselessly offscreen
- Keyboard shortcuts: **1–6** jumps categories, **/** or **Ctrl/Cmd+K**
  focuses search, **Esc** closes whatever's open

## Known limitations (by design)

- **No persistence.** Cart, wishlist, orders, filters — all in a plain
  JS object in memory. Refreshing the page clears everything. This was
  an explicit requirement, not an oversight.
- **No backend.** "Checkout" and "newsletter signup" just show a toast
  and log to memory — nothing is actually sent or charged.
- **Six products still use a stock photo.** Signal Ring, Presence
  Sensor, Door Latch, Arc Lamp, Recline Chair, and Stool/Ridge/Modular
  Shelf now have real uploaded photos; **Edge Panel** is still on a
  generic Unsplash fallback since no matching photo has been supplied
  yet. Swap it in `PRODUCTS` in `script.js` (look for `id: "p8"`) the
  same way the others were done — add an `images: [...]` array pointing
  at files in `images/`.
- **Text-size control uses CSS `zoom`,** which Chrome/Edge support
  natively; Firefox and Safari fall back to scaling the root font size
  instead, which is a close but not identical effect.

## Where to make common changes

All product data, prices, specs, and images live in one place:
`script.js`, in the `PRODUCTS` array near the top. Each product is one
object — copy an existing one to add a new product, or edit fields
directly to change a price/description/etc. Categories (with their
color accents) are defined just above it in `CATEGORIES`.

Promo codes: `PROMO_CODES` constant in `script.js`.
Shipping threshold/cost: `SHIPPING_THRESHOLD` / `SHIPPING_COST`.
Flash-sale end time: `FLASH_SALE_END` (defaults to 3 hours from page
load, so it always has something to count down to during a demo).

## Deploying

Any static host works since there's no server-side code:

- **GitHub Pages** — push the folder to a repo, enable Pages in repo
  Settings, point it at the branch/root.
- **Firebase Hosting** — `firebase init hosting`, point it at this
  folder, `firebase deploy`.

Either way, make sure `images/` gets uploaded along with the three
main files — it's easy to forget and end up with broken photos on the
live site.
