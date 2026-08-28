/* =========================================================
   NODE — demo e-shop logic
   Everything here lives in memory only. Refresh the page and
   the cart, wishlist, filters, and search all reset — that's
   intentional, this is a front-end-only demo.
   ========================================================= */

/* ---------- 1. product data ---------- */
const CATEGORIES = {
  audio:    { label: "Audio",       colors: ["#7c5cff", "#22d3ee"], photoId: "photo-1572569979132-b4f10c9ec185" },
  wearable: { label: "Wearables",   colors: ["#ff6cab", "#7c5cff"], photoId: "photo-1551816230-ef5deaed4a26" },
  smart:    { label: "Smart home",  colors: ["#22d3ee", "#2fd67a"], photoId: "photo-1558089687-f282ffcbc126" },
  lighting: { label: "Lighting",    colors: ["#ffb020", "#ff6cab"], photoId: "photo-1601155159513-c65b7391566b" },
  seating:  { label: "Seating",     colors: ["#2fd67a", "#22d3ee"], photoId: "photo-1579101324336-b71150dc9378" },
  surfaces: { label: "Tables & storage", colors: ["#7c5cff", "#ff6cab"], photoId: "photo-1519643381401-22c77e60520e" },
};

function productImg(p, w, h) {
  if (p.images && p.images.length) return p.images[0];
  const id = CATEGORIES[p.cat].photoId;
  return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}
function productGallery(p) {
  return p.images && p.images.length ? p.images : [productImg(p, 900, 600)];
}

const PRODUCTS = [
  { id: "p1",  cat: "audio",    name: "Halo Earbuds",        price: 149, badge: "New",  images: ["images/halo-earbuds-1.jpg"], rating: 4.6, reviewCount: 128, stock: 14, onSale: false, tags: ["Best seller"], desc: "Open-ear buds tuned for all-day wear, with a charging case that doubles as a stand.", specs: { "Battery": "32 hrs total", "Weight": "4.2g each", "Driver": "11mm titanium", "Water rating": "IPX4" } },
  { id: "p2",  cat: "audio",    name: "Column Speaker",      price: 289, badge: null,   images: ["images/column-speaker-pink.jpg", "images/column-speaker-blue.jpg"], rating: 4.4, reviewCount: 76, stock: 6, onSale: true, originalPrice: 329, desc: "A single driver column that fills a room evenly without a subwoofer taking up floor space.", specs: { "Output": "84dB peak", "Input": "Wi-Fi & line-in", "Height": "68cm", "Finish": "Brushed steel" } },
  { id: "p3",  cat: "wearable", name: "Field Watch",         price: 219, badge: "New",  images: ["images/field-watch-1.jpg", "images/field-watch-2.jpg", "images/field-watch-3.jpg"], rating: 4.8, reviewCount: 203, stock: 9, onSale: false, desc: "Mechanical movement, sapphire glass, and a case that's meant to pick up a few scratches.", specs: { "Movement": "Automatic", "Case": "38mm titanium", "Water rating": "100m", "Strap": "Interchangeable" } },
  { id: "p4",  cat: "wearable", name: "Signal Ring",         price: 99,  badge: null,   images: ["images/signal-ring-1.jpg"], rating: 4.3, reviewCount: 54, stock: 3, onSale: false, desc: "Tracks sleep and recovery without a screen to check. Syncs quietly in the background.", specs: { "Battery": "6 days", "Sizes": "5–13", "Material": "Titanium", "Sensors": "HR, temp, motion" } },
  { id: "p5",  cat: "smart",    name: "Presence Sensor",     price: 59,  badge: null,   images: ["images/presence-sensor-1.jpg", "images/presence-sensor-2.jpg"], rating: 4.5, reviewCount: 91, stock: 22, onSale: false, desc: "One sensor per room replaces four separate gadgets — motion, light, temperature and humidity.", specs: { "Range": "8m radius", "Power": "USB-C", "Connectivity": "Thread", "Setup time": "Under 2 min" } },
  { id: "p6",  cat: "smart",    name: "Door Latch",          price: 179, badge: "New",  images: ["images/door-latch-1.jpg", "images/door-latch-2.jpg", "images/door-latch-3.jpg"], rating: 4.2, reviewCount: 47, stock: 11, onSale: true, originalPrice: 209, desc: "Keeps your existing key working while adding keypad and app entry for guests.", specs: { "Battery": "12 months", "Install": "No rewiring", "Backup": "Physical key", "App": "iOS & Android" } },
  { id: "p7",  cat: "lighting", name: "Arc Lamp",            price: 129, badge: null,   images: ["images/arc-lamp-1.jpg", "images/arc-lamp-2.jpg", "images/arc-lamp-3.jpg", "images/arc-lamp-4.jpg", "images/arc-lamp-5.jpg"], rating: 4.7, reviewCount: 65, stock: 8, onSale: false, desc: "One continuous bend of brushed aluminium, dimmable by touch along the arm itself.", specs: { "Bulb": "Integrated LED", "Colour temp": "2700–4000K", "Base": "Weighted steel", "Cable": "2.4m fabric" } },
  { id: "p8",  cat: "lighting", name: "Edge Panel",          price: 89,  badge: null,   rating: 4.1, reviewCount: 33, stock: 17, onSale: false, tags: ["Slim profile"], desc: "A slim light panel that mounts flush to a wall or leans against one, your choice.", specs: { "Size": "40 x 20cm", "Mount": "Wall or freestand", "Control": "App + physical dim", "Power": "12W" } },
  { id: "p9",  cat: "seating",  name: "Recline Chair",       price: 649, badge: "New",  images: ["images/recline-chair-1.jpg", "images/recline-chair-2.jpg", "images/recline-chair-3.jpg", "images/recline-chair-4.jpg", "images/recline-chair-5.jpg"], rating: 4.9, reviewCount: 142, stock: 4, onSale: false, tags: ["Handmade", "Limited run"], desc: "A lounge chair built around a single steel frame, upholstered in a weave that gets softer with use.", specs: { "Frame": "Powder-coated steel", "Seat width": "58cm", "Upholstery": "Recycled wool blend", "Weight limit": "150kg" } },
  { id: "p10", cat: "seating",  name: "Stool Set of Two",    price: 259, badge: null,   images: ["images/stool-1.jpg", "images/stool-2.jpg", "images/stool-3.jpg", "images/stool-4.jpg"], rating: 4.5, reviewCount: 88, stock: 19, onSale: true, originalPrice: 299, desc: "A pair of counter-height stools built around a solid wood frame — pick the upholstered boucle top or the all-wood seat.", specs: { "Material": "Solid walnut / oak", "Height": "65cm seat", "Set of": "2 stools", "Finish": "Natural or dark walnut" } },
  { id: "p11", cat: "surfaces", name: "Ridge Table",         price: 549, badge: null,   images: ["images/ridge-table-1.jpg", "images/ridge-table-2.jpg", "images/ridge-table-3.jpg", "images/ridge-table-4.jpg", "images/ridge-table-5.jpg"], rating: 4.6, reviewCount: 57, stock: 7, onSale: false, tags: ["Handmade", "Made to order"], desc: "A dining table built on a fluted, ridge-carved pedestal base — round or oval top, in oak, walnut, or a matte black finish.", specs: { "Top": "Solid oak or walnut", "Base": "Fluted pedestal", "Shape": "Round or oval", "Seats": "4–6" } },
  { id: "p12", cat: "surfaces", name: "Modular Shelf",       price: 319, badge: "New",  images: ["images/modular-shelf-1.jpg", "images/modular-shelf-2.jpg", "images/modular-shelf-3.jpg", "images/modular-shelf-4.jpg", "images/modular-shelf-5.jpg"], rating: 4.4, reviewCount: 39, stock: 12, onSale: false, desc: "A walnut-veneer shelving system with glass-front cabinet units and open shelving that combine into a wall of storage.", specs: { "Units": "Open shelf + glass cabinet", "Material": "Walnut veneer", "Doors": "Tempered glass", "Assembly": "Modular, tool-free stacking" } },
];

