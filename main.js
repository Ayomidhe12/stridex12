/* ============================================================
   STRIDEX — Premium Sportswear & Sneaker Store
   Main JavaScript
   ============================================================ */

"use strict";

/* ── Product Data ─────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    brand: "Adidas",
    name: "Ultraboost 5",
    price: 189.95,
    oldPrice: 220,
    rating: 4.8,
    reviews: 1240,
    badge: "new",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: "running",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    desc: "The Ultraboost 5 delivers maximum energy return with Primeknit+ upper and Linear Energy Push system."
  },
  {
    id: 2,
    brand: "Nike",
    name: "Air Max DN",
    price: 165.00,
    oldPrice: null,
    rating: 4.6,
    reviews: 873,
    badge: "hot",
    sizes: [7, 8, 9, 9.5, 10, 11, 12],
    category: "lifestyle",
    img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80",
    desc: "Air Max DN features the new Dynamic Air unit system for a floating, lightweight ride."
  },
  {
    id: 3,
    brand: "New Balance",
    name: "990v6",
    price: 199.95,
    oldPrice: 230,
    rating: 4.9,
    reviews: 542,
    badge: "sale",
    sizes: [7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    category: "lifestyle",
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",
    desc: "Made in USA. The 990v6 is the pinnacle of New Balance craftsmanship with premium suede and mesh upper."
  },
  {
    id: 4,
    brand: "Jordan",
    name: "Air Jordan 1 Retro High OG",
    price: 180.00,
    oldPrice: null,
    rating: 4.9,
    reviews: 3021,
    badge: "hot",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12, 13],
    category: "basketball",
    img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80",
    desc: "The silhouette that changed everything. The Air Jordan 1 Retro High returns in premium leather."
  },
  {
    id: 5,
    brand: "Nike",
    name: "Pegasus 41",
    price: 130.00,
    oldPrice: 145,
    rating: 4.7,
    reviews: 2187,
    badge: "sale",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: "running",
    img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80",
    desc: "The Pegasus 41 is engineered for everyday performance with React X foam and Air Zoom units."
  },
  {
    id: 6,
    brand: "Puma",
    name: "Deviate Nitro 3",
    price: 149.95,
    oldPrice: null,
    rating: 4.6,
    reviews: 612,
    badge: "new",
    sizes: [7, 8, 9, 9.5, 10, 11, 12],
    category: "running",
    img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80",
    desc: "NITRO Elite foam delivers explosive energy return in every stride for race-day performance."
  },
  {
    id: 7,
    brand: "Adidas",
    name: "Adizero Boston 12",
    price: 139.95,
    oldPrice: 160,
    rating: 4.7,
    reviews: 897,
    badge: "sale",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    category: "running",
    img: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&q=80",
    desc: "Light speed ahead. LIGHTSTRIKE PRO cushioning delivers elite race performance in every step."
  },
  {
    id: 8,
    brand: "Nike",
    name: "Dunk Low Retro",
    price: 110.00,
    oldPrice: null,
    rating: 4.8,
    reviews: 4320,
    badge: "hot",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    category: "lifestyle",
    img: "https://images.unsplash.com/photo-1584735175097-31e5a8bc09b8?w=600&q=80",
    desc: "Born on the hardwood and evolved for the streets. The Dunk Low is an icon reborn."
  }
];

const FLASH_PRODUCTS = PRODUCTS.slice(0, 4);

/* ── Cart State ───────────────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem("stridex_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("stridex_wishlist") || "[]");
let currentProduct = null;
let selectedSize = null;

/* ── DOM Helpers ──────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const el = (tag, cls, html = "") => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};

/* ── Stars ────────────────────────────────────────────────── */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

