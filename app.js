/* Lumen Market — sample storefront. Plain JS, no build step. */

const STORAGE_KEY = "lumen-market-cart-v1";

const ICON_ATTRS = 'viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

const PRODUCTS = [
  {
    id: "canvas-tote",
    name: "Canvas Tote",
    price: 28,
    category: "Bags",
    tint: "#e8efe9",
    blurb: "Heavy cotton canvas with an inside pocket. Holds a laptop and a week of groceries.",
    icon: `<svg ${ICON_ATTRS}><path d="M13 17h22l2 20H11l2-20z"/><path d="M18 17v-3a6 6 0 0 1 12 0v3"/></svg>`
  },
  {
    id: "weekender-duffel",
    name: "Weekender Duffel",
    price: 74,
    category: "Bags",
    tint: "#efe8e0",
    blurb: "Two-night bag with a wide opening, a shoe pocket and a detachable strap.",
    icon: `<svg ${ICON_ATTRS}><rect x="7" y="20" width="34" height="16" rx="6"/><path d="M18 20v-2a6 6 0 0 1 12 0v2"/><path d="M7 28h34"/></svg>`
  },
  {
    id: "slate-mug",
    name: "Slate Mug",
    price: 18,
    category: "Home",
    tint: "#e6eaef",
    blurb: "Stoneware mug with a matte glaze. Keeps coffee warm and looks calm on a desk.",
    icon: `<svg ${ICON_ATTRS}><path d="M14 18h18v14a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6V18z"/><path d="M32 22h3a5 5 0 0 1 0 10h-3"/><path d="M20 13v-3M26 13v-4"/></svg>`
  },
  {
    id: "linen-throw",
    name: "Linen Throw",
    price: 62,
    category: "Home",
    tint: "#f0ece2",
    blurb: "Washed linen in a soft oatmeal tone. Light enough for summer evenings.",
    icon: `<svg ${ICON_ATTRS}><rect x="10" y="14" width="28" height="20" rx="3"/><path d="M10 21h28"/><path d="M17 34V21"/></svg>`
  },
  {
    id: "pocket-speaker",
    name: "Pocket Speaker",
    price: 45,
    category: "Tech",
    tint: "#e7e9f2",
    blurb: "Small bluetooth speaker with a ten-hour battery and a fabric shell.",
    icon: `<svg ${ICON_ATTRS}><rect x="15" y="9" width="18" height="30" rx="6"/><circle cx="24" cy="29" r="5"/><circle cx="24" cy="16" r="1.6"/></svg>`
  },
  {
    id: "cable-kit",
    name: "Cable Kit",
    price: 22,
    category: "Tech",
    tint: "#eae7f0",
    blurb: "A roll-up pouch with USB-C, lightning and a short HDMI lead, all labelled.",
    icon: `<svg ${ICON_ATTRS}><path d="M16 9v8a8 8 0 0 0 16 0V9"/><path d="M16 9V5M32 9V5"/><path d="M24 25v5a8 8 0 0 0 8 8h4"/></svg>`
  },
  {
    id: "everyday-tee",
    name: "Everyday Tee",
    price: 24,
    category: "Apparel",
    tint: "#eef0e6",
    blurb: "Midweight organic cotton, straight cut, in a faded olive that washes well.",
    icon: `<svg ${ICON_ATTRS}><path d="M19 11l-8 4 3 7 4-1v16h12V21l4 1 3-7-8-4-2 2h-6l-2-2z"/></svg>`
  },
  {
    id: "merino-socks",
    name: "Merino Socks",
    price: 16,
    category: "Apparel",
    tint: "#f2e9e4",
    blurb: "Two pairs of fine merino socks. Warm without bulk and quiet in shoes.",
    icon: `<svg ${ICON_ATTRS}><path d="M17 9h9v15c0 4 5 4 5 9a5 5 0 0 1-9 2l-5-6V9z"/><path d="M17 14h9"/></svg>`
  }
];

const state = {
  cart: loadCart(),
  category: "All",
  query: ""
};