const FEATURED_IDS = ["p9", "p1", "p6", "p11"];

const REVIEW_POOL = [
  { name: "Jordan K.", rating: 5, text: "Better build quality than I expected at this price. Been using it daily for a few weeks now." },
  { name: "Priya S.",  rating: 4, text: "Does exactly what it says on the box. Only wish it came in one more finish." },
  { name: "Marcus T.", rating: 5, text: "Ordered after reading the specs twice — glad I did, it's held up well so far." },
  { name: "Aisha R.",  rating: 4, text: "Simple to set up and looks better in person than in photos." },
];

/* ---------- 2. currency & money ---------- */
const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 },
};
function money(n) {
  const c = CURRENCIES[state.currency];
  const val = Math.round(n * c.rate);
  return `${c.symbol}${val.toLocaleString("en-US")}`;
}

/* Animates an element's displayed number from its current value to a new
   one (used for cart totals and loyalty points). Skips the animation
   entirely if the user has requested reduced motion. */
function animateNumber(el, toRaw, formatFn) {
  if (!el) return;
  const from = Number(el.dataset.rawValue || 0);
  const to = toRaw;
  el.dataset.rawValue = to;
  if (prefersReducedMotion || from === to) {
    el.textContent = formatFn(to);
    return;
  }
  const duration = 450;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = from + (to - from) * eased;
    el.textContent = formatFn(current);
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = formatFn(to);
  }
  requestAnimationFrame(tick);
}

/* ---------- 3. state ---------- */
const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  activeCat: "all",
  cart: [],          // [{ id, qty, giftWrap }]
  savedLater: [],     // [id]
  wishlist: new Set(),
  compare: new Set(),
  orders: [],         // [{ orderId, date, items: [{name, qty, price}], total }]
  recentlyViewed: [], // [id]
  recentSearches: [],
  search: "",
  sort: "default",
  filters: { newOnly: false, saleOnly: false, wishlistOnly: false },
  view: "grid",
  currency: "USD",
  promo: null, // { code, pct }
  giftWrap: false,
  loyaltyPoints: 0,
  currentSection: "shop",
  gridPaintedOnce: false,
};

function svgIcon(name) {
  const icons = {
    plus: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    minus: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>`,
    close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    heart: `<svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
    share: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5"/><path d="M15.4 6.5 8.6 10.5"/></svg>`,
  };
  return icons[name] || "";
}
function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}
function cardGradient(cat) {
  const [a, b] = CATEGORIES[cat].colors;
  return `linear-gradient(135deg, ${a}33, ${b}33)`;
}

/* ---------- 4. toasts ---------- */
function toast(message, opts = {}) {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span>${message}</span>`;
  if (opts.actionLabel && opts.onAction) {
    const btn = document.createElement("button");
    btn.textContent = opts.actionLabel;
    btn.addEventListener("click", () => { opts.onAction(); el.remove(); });
    el.appendChild(btn);
  }
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add("is-visible"));
  setTimeout(() => {
    el.classList.remove("is-visible");
    setTimeout(() => el.remove(), 350);
  }, opts.duration || 3200);
}

/* ---------- 5. confetti ---------- */
function confettiBurst(x, y) {
  if (prefersReducedMotion) return;
  const colors = ["#7c5cff", "#22d3ee", "#ff6cab"];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[i % colors.length];
    document.body.appendChild(p);
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 50;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    p.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random() * 360}deg)`, opacity: 0 },
      ],
      { duration: 600 + Math.random() * 300, easing: "cubic-bezier(.16,1,.3,1)" }
    ).onfinish = () => p.remove();
  }
}

/* ---------- 6. category TOC ---------- */
function renderTOC() {
  const list = document.getElementById("tocList");
  const counts = { all: PRODUCTS.length };
  PRODUCTS.forEach((p) => (counts[p.cat] = (counts[p.cat] || 0) + 1));
  const items = [{ key: "all", label: "All objects" }, ...Object.entries(CATEGORIES).map(([key, c]) => ({ key, label: c.label }))];

  list.innerHTML = items
    .map((item) => `
      <li class="toc-item ${item.key === state.activeCat ? "is-active" : ""}" data-cat="${item.key}">
        <span>${item.label}</span>
        <span class="count">${counts[item.key] || 0}</span>
      </li>`)
    .join("");

  list.querySelectorAll(".toc-item").forEach((el) => {
    el.addEventListener("click", () => {
      state.activeCat = el.dataset.cat;
      renderTOC();
      renderGrid();
    });
  });
}

/* ---------- 7. filtering / sorting ---------- */
function getVisibleProducts() {
  let items = state.activeCat === "all" ? PRODUCTS.slice() : PRODUCTS.filter((p) => p.cat === state.activeCat);

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    items = items.filter((p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || CATEGORIES[p.cat].label.toLowerCase().includes(q));
  }
  if (state.filters.newOnly) items = items.filter((p) => p.badge === "New");
  if (state.filters.saleOnly) items = items.filter((p) => p.onSale);
  if (state.filters.wishlistOnly) items = items.filter((p) => state.wishlist.has(p.id));

  switch (state.sort) {
    case "price-asc": items.sort((a, b) => a.price - b.price); break;
    case "price-desc": items.sort((a, b) => b.price - a.price); break;
    case "name-asc": items.sort((a, b) => a.name.localeCompare(b.name)); break;
    case "rating-desc": items.sort((a, b) => b.rating - a.rating); break;
  }
  return items;
}