/* ── Product Card Builder ─────────────────────────────────── */
function buildProductCard(p) {
  const badgeMap = { new: "badge-new", hot: "badge-hot", sale: "badge-sale" };
  const badgeLabel = { new: "New", hot: "🔥 Hot", sale: "Sale" };
  const discount = p.oldPrice
    ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
    : null;
  const isWishlisted = wishlist.includes(p.id);

  const card = el("div", "product-card reveal");
  card.dataset.id = p.id;

  card.innerHTML = `
    <div class="product-image-wrap">
      <img
        class="product-img"
        src="${p.img}"
        alt="${p.name}"
        loading="lazy"
        onerror="this.src='https://via.placeholder.com/400x400/121212/444?text=STRIDEX'"
      >
      <div class="product-badges">
        ${p.badge ? `<span class="badge ${badgeMap[p.badge]}">${badgeLabel[p.badge]}</span>` : ""}
        ${discount ? `<span class="badge badge-sale">-${discount}%</span>` : ""}
      </div>
      <div class="quick-actions">
        <button class="quick-btn wishlist-btn" data-id="${p.id}" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button class="quick-btn" onclick="openQuickView(${p.id})" aria-label="Quick view">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
      <div class="quick-view-bar" onclick="openQuickView(${p.id})">Quick View</div>
    </div>
    <div class="product-info">
      <p class="product-brand">${p.brand}</p>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-rating">
        <span class="stars">${renderStars(p.rating)}</span>
        <span class="rating-count">(${p.reviews.toLocaleString()})</span>
      </div>
      <div class="product-footer">
        <div class="product-price-wrap">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          ${p.oldPrice ? `<span class="product-price-old">$${p.oldPrice.toFixed(2)}</span>` : ""}
        </div>
        <button class="add-to-cart" onclick="addToCartFromCard(${p.id})" aria-label="Add to cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  // Wishlist button
  card.querySelector(".wishlist-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWishlist(p.id, card.querySelector(".wishlist-btn"));
  });

  return card;
}

/* ── Render Products ──────────────────────────────────────── */
function renderProducts(filter = "all") {
  const grid = $("#products-grid");
  if (!grid) return;

  const list = filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = "";
  list.forEach((p, i) => {
    const card = buildProductCard(p);
    card.style.transitionDelay = `${i * 0.07}s`;
    grid.appendChild(card);
  });

  // Re-init scroll reveals
  initReveal();
}

/* ── Filter Tabs ──────────────────────────────────────────── */
function initFilterTabs() {
  $$(".filter-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".filter-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderProducts(tab.dataset.filter);
    });
  });
}

/* ── Cart Logic ───────────────────────────────────────────── */
function saveCart() {
  localStorage.setItem("stridex_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(product, size) {
  const existing = cart.find(i => i.id === product.id && i.size === size);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, brand: product.brand,
      price: product.price, img: product.img, size, qty: 1 });
  }
  saveCart();
  showToast(`Added ${product.name} to cart! 🛒`);
}

function addToCartFromCard(id) {
  const p = PRODUCTS.find(p => p.id === id);
  if (!p) return;
  addToCart(p, p.sizes[0]);
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCartItems();
}

function changeQty(idx, delta) {
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart();
  renderCartItems();
}

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}
function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

function updateCartUI() {
  $$(".cart-badge").forEach(b => {
    b.textContent = getCartCount();
    b.style.display = getCartCount() ? "flex" : "none";
  });
}

function renderCartItems() {
  const wrap = $("#cart-items-wrap");
  if (!wrap) return;

  if (cart.length === 0) {
    wrap.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <p>Your cart is empty</p>
      </div>`;
    updateSubtotal();
    return;
  }

  wrap.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"
           onerror="this.src='https://via.placeholder.com/80x80/161616/444?text=X'">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-variant">${item.brand} · Size ${item.size}</p>
        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        <div class="cart-qty-wrap">
          <button class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
          <button class="cart-item-remove" onclick="removeFromCart(${idx})">Remove</button>
        </div>
      </div>
    </div>`).join("");

  updateSubtotal();
}

function updateSubtotal() {
  const el = $("#cart-subtotal-price");
  if (el) el.textContent = `$${getCartTotal().toFixed(2)}`;
}

/* ── Cart Sidebar ─────────────────────────────────────────── */
function openCart() {
  renderCartItems();
  $("#cart-overlay").classList.add("open");
  $("#cart-sidebar").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#cart-overlay").classList.remove("open");
  $("#cart-sidebar").classList.remove("open");
  document.body.style.overflow = "";
}

/* ── Wishlist ─────────────────────────────────────────────── */
function saveWishlist() {
  localStorage.setItem("stridex_wishlist", JSON.stringify(wishlist));
}
function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.querySelector("svg").setAttribute("fill", "currentColor");
    showToast("Added to wishlist ❤️");
  } else {
    wishlist.splice(idx, 1);
    btn.querySelector("svg").setAttribute("fill", "none");
    showToast("Removed from wishlist");
  }
  saveWishlist();
}

/* ── Quick View Modal ─────────────────────────────────────── */
function openQuickView(id) {
  currentProduct = PRODUCTS.find(p => p.id === id);
  if (!currentProduct) return;
  selectedSize = null;

  const modal = $("#quick-view-modal");
  modal.querySelector(".modal-brand").textContent = currentProduct.brand;
  modal.querySelector(".modal-name").textContent = currentProduct.name;
  modal.querySelector(".modal-price").textContent = `$${currentProduct.price.toFixed(2)}`;
  const oldP = modal.querySelector(".modal-price-old");
  oldP.textContent = currentProduct.oldPrice ? `$${currentProduct.oldPrice.toFixed(2)}` : "";
  modal.querySelector(".modal-rating").textContent =
    `${renderStars(currentProduct.rating)} (${currentProduct.reviews.toLocaleString()})`;
  modal.querySelector(".modal-desc").textContent = currentProduct.desc;
  const img = modal.querySelector(".modal-img");
  img.src = currentProduct.img;
  img.alt = currentProduct.name;

  // Sizes
  const sizeGrid = modal.querySelector(".size-grid");
  sizeGrid.innerHTML = currentProduct.sizes.map(s =>
    `<button class="size-btn" data-size="${s}" onclick="selectSize(this, ${s})">${s}</button>`
  ).join("");

  $("#modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  $("#modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function selectSize(btn, size) {
  $$(".size-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selectedSize = size;
}

function addToCartFromModal() {
  if (!currentProduct) return;
  if (!selectedSize) {
    showToast("Please select a size first 👟", "warning");
    return;
  }
  addToCart(currentProduct, selectedSize);
  closeQuickView();
  openCart();
}

/* ── Checkout (demo) ──────────────────────────────────────── */
function proceedToCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty!", "warning");
    return;
  }
  showToast("Redirecting to secure checkout… 🔒");
  setTimeout(() => {
    alert(`Order Summary:\n${cart.map(i => `${i.name} (x${i.qty}) — $${(i.price * i.qty).toFixed(2)}`).join('\n')}\n\nTotal: $${getCartTotal().toFixed(2)}\n\nIn production this would redirect to Stripe/Paystack.`);
  }, 600);
}

/* ── Toast ────────────────────────────────────────────────── */
function showToast(msg, type = "success") {
  const container = $("#toast-container");
  if (!container) return;

  const toast = el("div", "toast");
  toast.innerHTML = `
    <span class="toast-icon">${type === "warning" ? "⚠️" : "✅"}</span>
    <span class="toast-msg">${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("removing");
    toast.addEventListener("animationend", () => toast.remove());
  }, 3000);
}