const els = {
  grid: document.getElementById("productGrid"),
  filters: document.getElementById("filters"),
  search: document.getElementById("searchInput"),
  resultsCount: document.getElementById("resultsCount"),
  emptyState: document.getElementById("emptyState"),
  badge: document.getElementById("cartBadge"),
  cartButton: document.getElementById("cartButton"),
  drawer: document.getElementById("cartDrawer"),
  closeCart: document.getElementById("closeCart"),
  cartBody: document.getElementById("cartBody"),
  subtotal: document.getElementById("subtotal"),
  total: document.getElementById("total"),
  checkoutButton: document.getElementById("checkoutButton"),
  overlay: document.getElementById("overlay"),
  modal: document.getElementById("checkoutModal"),
  closeCheckout: document.getElementById("closeCheckout"),
  form: document.getElementById("checkoutForm"),
  formError: document.getElementById("formError"),
  confirmation: document.getElementById("confirmation"),
  confirmText: document.getElementById("confirmText"),
  startOver: document.getElementById("startOver")
};

/* ---------- cart storage ---------- */

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const clean = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (PRODUCTS.some((p) => p.id === id) && Number.isFinite(qty) && qty > 0) {
        clean[id] = Math.min(Math.floor(qty), 99);
      }
    }
    return clean;
  } catch (err) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch (err) {
    /* storage may be blocked; the cart still works for this session */
  }
}

function money(value) {
  return "$" + value.toFixed(2);
}

/* ---------- catalog ---------- */

function categories() {
  return ["All", ...new Set(PRODUCTS.map((p) => p.category))];
}

function renderFilters() {
  els.filters.innerHTML = "";
  categories().forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(state.category === category));
    button.addEventListener("click", () => {
      state.category = category;
      renderFilters();
      renderProducts();
    });
    els.filters.appendChild(button);
  });
}

function visibleProducts() {
  const q = state.query.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const inCategory = state.category === "All" || product.category === state.category;
    if (!inCategory) return false;
    if (!q) return true;
    const haystack = `${product.name} ${product.blurb} ${product.category}`.toLowerCase();
    return haystack.includes(q);
  });
}

function renderProducts() {
  const list = visibleProducts();
  els.grid.innerHTML = "";

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;

    const thumb = document.createElement("div");
    thumb.className = "thumb";
    thumb.style.setProperty("--thumb", product.tint);
    thumb.setAttribute("aria-hidden", "true");
    thumb.innerHTML = product.icon;

    const body = document.createElement("div");
    body.className = "product-body";

    const cat = document.createElement("p");
    cat.className = "product-cat";
    cat.textContent = product.category;

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = money(product.price);

    const blurb = document.createElement("p");
    blurb.className = "product-blurb";
    blurb.textContent = product.blurb;

    const add = document.createElement("button");
    add.type = "button";
    add.className = "add-button";
    add.textContent = "Add to cart";
    add.setAttribute("aria-label", `Add ${product.name} to cart, ${money(product.price)}`);
    add.addEventListener("click", () => addToCart(product.id, add));

    meta.append(name, price);
    body.append(cat, meta, blurb, add);
    card.append(thumb, body);
    els.grid.appendChild(card);
  });

  els.emptyState.hidden = list.length > 0;
  els.resultsCount.textContent = list.length === 1
    ? "1 product"
    : `${list.length} products`;
}

/* ---------- cart ---------- */

function cartLines() {
  return Object.entries(state.cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean);
}

function cartCount() {
  return Object.values(state.cart).reduce((sum, qty) => sum + qty, 0);
}

function cartSubtotal() {
  return cartLines().reduce((sum, line) => sum + line.product.price * line.qty, 0);
}

function addToCart(id, button) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveCart();
  renderCart();
  updateBadge();
  if (button) {
    button.textContent = "Added ✓";
    button.classList.add("added");
    window.setTimeout(() => {
      button.textContent = "Add to cart";
      button.classList.remove("added");
    }, 1200);
  }
}

function setQuantity(id, qty) {
  if (qty <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = Math.min(qty, 99);
  }
  saveCart();
  renderCart();
  updateBadge();
}

function updateBadge() {
  const count = cartCount();
  els.badge.textContent = String(count);
  els.cartButton.setAttribute("aria-label", `Open cart, ${count} ${count === 1 ? "item" : "items"}`);
}