/* ---------- 8. product grid ---------- */
function renderGrid() {
  const grid = document.getElementById("productGrid");
  const heading = document.getElementById("shopHeading");
  const countEl = document.getElementById("shopCount");
  const noResults = document.getElementById("noResults");

  const items = getVisibleProducts();
  heading.textContent = state.activeCat === "all" ? "All objects" : CATEGORIES[state.activeCat].label;
  countEl.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;
  noResults.hidden = items.length !== 0;

  // Only the very first real paint gets the scroll-reveal entrance animation.
  // Re-renders triggered by typing in search or toggling a filter render the
  // cards already visible, instead of replaying the fade-in on every keystroke.
  const skipEntranceAnim = state.gridPaintedOnce;

  grid.innerHTML = items
    .map((p) => {
      const badges = [p.badge, p.onSale ? "Sale" : null].filter(Boolean);
      const lowStock = p.stock <= 5;
      const wished = state.wishlist.has(p.id);
      const compared = state.compare.has(p.id);
      const revealAttr = skipEntranceAnim ? "" : "data-reveal";
      const visibleClass = skipEntranceAnim ? "is-visible" : "";
      return `
    <article class="card ${visibleClass}" data-id="${p.id}" ${revealAttr} tabindex="-1">
      <div class="card-visual" style="background:${cardGradient(p.cat)}">
        <div class="badge-stack">${badges.map((b) => `<span class="card-badge ${b === "Sale" ? "sale" : ""}">${b}</span>`).join("")}</div>
        <button class="wish-btn ${wished ? "is-active" : ""}" data-wish="${p.id}" aria-label="Toggle wishlist for ${p.name}">${svgIcon("heart")}</button>
        <button class="compare-check ${compared ? "is-active" : ""}" data-compare="${p.id}" aria-label="Add ${p.name} to compare" title="Compare">＋</button>
        <img src="${productImg(p, 500, 500)}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-body">
        <p class="card-cat">${CATEGORIES[p.cat].label}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-rating"><span class="stars">${starString(p.rating)}</span><span>${p.rating} (${p.reviewCount})</span></div>
        ${lowStock ? `<p class="card-stock">Only ${p.stock} left</p>` : ""}
        ${p.onSale ? `<p class="sale-countdown" data-countdown="${p.id}"></p>` : ""}
        <div class="card-foot">
          <div class="price-row">
            <span class="card-price">${money(p.price)}</span>
            ${p.onSale ? `<span class="card-price-old">${money(p.originalPrice)}</span>` : ""}
          </div>
          <div class="card-actions">
            <button class="card-add" data-add="${p.id}" aria-label="Add ${p.name} to cart">${svgIcon("plus")}</button>
            <button class="card-add" data-cardshare="${p.id}" aria-label="Copy link to ${p.name}" title="Copy link">${svgIcon("share")}</button>
          </div>
        </div>
      </div>
    </article>`;
    })
    .join("");

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-add]") || e.target.closest("[data-wish]") || e.target.closest("[data-compare]") || e.target.closest("[data-cardshare]")) return;
      openModal(card.dataset.id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.target.closest("button")) openModal(card.dataset.id);
    });
  });
  grid.querySelectorAll("[data-cardshare]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const p = PRODUCTS.find((x) => x.id === btn.dataset.cardshare);
      const fakeLink = `https://node-shop.example/product/${p.id}`;
      if (navigator.clipboard) navigator.clipboard.writeText(fakeLink).catch(() => {});
      toast(`Link to ${p.name} copied`);
    });
  });
  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = btn.getBoundingClientRect();
      confettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      addToCart(btn.dataset.add);
    });
  });
  grid.querySelectorAll("[data-wish]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.wish);
    });
  });
  grid.querySelectorAll("[data-compare]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCompare(btn.dataset.compare);
    });
  });

  if (grid.querySelector(".card")) grid.querySelector(".card").setAttribute("tabindex", "0");
  updateSaleCountdowns();
  if (!skipEntranceAnim) { observeReveal(); state.gridPaintedOnce = true; }
}

function renderSkeletonGrid() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = Array.from({ length: 8 })
    .map(() => `<div class="skel-card"><div class="skel-visual"></div><div class="skel-body"><div class="skel-line"></div><div class="skel-line short"></div></div></div>`)
    .join("");
}

/* ---------- 9. wishlist ---------- */
function toggleWishlist(id) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    toast("Removed from wishlist");
  } else {
    state.wishlist.add(id);
    toast("Saved to wishlist");
  }
  document.getElementById("wishlistCount").textContent = state.wishlist.size;
  renderGrid();
}

/* ---------- 9b. compare tool ---------- */
function toggleCompare(id) {
  if (state.compare.has(id)) {
    state.compare.delete(id);
  } else {
    if (state.compare.size >= 3) {
      toast("You can compare up to 3 objects at a time");
      return;
    }
    state.compare.add(id);
  }
  renderGrid();
  renderCompareBar();
}
function renderCompareBar() {
  const bar = document.getElementById("compareBar");
  const countEl = document.getElementById("compareCount");
  if (state.compare.size === 0) { bar.hidden = true; return; }
  bar.hidden = false;
  countEl.textContent = `${state.compare.size} selected`;
}
function renderComparePanel() {
  const ids = Array.from(state.compare);
  const products = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  const panel = document.getElementById("comparePanel");
  if (products.length === 0) {
    panel.innerHTML = `<p class="orders-empty">Pick a couple of objects using the ＋ button on their cards to compare them here.</p>`;
    return;
  }
  const allSpecKeys = Array.from(new Set(products.flatMap((p) => Object.keys(p.specs))));
  panel.innerHTML = `
    <button class="compare-close" id="compareCloseBtn" aria-label="Close">✕</button>
    <p class="toc-label">Comparing ${products.length} object${products.length === 1 ? "" : "s"}</p>
    <table class="compare-table">
      <tr><th>Object</th>${products.map((p) => `<td><img src="${productImg(p, 100, 100)}" alt="${p.name}"><b>${p.name}</b></td>`).join("")}</tr>
      <tr><th>Price</th>${products.map((p) => `<td>${money(p.price)}</td>`).join("")}</tr>
      <tr><th>Rating</th>${products.map((p) => `<td>${starString(p.rating)} (${p.reviewCount})</td>`).join("")}</tr>
      ${allSpecKeys.map((key) => `<tr><th>${key}</th>${products.map((p) => `<td>${p.specs[key] || "—"}</td>`).join("")}</tr>`).join("")}
    </table>
  `;
  document.getElementById("compareCloseBtn").addEventListener("click", closeComparePanel);
}
function openComparePanel() {
  renderComparePanel();
  document.getElementById("compareOverlay").classList.add("is-open");
}
function closeComparePanel() {
  document.getElementById("compareOverlay").classList.remove("is-open");
}