/* ── Navbar ───────────────────────────────────────────────── */
function initNavbar() {
  const navbar = $(".navbar");
  const hamburger = $(".hamburger");
  const mobileNav = $(".mobile-nav");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileNav.classList.toggle("open");
    document.body.style.overflow = mobileNav.classList.contains("open") ? "hidden" : "";
  });

  // Close mobile nav on link click
  $$(".mobile-nav a").forEach(a => {
    a.addEventListener("click", () => {
      hamburger?.classList.remove("open");
      mobileNav?.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

/* ── Countdown Timer ──────────────────────────────────────── */
function initCountdown() {
  const target = new Date();
  target.setHours(target.getHours() + 5, 47, 23, 0);

  function tick() {
    const now = new Date();
    let diff = Math.max(0, Math.floor((target - now) / 1000));

    const h = Math.floor(diff / 3600);
    diff %= 3600;
    const m = Math.floor(diff / 60);
    const s = diff % 60;

    const pad = n => String(n).padStart(2, "0");
    const hEl = $("#countdown-h");
    const mEl = $("#countdown-m");
    const sEl = $("#countdown-s");
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
}

/* ── Scroll Reveal ────────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  $$(".reveal, .reveal-left, .reveal-right").forEach(el => {
    if (!el.classList.contains("visible")) observer.observe(el);
  });
}

/* ── Ticker duplication ───────────────────────────────────── */
function initTicker() {
  const track = $(".ticker-track");
  if (!track) return;
  const clone = track.cloneNode(true);
  $(".ticker").appendChild(clone);
}

/* ── Newsletter ───────────────────────────────────────────── */
function handleNewsletter(e) {
  e.preventDefault();
  const input = $("#newsletter-email");
  if (!input || !input.value) return;
  showToast(`Subscribed with ${input.value} 🎉`);
  input.value = "";
}

/* ── Search ───────────────────────────────────────────────── */
function initSearch() {
  const input = $("#nav-search");
  if (!input) return;

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase();
    if (!q) { renderProducts(); return; }
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    );
    const grid = $("#products-grid");
    if (!grid) return;
    grid.innerHTML = "";
    results.forEach(p => grid.appendChild(buildProductCard(p)));
    initReveal();
    // Scroll to products
    document.querySelector(".products-section")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* ── Hero CTA scroll ──────────────────────────────────────── */
function scrollToProducts() {
  document.querySelector(".products-section")?.scrollIntoView({ behavior: "smooth" });
}

/* ── Cursor glow effect (desktop) ─────────────────────────── */
function initCursorGlow() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const glow = el("div", "");
  glow.style.cssText = `
    position:fixed;pointer-events:none;z-index:9998;
    width:300px;height:300px;border-radius:50%;
    background:radial-gradient(circle, rgba(232,255,0,0.04) 0%, transparent 70%);
    transform:translate(-50%,-50%);transition:left 0.1s,top 0.1s;
  `;
  document.body.appendChild(glow);
  document.addEventListener("mousemove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top  = e.clientY + "px";
  });
}

/* ── Lazy image fallback ──────────────────────────────────── */
function initLazyImages() {
  $$("img[loading='lazy']").forEach(img => {
    img.addEventListener("error", () => {
      img.src = "https://via.placeholder.com/400x400/121212/333?text=STRIDEX";
    });
  });
}

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  // Render dynamic content
  renderProducts();
  initFilterTabs();

  // UI
  initNavbar();
  initTicker();
  initCountdown();
  initReveal();
  initSearch();
  initCursorGlow();
  initLazyImages();

  // Cart badge
  updateCartUI();

  // Cart events
  $("#cart-overlay")?.addEventListener("click", closeCart);
  $("#cart-close-btn")?.addEventListener("click", closeCart);

  // Modal events
  $("#modal-overlay")?.addEventListener("click", (e) => {
    if (e.target === $("#modal-overlay")) closeQuickView();
  });
  $("#modal-close-btn")?.addEventListener("click", closeQuickView);

  // Newsletter
  $("#newsletter-form")?.addEventListener("submit", handleNewsletter);

  // Keyboard accessibility
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeCart();
      closeQuickView();
    }
  });
});

/* ── Expose globals for inline handlers ───────────────────── */
window.openCart        = openCart;
window.closeCart       = closeCart;
window.openQuickView   = openQuickView;
window.closeQuickView  = closeQuickView;
window.selectSize      = selectSize;
window.addToCartFromModal = addToCartFromModal;
window.addToCartFromCard  = addToCartFromCard;
window.changeQty       = changeQty;
window.removeFromCart  = removeFromCart;
window.proceedToCheckout = proceedToCheckout;
window.scrollToProducts  = scrollToProducts;