function renderCart() {
  const lines = cartLines();
  els.cartBody.innerHTML = "";

  if (lines.length === 0) {
    const empty = document.createElement("p");
    empty.className = "cart-empty";
    empty.textContent = "Your cart is empty. Add something from the shop.";
    els.cartBody.appendChild(empty);
    els.checkoutButton.disabled = true;
  } else {
    els.checkoutButton.disabled = false;
    lines.forEach(({ product, qty }) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.dataset.productId = product.id;

      const thumb = document.createElement("div");
      thumb.className = "cart-thumb";
      thumb.style.setProperty("--thumb", product.tint);
      thumb.setAttribute("aria-hidden", "true");
      thumb.innerHTML = product.icon;

      const info = document.createElement("div");

      const name = document.createElement("p");
      name.className = "cart-item-name";
      name.textContent = product.name;

      const price = document.createElement("p");
      price.className = "cart-item-price";
      price.textContent = `${money(product.price)} each`;

      const controls = document.createElement("div");
      controls.className = "qty-controls";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.className = "qty-button";
      minus.textContent = "−";
      minus.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      minus.addEventListener("click", () => setQuantity(product.id, qty - 1));

      const value = document.createElement("span");
      value.className = "qty-value";
      value.textContent = String(qty);
      value.setAttribute("aria-label", `Quantity ${qty}`);

      const plus = document.createElement("button");
      plus.type = "button";
      plus.className = "qty-button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      plus.addEventListener("click", () => setQuantity(product.id, qty + 1));

      controls.append(minus, value, plus);
      info.append(name, price, controls);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-button";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove ${product.name} from cart`);
      remove.addEventListener("click", () => setQuantity(product.id, 0));

      row.append(thumb, info, remove);
      els.cartBody.appendChild(row);
    });
  }

  const subtotal = cartSubtotal();
  els.subtotal.textContent = money(subtotal);
  els.total.textContent = money(subtotal);
}

/* ---------- drawer + modal ---------- */

let lastFocused = null;

function openCart() {
  lastFocused = document.activeElement;
  els.overlay.hidden = false;
  requestAnimationFrame(() => els.overlay.classList.add("visible"));
  els.drawer.classList.add("open");
  els.drawer.setAttribute("aria-hidden", "false");
  els.cartButton.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  els.closeCart.focus();
}

function closeCart() {
  els.overlay.classList.remove("visible");
  els.drawer.classList.remove("open");
  els.drawer.setAttribute("aria-hidden", "true");
  els.cartButton.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  window.setTimeout(() => { els.overlay.hidden = true; }, 240);
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function hideCartForCheckout() {
  els.overlay.classList.remove("visible");
  els.drawer.classList.remove("open");
  els.drawer.setAttribute("aria-hidden", "true");
  els.cartButton.setAttribute("aria-expanded", "false");
  els.overlay.hidden = true;
}

function openCheckout() {
  els.modal.hidden = false;
  els.modal.setAttribute("aria-hidden", "false");
  els.form.hidden = false;
  els.confirmation.hidden = true;
  els.formError.hidden = true;
  els.form.reset();
  document.body.style.overflow = "hidden";
  const first = els.form.querySelector("input");
  if (first) first.focus();
}

function closeCheckout() {
  els.modal.hidden = true;
  els.modal.setAttribute("aria-hidden", "true");
  const drawerStillOpen = els.drawer.classList.contains("open");
  document.body.style.overflow = drawerStillOpen ? "hidden" : "";
  if (drawerStillOpen) {
    els.checkoutButton.focus();
  } else {
    els.cartButton.focus();
  }
}

els.cartButton.addEventListener("click", openCart);
els.closeCart.addEventListener("click", closeCart);
els.overlay.addEventListener("click", closeCart);
els.checkoutButton.addEventListener("click", openCheckout);
els.closeCheckout.addEventListener("click", closeCheckout);

els.modal.addEventListener("click", (event) => {
  if (event.target === els.modal) closeCheckout();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!els.modal.hidden) {
    closeCheckout();
  } else if (els.drawer.classList.contains("open")) {
    closeCart();
  }
});

els.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = Array.from(els.form.querySelectorAll("input"));
  const missing = fields.some((input) => input.value.trim() === "");
  if (missing) {
    els.formError.hidden = false;
    const firstEmpty = fields.find((input) => input.value.trim() === "");
    if (firstEmpty) firstEmpty.focus();
    return;
  }
  els.formError.hidden = true;

  const orderNumber = "LM-" + Math.floor(1000 + Math.random() * 9000);
  els.confirmText.textContent =
    `Order #${orderNumber} has been "placed". No payment was taken, nothing will ship and no data left this page.`;
  els.form.hidden = true;
  els.confirmation.hidden = false;
  hideCartForCheckout();
  state.cart = {};
  saveCart();
  renderCart();
  updateBadge();
});

els.startOver.addEventListener("click", () => {
  els.modal.hidden = true;
  els.modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  els.cartButton.focus();
});

els.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderProducts();
});

/* ---------- boot ---------- */

renderFilters();
renderProducts();
renderCart();
updateBadge();