/* ---------- 9c. sale countdown on cards ---------- */
function updateSaleCountdowns() {
  document.querySelectorAll("[data-countdown]").forEach((el) => {
    const remaining = FLASH_SALE_END - Date.now();
    el.textContent = remaining > 0 ? `Sale ends in ${fmtCountdown(remaining)}` : "Sale ended";
  });
}

/* ---------- 10. product modal ---------- */
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  // recently viewed
  state.recentlyViewed = [id, ...state.recentlyViewed.filter((x) => x !== id)].slice(0, 6);
  renderRecentlyViewed();

  const gallery = productGallery(p);
  const wished = state.wishlist.has(p.id);
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 3);
  const reviews = [REVIEW_POOL[0], REVIEW_POOL[(PRODUCTS.indexOf(p) + 1) % REVIEW_POOL.length]];

  const modal = document.getElementById("productModal");
  modal.innerHTML = `
    <button class="modal-close" id="modalCloseBtn" aria-label="Close">${svgIcon("close")}</button>
    <div class="modal-scroll">
      <div class="modal-visual" style="background:${cardGradient(p.cat)}"><img id="modalMainImg" src="${gallery[0]}" alt="${p.name}" loading="lazy"></div>
      ${gallery.length > 1 ? `
      <div class="modal-thumbs" id="modalThumbs">
        ${gallery.map((src, i) => `<button class="modal-thumb ${i === 0 ? "is-active" : ""}" data-thumb="${i}" aria-label="View ${p.name} option ${i + 1}"><img src="${src}" alt=""></button>`).join("")}
      </div>` : ""}
      ${p.tags && p.tags.length ? `<div class="tag-pills">${p.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}</div>` : ""}
      <p class="card-cat">${CATEGORIES[p.cat].label}</p>
      <h3>${p.name}</h3>
      <div class="modal-rating"><span class="stars">${starString(p.rating)}</span><span>${p.rating} · ${p.reviewCount} reviews</span></div>
      <p class="desc">${p.desc}</p>
      ${p.stock <= 5 ? `<p class="modal-stock">Only ${p.stock} left in stock</p>` : ""}
      <p class="modal-stock" style="color: var(--cyan);">Estimated delivery: ${estimateDelivery()}</p>
      <div class="specs">
        ${Object.entries(p.specs).map(([k, v]) => `<div class="spec"><b>${k}</b>${v}</div>`).join("")}
      </div>
      <div class="reviews-section">
        <p class="toc-label">Reviews</p>
        ${reviews.map((r) => `
          <div class="review">
            <div class="review-head"><span class="review-name">${r.name}</span><span class="review-stars">${starString(r.rating)}</span></div>
            <p class="review-text">${r.text}</p>
          </div>`).join("")}
      </div>
      ${related.length ? `
      <div class="related-section">
        <p class="toc-label">You might also like</p>
        <div class="related-grid">
          ${related.map((r) => `
            <div class="related-card" data-related="${r.id}">
              <img src="${productImg(r, 200, 200)}" alt="${r.name}">
              <p>${r.name}</p>
              <span class="rp">${money(r.price)}</span>
            </div>`).join("")}
        </div>
      </div>` : ""}
    </div>
    <div class="modal-cta">
      <button class="btn btn-primary" id="modalAddBtn">Add to bag — ${money(p.price)}</button>
      <button class="btn btn-ghost" id="modalBuyNowBtn">Buy now</button>
      <button class="wish-btn share-btn ${wished ? "is-active" : ""}" id="modalWishBtn" aria-label="Toggle wishlist">${svgIcon("heart")}</button>
      <button class="share-btn" id="modalShareBtn" aria-label="Share this product">${svgIcon("share")}</button>
    </div>
  `;
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("modalAddBtn").addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    confettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    addToCart(p.id);
    closeModal();
    openCart();
  });
  document.getElementById("modalBuyNowBtn").addEventListener("click", () => {
    addToCart(p.id);
    closeModal();
    openCart();
    toast("Skipping straight to checkout…", { duration: 1800 });
    setTimeout(() => document.getElementById("checkoutBtn").click(), 500);
  });
  document.getElementById("modalWishBtn").addEventListener("click", (e) => {
    toggleWishlist(p.id);
    e.currentTarget.classList.toggle("is-active");
  });
  document.getElementById("modalShareBtn").addEventListener("click", () => {
    const fakeLink = `https://node-shop.example/product/${p.id}`;
    if (navigator.clipboard) navigator.clipboard.writeText(fakeLink).catch(() => {});
    toast("Link copied to clipboard");
  });
  document.getElementById("modalMainImg").addEventListener("click", () => openLightbox(document.getElementById("modalMainImg").src, p.name));
  const thumbs = document.getElementById("modalThumbs");
  if (thumbs) {
    const mainImg = document.getElementById("modalMainImg");
    thumbs.querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mainImg.src = gallery[Number(btn.dataset.thumb)];
        thumbs.querySelectorAll(".modal-thumb").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  }
  modal.querySelectorAll("[data-related]").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.related));
  });
  document.getElementById("modalOverlay").classList.add("is-open");
}
function closeModal() {
  document.getElementById("modalOverlay").classList.remove("is-open");
}
function estimateDelivery() {
  const d = new Date();
  let daysToAdd = 4;
  while (daysToAdd > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) daysToAdd--;
  }
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

/* ---------- lightbox ---------- */
function openLightbox(src, alt) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxImg").alt = alt;
  lb.classList.add("is-open");
}
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("is-open");
}
document.getElementById("modalOverlay").addEventListener("click", (e) => {
  if (e.target.id === "modalOverlay") closeModal();
});

/* ---------- 11. recently viewed strip ---------- */
function renderRecentlyViewed() {
  const section = document.getElementById("recentlyViewedSection");
  const track = document.getElementById("recentlyViewedTrack");
  if (state.recentlyViewed.length === 0) { section.hidden = true; return; }
  section.hidden = false;
  track.innerHTML = state.recentlyViewed
    .map((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return "";
      return `<div class="rv-item" data-rv="${id}"><img src="${productImg(p, 200, 200)}" alt="${p.name}"><p>${p.name}</p></div>`;
    })
    .join("");
  track.querySelectorAll("[data-rv]").forEach((el) => el.addEventListener("click", () => openModal(el.dataset.rv)));
}

/* ---------- 12. cart ---------- */
function addToCart(id) {
  const line = state.cart.find((l) => l.id === id);
  const p = PRODUCTS.find((x) => x.id === id);
  if (line) {
    if (line.qty < p.stock) line.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  state.loyaltyPoints += Math.round(p.price / 10);
  renderCart();
  bumpCartIcon();
  toast(`${p.name} added to bag`);
}
function changeQty(id, delta) {
  const line = state.cart.find((l) => l.id === id);
  const p = PRODUCTS.find((x) => x.id === id);
  if (!line) return;
  line.qty = Math.min(p.stock, line.qty + delta);
  if (line.qty <= 0) state.cart = state.cart.filter((l) => l.id !== id);
  renderCart();
}
function removeFromCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  state.cart = state.cart.filter((l) => l.id !== id);
  renderCart();
  toast(`${p.name} removed`, {
    actionLabel: "Undo",
    onAction: () => { state.cart.push({ id, qty: 1 }); renderCart(); },
  });
}
function saveForLater(id) {
  state.cart = state.cart.filter((l) => l.id !== id);
  if (!state.savedLater.includes(id)) state.savedLater.push(id);
  renderCart();
}
function moveToCart(id) {
  state.savedLater = state.savedLater.filter((x) => x !== id);
  addToCart(id);
}
function bumpCartIcon() {
  const el = document.getElementById("cartCount");
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
}

const SHIPPING_THRESHOLD = 400;
const SHIPPING_COST = 15;
const GIFT_WRAP_COST = 6;
const PROMO_CODES = { WELCOME10: 10, NODE20: 20 };

function renderCart() {
  const itemsEl = document.getElementById("cartItems");
  const countEl = document.getElementById("cartCount");
  const savedSection = document.getElementById("savedLaterSection");
  const savedEl = document.getElementById("savedLaterItems");

  const totalQty = state.cart.reduce((sum, l) => sum + l.qty, 0);
  countEl.textContent = totalQty;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Your bag is empty. <a href="#shop" id="cartEmptyLink">Browse the shop</a>.</p>`;
    const link = document.getElementById("cartEmptyLink");
    if (link) link.addEventListener("click", closeCart);
  } else {
    itemsEl.innerHTML = state.cart
      .map((line) => {
        const p = PRODUCTS.find((x) => x.id === line.id);
        return `
        <div class="cart-row">
          <div class="cart-row-visual" style="background:${cardGradient(p.cat)}"><img src="${productImg(p, 120, 120)}" alt="${p.name}" loading="lazy"></div>
          <div class="cart-row-info">
            <p class="name">${p.name}</p>
            <p class="cat">${CATEGORIES[p.cat].label}</p>
            <div class="cart-row-controls">
              <button class="qty-btn" data-qty-minus="${p.id}">${svgIcon("minus")}</button>
              <span class="qty-val">${line.qty}</span>
              <button class="qty-btn" data-qty-plus="${p.id}">${svgIcon("plus")}</button>
              <button class="cart-row-link" data-save="${p.id}">Save for later</button>
              <button class="cart-row-link" data-remove="${p.id}">Remove</button>
            </div>
          </div>
          <span class="cart-row-price">${money(p.price * line.qty)}</span>
        </div>`;
      })
      .join("");

    itemsEl.querySelectorAll("[data-qty-plus]").forEach((b) => b.addEventListener("click", () => changeQty(b.dataset.qtyPlus, 1)));
    itemsEl.querySelectorAll("[data-qty-minus]").forEach((b) => b.addEventListener("click", () => changeQty(b.dataset.qtyMinus, -1)));
    itemsEl.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => removeFromCart(b.dataset.remove)));
    itemsEl.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", () => saveForLater(b.dataset.save)));
  }

  if (state.savedLater.length === 0) {
    savedSection.hidden = true;
  } else {
    savedSection.hidden = false;
    savedEl.innerHTML = state.savedLater
      .map((id) => {
        const p = PRODUCTS.find((x) => x.id === id);
        return `
        <div class="cart-row">
          <div class="cart-row-visual" style="background:${cardGradient(p.cat)}"><img src="${productImg(p, 120, 120)}" alt="${p.name}" loading="lazy"></div>
          <div class="cart-row-info">
            <p class="name">${p.name}</p>
            <p class="cat">${CATEGORIES[p.cat].label}</p>
            <div class="cart-row-controls"><button class="cart-row-link" data-move="${p.id}">Move to bag</button></div>
          </div>
          <span class="cart-row-price">${money(p.price)}</span>
        </div>`;
      })
      .join("");
    savedEl.querySelectorAll("[data-move]").forEach((b) => b.addEventListener("click", () => moveToCart(b.dataset.move)));
  }

  // totals
  let subtotal = 0;
  state.cart.forEach((line) => {
    const p = PRODUCTS.find((x) => x.id === line.id);
    subtotal += p.price * line.qty;
  });
  const discount = state.promo ? Math.round(subtotal * (state.promo.pct / 100)) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount === 0 ? 0 : afterDiscount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const giftCost = state.giftWrap && state.cart.length ? GIFT_WRAP_COST : 0;
  const total = afterDiscount + shipping + giftCost;

  document.getElementById("cartSubtotal").textContent = money(subtotal);
  const discountLine = document.getElementById("discountLine");
  if (discount > 0) { discountLine.hidden = false; document.getElementById("cartDiscount").textContent = `-${money(discount)}`; }
  else discountLine.hidden = true;
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Free" : money(shipping) + (giftCost ? ` + ${money(giftCost)} wrap` : "");
  animateNumber(document.getElementById("cartTotal"), total, money);

  const projectedPts = Math.round(afterDiscount / 10);
  const loyaltyPreview = document.getElementById("loyaltyPreview");
  loyaltyPreview.textContent = state.cart.length ? `You'll earn ~${projectedPts} loyalty points on this order` : "";

  const remaining = SHIPPING_THRESHOLD - afterDiscount;
  const progressLabel = document.getElementById("shipProgressLabel");
  const progressBar = document.getElementById("shipProgressBar");
  if (afterDiscount <= 0) {
    progressLabel.textContent = `Add items to unlock free shipping over ${money(SHIPPING_THRESHOLD)}`;
    progressBar.style.width = "0%";
  } else if (remaining <= 0) {
    progressLabel.textContent = "🎉 You've unlocked free shipping";
    progressBar.style.width = "100%";
  } else {
    progressLabel.textContent = `Add ${money(remaining)} more for free shipping`;
    progressBar.style.width = `${Math.min(100, (afterDiscount / SHIPPING_THRESHOLD) * 100)}%`;
  }

  animateNumber(document.getElementById("loyaltyBadge"), state.loyaltyPoints, (v) => `${Math.round(v)} pts`);
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("is-open");
  document.getElementById("cartOverlay").classList.add("is-open");
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("is-open");
  document.getElementById("cartOverlay").classList.remove("is-open");
}
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (state.cart.length === 0) return;
  const items = state.cart.map((line) => {
    const p = PRODUCTS.find((x) => x.id === line.id);
    return { name: p.name, qty: line.qty, price: p.price };
  });
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const discount = state.promo ? Math.round(subtotal * (state.promo.pct / 100)) : 0;
  const shipping = subtotal - discount >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST;
  const total = subtotal - discount + shipping + (state.giftWrap ? GIFT_WRAP_COST : 0);
  const orderId = "ND-" + Math.floor(100000 + Math.random() * 900000);
  state.orders.unshift({ orderId, date: new Date(), items, total });
  state.cart = [];
  state.promo = null;
  state.giftWrap = false;
  renderCart();
  toast(`Order ${orderId} placed — demo checkout, nothing was actually charged.`, { duration: 4000 });
});
document.getElementById("giftWrapCheck").addEventListener("change", (e) => {
  state.giftWrap = e.target.checked;
  renderCart();
});
document.getElementById("promoBtn").addEventListener("click", () => {
  const input = document.getElementById("promoInput");
  const code = input.value.trim().toUpperCase();
  const msg = document.getElementById("promoMsg");
  if (PROMO_CODES[code]) {
    state.promo = { code, pct: PROMO_CODES[code] };
    msg.textContent = `"${code}" applied — ${PROMO_CODES[code]}% off`;
    msg.style.color = "var(--cyan)";
  } else {
    state.promo = null;
    msg.textContent = code ? "That code isn't valid" : "";
    msg.style.color = "var(--pink)";
  }
  renderCart();
});

/* ---------- 12b. order history ---------- */
function renderOrders() {
  const list = document.getElementById("ordersList");
  if (state.orders.length === 0) {
    list.innerHTML = `<p class="orders-empty">No orders yet this session. Place a demo order from the cart to see it here.</p>`;
    return;
  }
  list.innerHTML = state.orders
    .map((o) => `
      <div class="order-card">
        <span class="order-id">${o.orderId}</span>
        <p class="order-meta">${o.date.toLocaleString()} · ${o.items.reduce((s, it) => s + it.qty, 0)} item${o.items.reduce((s, it) => s + it.qty, 0) === 1 ? "" : "s"}</p>
        <p class="order-total">${money(o.total)}</p>
      </div>`)
    .join("");
}
function openOrders() {
  renderOrders();
  document.getElementById("ordersOverlay").classList.add("is-open");
}
function closeOrders() {
  document.getElementById("ordersOverlay").classList.remove("is-open");
}

/* ---------- 12c. print + copy cart ---------- */
function printCartSummary() {
  const area = document.getElementById("printArea");
  if (state.cart.length === 0) { toast("Your bag is empty — nothing to print"); return; }
  const rows = state.cart.map((line) => {
    const p = PRODUCTS.find((x) => x.id === line.id);
    return `<tr><td>${p.name}</td><td>${line.qty}</td><td>${money(p.price)}</td><td>${money(p.price * line.qty)}</td></tr>`;
  }).join("");
  area.innerHTML = `
    <h2>NODE — Bag summary</h2>
    <p>${new Date().toLocaleString()}</p>
    <table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Line total</th></tr>${rows}</table>
    <p style="margin-top:16px;">Total: ${document.getElementById("cartTotal").textContent}</p>
  `;
  window.print();
}
function copyCartAsText() {
  if (state.cart.length === 0) { toast("Your bag is empty — nothing to copy"); return; }
  const lines = state.cart.map((line) => {
    const p = PRODUCTS.find((x) => x.id === line.id);
    return `${p.name} x${line.qty} — ${money(p.price * line.qty)}`;
  });
  const text = ["My NODE bag:", ...lines, `Total: ${document.getElementById("cartTotal").textContent}`].join("\n");
  if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
  toast("Bag copied as text");
}

/* ---------- 13. wishlist button in nav ---------- */
document.getElementById("wishlistBtn").addEventListener("click", () => {
  state.filters.wishlistOnly = !state.filters.wishlistOnly;
  document.querySelector('[data-filter="wishlistOnly"]').classList.toggle("is-active", state.filters.wishlistOnly);
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  renderGrid();
});

/* ---------- 14. shop controls: search, sort, filters, view ---------- */
function initShopControls() {
  const searchInput = document.getElementById("searchInput");
  const recentBox = document.getElementById("recentSearches");

  let searchDebounce;
  searchInput.addEventListener("input", (e) => {
    const value = e.target.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      state.search = value;
      renderGrid();
      updateClearFiltersVisibility();
    }, 220);
  });
  searchInput.addEventListener("focus", () => renderRecentSearches());
  searchInput.addEventListener("blur", () => {
    if (searchInput.value.trim()) {
      state.recentSearches = [searchInput.value.trim(), ...state.recentSearches.filter((s) => s !== searchInput.value.trim())].slice(0, 5);
    }
    setTimeout(() => recentBox.classList.remove("is-open"), 150);
  });
  function renderRecentSearches() {
    if (state.recentSearches.length === 0) { recentBox.classList.remove("is-open"); return; }
    recentBox.innerHTML = state.recentSearches.map((s) => `<button data-recent="${s}">${s}</button>`).join("");
    recentBox.querySelectorAll("[data-recent]").forEach((b) => {
      b.addEventListener("mousedown", () => {
        searchInput.value = b.dataset.recent;
        state.search = b.dataset.recent;
        renderGrid();
        updateClearFiltersVisibility();
      });
    });
    recentBox.classList.add("is-open");
  }

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderGrid();
  });

  document.querySelectorAll(".chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.filter;
      state.filters[key] = !state.filters[key];
      chip.classList.toggle("is-active", state.filters[key]);
      renderGrid();
      updateClearFiltersVisibility();
    });
  });

  function updateClearFiltersVisibility() {
    const anyActive = state.search.trim() || Object.values(state.filters).some(Boolean);
    document.getElementById("clearFiltersBtn").hidden = !anyActive;
  }
  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    state.filters = { newOnly: false, saleOnly: false, wishlistOnly: false };
    document.querySelectorAll(".chip[data-filter]").forEach((c) => c.classList.remove("is-active"));
    renderGrid();
    updateClearFiltersVisibility();
  });

  document.getElementById("addAllBtn").addEventListener("click", () => {
    const items = getVisibleProducts();
    if (items.length === 0) { toast("Nothing to add"); return; }
    items.forEach((p) => addToCart(p.id));
    toast(`Added ${items.length} object${items.length === 1 ? "" : "s"} to your bag`);
  });

  document.querySelectorAll("#viewToggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      document.querySelectorAll("#viewToggle button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.getElementById("productGrid").classList.toggle("list-view", state.view === "list");
    });
  });
}

/* ---------- 15. keyboard navigation across grid ---------- */
function initKeyboardNav() {
  const grid = document.getElementById("productGrid");
  grid.setAttribute("tabindex", "-1");
  document.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const cards = Array.from(grid.querySelectorAll(".card"));
    if (cards.length === 0) return;
    const active = document.activeElement;
    let idx = cards.indexOf(active);
    if (idx === -1) idx = 0;
    else {
      const cols = Math.max(1, Math.round(grid.clientWidth / (cards[0].offsetWidth + 20)));
      if (e.key === "ArrowRight") idx = Math.min(cards.length - 1, idx + 1);
      if (e.key === "ArrowLeft") idx = Math.max(0, idx - 1);
      if (e.key === "ArrowDown") idx = Math.min(cards.length - 1, idx + cols);
      if (e.key === "ArrowUp") idx = Math.max(0, idx - cols);
    }
    cards.forEach((c) => c.setAttribute("tabindex", "-1"));
    cards[idx].setAttribute("tabindex", "0");
    cards[idx].focus();
    e.preventDefault();
  });
}

/* ---------- 16. floating pill nav: active link + sliding highlight ---------- */
function initPillNav() {
  const links = Array.from(document.querySelectorAll(".pill-link"));
  const highlight = document.getElementById("pillHighlight");

  function moveHighlight(link) {
    highlight.style.width = `${link.offsetWidth}px`;
    highlight.style.transform = `translateX(${link.offsetLeft - 4}px)`;
  }
  function setActive(section) {
    links.forEach((l) => l.classList.toggle("is-active", l.dataset.section === section));
    const active = links.find((l) => l.dataset.section === section);
    if (active) moveHighlight(active);
  }
  window.addEventListener("load", () => setActive(state.currentSection));
  setTimeout(() => setActive(state.currentSection), 50);

  const sections = ["shop", "featured", "about"].map((id) => document.getElementById(id));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          state.currentSection = entry.target.id;
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ---------- 17. TOC scroll progress ---------- */
function initTocProgress() {
  const shop = document.getElementById("shop");
  const bar = document.getElementById("tocProgress");
  window.addEventListener("scroll", () => {
    const rect = shop.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    const pct = total > 0 ? (scrolled / total) * 100 : 0;
    bar.style.width = `${pct}%`;
  });
}

/* ---------- 18. scroll-zoom-reveal ---------- */
let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
  }
  document.querySelectorAll(".card:not(.is-visible), [data-reveal]:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}

/* ---------- 19. featured carousel ---------- */
function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsEl = document.getElementById("carouselDots");
  const items = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id));
  let index = 0;
  let timer;

  track.innerHTML = items
    .map((p) => `
    <div class="slide">
      <div class="slide-visual" style="background:${cardGradient(p.cat)}"><img src="${productImg(p, 700, 525)}" alt="${p.name}" loading="lazy"></div>
      <div class="slide-info">
        <p class="eyebrow">${CATEGORIES[p.cat].label}</p>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <span class="slide-price" data-slide-price="${p.id}">${money(p.price)}</span>
        <button class="btn btn-primary" data-carousel-add="${p.id}">Add to bag</button>
      </div>
    </div>`)
    .join("");

  dotsEl.innerHTML = items.map((_, i) => `<button data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`).join("");

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsEl.querySelectorAll("button").forEach((d, i) => d.classList.toggle("is-active", i === index));
  }
  function go(i) { index = (i + items.length) % items.length; update(); }
  function resetAutoplay() {
    clearInterval(timer);
    if (document.hidden) return;
    timer = setInterval(() => go(index + 1), 5500);
  }

  document.getElementById("carPrev").addEventListener("click", () => { go(index - 1); resetAutoplay(); });
  document.getElementById("carNext").addEventListener("click", () => { go(index + 1); resetAutoplay(); });
  dotsEl.querySelectorAll("[data-dot]").forEach((d) => d.addEventListener("click", () => { go(Number(d.dataset.dot)); resetAutoplay(); }));
  track.querySelectorAll("[data-carousel-add]").forEach((b) => b.addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    confettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    addToCart(b.dataset.carouselAdd);
    openCart();
  }));
  // pause autoplay while hovering, and while the tab is in the background
  document.getElementById("carousel").addEventListener("mouseenter", () => clearInterval(timer));
  document.getElementById("carousel").addEventListener("mouseleave", () => resetAutoplay());
  document.addEventListener("visibilitychange", () => { if (document.hidden) clearInterval(timer); else resetAutoplay(); });

  update();
  resetAutoplay();
}
function updateCarouselPrices() {
  document.querySelectorAll("[data-slide-price]").forEach((el) => {
    const p = PRODUCTS.find((x) => x.id === el.dataset.slidePrice);
    if (p) el.textContent = money(p.price);
  });
}

/* ---------- 20. gallery line (auto-scroll marquee) ---------- */
function initGalleryLine() {
  const track = document.getElementById("galleryTrack");
  const imgs = PRODUCTS.map((p) => `<img src="${productImg(p, 260, 180)}" alt="${p.name}">`);
  track.innerHTML = imgs.join("") + imgs.join(""); // duplicate for seamless loop
}

/* ---------- 21. dot-grid canvas background ---------- */
function initDotCanvas() {
  const canvas = document.getElementById("dot-canvas");
  const ctx = canvas.getContext("2d");
  let width, height, dots = [];
  let mouse = { x: -9999, y: -9999 };

  function build() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    dots = [];
    const gap = 34;
    for (let x = gap / 2; x < width; x += gap) {
      for (let y = gap / 2; y < height; y += gap) {
        dots.push({ x, y, baseX: x, baseY: y });
      }
    }
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const d of dots) {
      const dx = mouse.x - d.baseX;
      const dy = mouse.y - d.baseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const influence = Math.max(0, 1 - dist / 160);
      const push = influence * 10;
      d.x = d.baseX - (dx / (dist || 1)) * push;
      d.y = d.baseY - (dy / (dist || 1)) * push;
      const alpha = 0.12 + influence * 0.5;
      const size = 1.2 + influence * 1.6;
      ctx.beginPath();
      ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
      ctx.fillStyle = influence > 0.05 ? `rgba(124,92,255,${alpha})` : `rgba(255,255,255,${alpha * 0.4})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener("resize", build);
  window.addEventListener("mousemove", (e) => {
    if (e.clientY < height + 34) { mouse.x = e.clientX; mouse.y = e.clientY - 34; }
  });
  window.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });
  build();
  requestAnimationFrame(draw);
}

/* ---------- 22. cursor dot trail ---------- */
function initCursorTrail() {
  if (prefersReducedMotion) return;
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let dotX = 0, dotY = 0, ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
  let hovering = false;

  window.addEventListener("mousemove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });
  // Event delegation so hover-scale works on cards, buttons, and links that
  // get created dynamically after this runs (product grid, cart, modal, etc.)
  document.addEventListener("mouseover", (e) => {
    hovering = !!e.target.closest("a, button, .card");
  });

  function loop() {
    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    const scale = hovering ? " scale(1.6)" : "";
    dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%,-50%)${scale}`;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)${scale}`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ---------- 23. ticker / dynamic info bar ---------- */
const FLASH_SALE_END = Date.now() + 1000 * 60 * 60 * 3; // 3 hours from page load
function fmtCountdown(ms) {
  if (ms < 0) return "00:00:00";
  const s = Math.floor(ms / 1000);
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
}
function initTicker() {
  const msgEl = document.getElementById("tickerMsg");
  const staticMessages = [
    "Free shipping on orders over $400",
    "New arrivals every Friday",
    "Twelve objects, no seasonal drops",
  ];
  let slideIndex = 0;
  const countdownSlot = 2; // index within combined rotation reserved for countdown

  function messageFor(i) {
    const rotation = [staticMessages[0], staticMessages[1], "COUNTDOWN", staticMessages[2]];
    const key = rotation[i % rotation.length];
    if (key === "COUNTDOWN") return `Flash sale on Column Speaker & Stool Set ends in ${fmtCountdown(FLASH_SALE_END - Date.now())}`;
    return key;
  }
  function show(i) {
    msgEl.classList.remove("is-visible");
    setTimeout(() => {
      msgEl.textContent = messageFor(i);
      msgEl.classList.add("is-visible");
    }, 250);
  }
  show(0);
  setInterval(() => { if (!document.hidden) { slideIndex++; show(slideIndex); } }, 4500);
  setInterval(() => {
    // keep countdown fresh if it's currently displayed
    if (!document.hidden && messageFor(slideIndex).startsWith("Flash sale")) {
      msgEl.textContent = messageFor(slideIndex);
    }
  }, 1000);
}

/* ---------- 24. theme toggle ---------- */
function initTheme() {
  const btn = document.getElementById("themeBtn");
  btn.addEventListener("click", () => {
    const isLight = document.body.getAttribute("data-theme") === "light";
    document.body.setAttribute("data-theme", isLight ? "dark" : "light");
  });
}

/* ---------- 25. currency switcher ---------- */
function initCurrency() {
  document.getElementById("currencySelect").addEventListener("change", (e) => {
    state.currency = e.target.value;
    renderGrid();
    renderCart();
    updateCarouselPrices();
    renderRecentlyViewed();
  });
}

/* ---------- 26. font-size toggle (zoom, with a fallback for Firefox/Safari) ---------- */
function initFontSize() {
  const zoomMap = { sm: "0.9", md: "1", lg: "1.15" };
  const remMap = { sm: "14px", md: "16px", lg: "18px" };
  const supportsZoom = "zoom" in document.body.style;
  document.querySelectorAll(".fs-group button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (supportsZoom) {
        document.body.style.zoom = zoomMap[btn.dataset.fs];
      } else {
        // Firefox/Safari don't support CSS zoom — approximate the effect
        // by scaling the root font size instead, since most of the
        // layout is sized in px relative to it.
        document.documentElement.style.fontSize = remMap[btn.dataset.fs];
      }
      document.querySelectorAll(".fs-group button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });
}

/* ---------- 27. newsletter form ---------- */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const msg = document.getElementById("newsletterMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "Thanks — you're on the list. (Demo only, nothing was actually sent.)";
    document.getElementById("newsletterEmail").value = "";
    toast("Subscribed to the newsletter");
  });
}

/* ---------- 29. scroll progress bar + back to top ---------- */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? (scrolled / max) * 100 : 0}%`;
    backToTop.hidden = scrolled < 500;
    backToTop.classList.toggle("is-visible", scrolled >= 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- 30. compare tool wiring ---------- */
function initCompare() {
  document.getElementById("compareViewBtn").addEventListener("click", openComparePanel);
  document.getElementById("compareClearBtn").addEventListener("click", () => {
    state.compare.clear();
    renderGrid();
    renderCompareBar();
  });
  document.getElementById("compareOverlay").addEventListener("click", (e) => {
    if (e.target.id === "compareOverlay") closeComparePanel();
  });
  document.getElementById("compareToggleBtn").addEventListener("click", () => {
    if (state.compare.size === 0) { toast("Pick a couple of objects with the ＋ button first"); return; }
    openComparePanel();
  });
}

/* ---------- 31. lightbox wiring ---------- */
function initLightbox() {
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
}

/* ---------- 32. order history wiring ---------- */
function initOrders() {
  document.getElementById("ordersBtn").addEventListener("click", openOrders);
  document.getElementById("ordersClose").addEventListener("click", closeOrders);
  document.getElementById("ordersOverlay").addEventListener("click", (e) => {
    if (e.target.id === "ordersOverlay") closeOrders();
  });
}

/* ---------- 33. print / copy cart / share wishlist buttons ---------- */
function initCartUtilities() {
  document.getElementById("printCartBtn").addEventListener("click", printCartSummary);
  document.getElementById("copyCartBtn").addEventListener("click", copyCartAsText);
  document.getElementById("shareWishlistBtn").addEventListener("click", () => {
    if (state.wishlist.size === 0) { toast("Your wishlist is empty"); return; }
    const lines = Array.from(state.wishlist).map((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      return `${p.name} — ${money(p.price)}`;
    });
    const text = ["My NODE wishlist:", ...lines].join("\n");
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    toast("Wishlist copied as text");
  });
}

/* ---------- 34. keyboard shortcuts: 1-6 categories, Ctrl/Cmd+K & / to search ---------- */
function initGlobalShortcuts() {
  const catKeys = ["all", "audio", "wearable", "smart", "lighting", "seating", "surfaces"];
  document.addEventListener("keydown", (e) => {
    const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      document.getElementById("searchInput").focus();
      return;
    }
    if (e.key === "/" && !typing) {
      e.preventDefault();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      document.getElementById("searchInput").focus();
      return;
    }
    if (typing) return;
    if (/^[1-6]$/.test(e.key)) {
      const cat = catKeys[Number(e.key)];
      if (!cat) return;
      state.activeCat = cat;
      renderTOC();
      renderGrid();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* ---------- 35. keep sale countdowns + ticker fresh every second ---------- */
function initLiveCountdowns() {
  setInterval(() => { if (!document.hidden) updateSaleCountdowns(); }, 1000);
}

/* ---------- 28. init ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); closeCart(); closeComparePanel(); closeLightbox(); closeOrders(); }
});

renderTOC();
renderSkeletonGrid();
setTimeout(() => { renderGrid(); }, 450);
renderCart();
initShopControls();
initKeyboardNav();
initPillNav();
initTocProgress();
initCarousel();
initGalleryLine();
initDotCanvas();
initCursorTrail();
initTicker();
initTheme();
initCurrency();
initFontSize();
initNewsletter();
initScrollProgress();
initCompare();
initLightbox();
initOrders();
initCartUtilities();
initGlobalShortcuts();
initLiveCountdowns();
document.querySelectorAll(".about-card").forEach((el) => el.setAttribute("data-reveal", ""));
observeReveal();
