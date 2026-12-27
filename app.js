(() => {
  "use strict";

  let STORE = window.LRStore ? window.LRStore.loadStoreData() : null;
  let BRAND = STORE ? STORE.brand : window.LEGAL_RIGHTS_BRAND;
  let CATEGORIES = STORE ? STORE.categories : (window.CATEGORIES || []);
  let BOOKS = STORE ? STORE.books : (window.BOOKS_CATALOG || []);
  let LEGAL_TOPICS = STORE ? STORE.legalTopics : (window.LEGAL_RIGHTS_TOPICS || []);
  let REVIEWS = STORE ? STORE.reviews : (window.REVIEWS || []);

  let FREE_SHIPPING_THRESHOLD = BRAND ? Number(BRAND.freeShippingThreshold) || 750 : 750;
  let SHIPPING_FEE = BRAND && BRAND.shippingFee !== undefined ? Number(BRAND.shippingFee) : 60;
  let PROMO_CODE = (BRAND && BRAND.promoCode ? BRAND.promoCode : "LEGAL10").toUpperCase();
  let PROMO_DISCOUNT_PCT = BRAND && BRAND.promoDiscountPct !== undefined ? Number(BRAND.promoDiscountPct) : 10;

  const state = {
    category: "all",
    search: "",
    sort: "popular",
    couponApplied: false,
    cart: loadStorage("legalRightsCart", []),
    wishlist: loadStorage("legalRightsWishlist", []),
    orders: window.LRStore ? window.LRStore.loadOrders() : loadStorage("legalRightsOrders", {
      "LR-2026-1042": {
        id: "LR-2026-1042",
        customer: "Sample Judiciary Aspirant",
        total: 1499,
        statusStep: 2,
        date: "2026-12-01"
      }
    })
  };

  function reloadStoreFromStorage() {
    if (!window.LRStore) return;
    STORE = window.LRStore.loadStoreData();
    BRAND = STORE.brand;
    CATEGORIES = STORE.categories;
    BOOKS = STORE.books;
    LEGAL_TOPICS = STORE.legalTopics;
    REVIEWS = STORE.reviews;
    FREE_SHIPPING_THRESHOLD = Number(BRAND.freeShippingThreshold) || 750;
    SHIPPING_FEE = BRAND.shippingFee !== undefined ? Number(BRAND.shippingFee) : 60;
    PROMO_CODE = (BRAND.promoCode || "LEGAL10").toUpperCase();
    PROMO_DISCOUNT_PCT = BRAND.promoDiscountPct !== undefined ? Number(BRAND.promoDiscountPct) : 10;
    state.orders = window.LRStore.loadOrders();
    applyBrandSettingsToDOM();
    renderCategories();
    renderFeaturedAndNew();
    renderCatalog();
    renderLegalRights();
    renderReviews();
    updateCartUI();
    updateWishlistUI();
  }

  function applyBrandSettingsToDOM() {
    if (!BRAND) return;
    const heroTitle = document.querySelector(".hero-title");
    const heroSub = document.querySelector(".hero-subtitle");
    const annShip = document.querySelector(".announcement-shipping");
    const couponInput = document.getElementById("couponInput");
    const footerShip = document.querySelector(".footer-ship-note");
    if (heroTitle && BRAND.heroTitle) heroTitle.textContent = BRAND.heroTitle;
    if (heroSub && BRAND.heroSubtitle) heroSub.textContent = BRAND.heroSubtitle;
    if (annShip && BRAND.announcementNote) annShip.textContent = BRAND.announcementNote;
    if (couponInput) couponInput.placeholder = `Promo code (try ${PROMO_CODE})`;
    if (footerShip) {
      footerShip.innerHTML = `Free Shipping on Orders Over ₹${FREE_SHIPPING_THRESHOLD} · Genuine Law Books · <a href="admin.html" style="text-decoration:underline; color:var(--teal);">Admin Login</a>`;
    }
    document.querySelectorAll(".brand-name").forEach((el) => {
      if (BRAND.name) el.textContent = BRAND.name;
    });
    document.querySelectorAll(".brand-sub").forEach((el) => {
      if (BRAND.handle) el.textContent = BRAND.handle;
    });
    if (BRAND.whatsappUrl) {
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
        if (!a.dataset.keepCustomText && !a.id) {
          a.href = BRAND.whatsappUrl;
        }
      });
    }
    if (BRAND.whatsappGroupUrl) {
      document.querySelectorAll('a[href^="https://chat.whatsapp.com/"]').forEach((a) => {
        a.href = BRAND.whatsappGroupUrl;
      });
    }
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function calcDiscountPct(mrp, price) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function getCategorySvg(iconName) {
    const icons = {
      book: `<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="16" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>`,
      student: `<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
      briefcase: `<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
      rupee: `<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12"/><path d="M6 8h12"/><path d="M6 13l8.5 8"/><path d="M6 13h3a4.5 4.5 0 0 0 0-9"/></svg>`,
      scales: `<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="20"/><line x1="6" y1="20" x2="18" y2="20"/><path d="M5 7h14"/><path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7z"/><path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7z"/></svg>`
    };
    return icons[iconName] || icons.book;
  }

  function renderBookCoverMarkup(book) {
    return `
      <img src="${escapeHtml(book.coverImage)}" data-fallback-src="${escapeHtml(book.remoteCoverImage || "")}" data-book-title="${escapeHtml(book.title)}" alt="${escapeHtml(book.title)}" class="book-cover-photo" loading="eager" decoding="async" />
    `;
  }

  function isWishlisted(bookId) {
    return state.wishlist.includes(bookId);
  }

  function renderBookCard(book) {
    const discount = calcDiscountPct(book.mrp, book.price);
    const wishActive = isWishlisted(book.id);
    const inStock = book.inStock !== false;
    return `
      <article class="book-card ${inStock ? "" : "is-out-of-stock"}" data-book-id="${escapeHtml(book.id)}">
        <div class="book-cover-wrap" data-open-book="${escapeHtml(book.id)}" role="button" tabindex="0" aria-label="View details for ${escapeHtml(book.title)}">
          ${inStock ? (discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : "") : `<span class="out-of-stock-badge">Out of Stock</span>`}
          ${renderBookCoverMarkup(book)}
          <button type="button" class="card-wishlist-fab ${wishActive ? "active" : ""}" data-toggle-wish="${escapeHtml(book.id)}" aria-label="Toggle wishlist for ${escapeHtml(book.title)}">
            ${wishActive ? "♥" : "♡"}
          </button>
        </div>
        <div class="book-info">
          <span class="book-category-label">${escapeHtml(book.categoryLabel)}</span>
          <button type="button" class="book-title-btn" data-open-book="${escapeHtml(book.id)}">${escapeHtml(book.title)}</button>
          <div class="book-prices">
            <span class="price-mrp">${formatINR(book.mrp)}</span>
            <span class="price-sale">${formatINR(book.price)}</span>
          </div>
          <div class="book-card-actions">
            ${
              inStock
                ? `<button type="button" class="btn btn-primary btn-sm btn-block" data-add-cart="${escapeHtml(book.id)}">Add to Cart</button>`
                : `<button type="button" class="btn btn-sm btn-block" disabled>Out of Stock</button>`
            }
            <button type="button" class="card-wishlist-text ${wishActive ? "active" : ""}" data-toggle-wish="${escapeHtml(book.id)}">
              ${wishActive ? "♥ In Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderCategories() {
    const container = document.getElementById("categoriesGrid");
    if (!container) return;
    container.innerHTML = CATEGORIES.map(
      (cat) => `
      <button type="button" class="category-card" data-category-jump="${escapeHtml(cat.id)}">
        <span class="category-circle">${getCategorySvg(cat.icon)}</span>
        <span class="category-name">${escapeHtml(cat.shortLabel)}</span>
        <span class="category-desc">${escapeHtml(cat.description)}</span>
      </button>
    `
    ).join("");
  }

  function renderFeaturedAndNew() {
    const featuredEl = document.getElementById("featuredBooksGrid");
    const newEl = document.getElementById("newArrivalsGrid");

    if (featuredEl) {
      const featured = BOOKS.filter((b) => b.featured).slice(0, 8);
      featuredEl.innerHTML = featured.map(renderBookCard).join("");
    }
    if (newEl) {
      const arrivals = BOOKS.filter((b) => b.isNew).slice(0, 4);
      newEl.innerHTML = arrivals.map(renderBookCard).join("");
    }
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();
  }

  function getFilteredCatalogBooks() {
    const q = state.search.trim().toLowerCase();
    const filtered = BOOKS.filter((book) => {
      const catMatch = state.category === "all" || book.category === state.category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${book.title} ${book.subtitle} ${book.publisher} ${book.author} ${book.categoryLabel} ${book.shortDesc}`.toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    if (state.sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sort === "discount") {
      sorted.sort((a, b) => calcDiscountPct(b.mrp, b.price) - calcDiscountPct(a.mrp, a.price));
    } else if (state.sort === "latest") {
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.reviewsCount - a.reviewsCount);
    } else {
      sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.reviewsCount - a.reviewsCount);
    }
    return sorted;
  }

  function renderCatalog() {
    const grid = document.getElementById("catalogBooksGrid");
    const empty = document.getElementById("catalogEmptyState");
    const countEl = document.getElementById("catalogResultCount");
    if (!grid) return;

    const items = getFilteredCatalogBooks();
    if (countEl) {
      countEl.textContent = `Showing ${items.length} of ${BOOKS.length} curated law books`;
    }

    if (items.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
    } else {
      if (empty) empty.hidden = true;
      grid.innerHTML = items.map(renderBookCard).join("");
    }
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();

    document.querySelectorAll("#categoryFilterPills .pill-btn").forEach((pill) => {
      const isMatch = pill.dataset.category === state.category;
      pill.classList.toggle("active", isMatch);
      pill.setAttribute("aria-selected", String(isMatch));
    });
  }

  function renderLegalRights() {
    const grid = document.getElementById("legalRightsGrid");
    if (!grid) return;
    grid.innerHTML = LEGAL_TOPICS.map(
      (topic) => `
      <article class="rights-card">
        <span class="rights-tag">${escapeHtml(topic.tag)}</span>
        <h3>${escapeHtml(topic.title)}</h3>
        <p>${escapeHtml(topic.summary)}</p>
        <div class="rights-card-footer">
          <span class="rights-source">${escapeHtml(topic.sourceLabel)}</span>
          <button type="button" class="btn btn-outline btn-sm" data-open-rights="${escapeHtml(topic.id)}">Read Legal Brief</button>
        </div>
      </article>
    `
    ).join("");
  }

  function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    if (!grid) return;
    grid.innerHTML = REVIEWS.map(
      (rev) => `
      <article class="review-card">
        <div class="review-stars" aria-label="${rev.rating} out of 5 stars">★★★★★</div>
        <p>“${escapeHtml(rev.text)}”</p>
        <div class="review-author">
          <strong>${escapeHtml(rev.name)}</strong>
          <span>${escapeHtml(rev.role)}</span>
        </div>
      </article>
    `
    ).join("");
  }

  /* -------------------- Cart & Wishlist Logic -------------------- */
  function addToCart(bookId, qty = 1) {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;
    if (book.inStock === false) {
      showToast("Sorry, this book is currently out of stock.");
      return;
    }
    const existing = state.cart.find((item) => item.id === bookId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: bookId, qty });
    }
    saveStorage("legalRightsCart", state.cart);
    updateCartUI();
    showToast(`Added "${book.title.slice(0, 34)}..." to cart`);
  }

  function updateCartQty(bookId, delta) {
    const item = state.cart.find((i) => i.id === bookId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== bookId);
    }
    saveStorage("legalRightsCart", state.cart);
    updateCartUI();
  }

  function removeFromCart(bookId) {
    state.cart = state.cart.filter((i) => i.id !== bookId);
    saveStorage("legalRightsCart", state.cart);
    updateCartUI();
  }

  function toggleWishlist(bookId) {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;
    if (state.wishlist.includes(bookId)) {
      state.wishlist = state.wishlist.filter((id) => id !== bookId);
      showToast("Removed from wishlist");
    } else {
      state.wishlist.push(bookId);
      showToast("Saved to wishlist");
    }
    saveStorage("legalRightsWishlist", state.wishlist);
    renderFeaturedAndNew();
    renderCatalog();
    updateWishlistUI();
  }

  function computeCartTotals() {
    let subtotal = 0;
    let totalItems = 0;
    state.cart.forEach((entry) => {
      const book = BOOKS.find((b) => b.id === entry.id);
      if (book) {
        subtotal += book.price * entry.qty;
        totalItems += entry.qty;
      }
    });
    const discount = state.couponApplied ? Math.round(subtotal * (PROMO_DISCOUNT_PCT / 100)) : 0;
    const netSubtotal = Math.max(0, subtotal - discount);
    const shipping = netSubtotal === 0 || netSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const grandTotal = netSubtotal + shipping;
    return { subtotal, discount, netSubtotal, shipping, grandTotal, totalItems };
  }

  function updateCartUI() {
    const { subtotal, discount, netSubtotal, shipping, grandTotal, totalItems } = computeCartTotals();
    const badge = document.getElementById("cartBadge");
    const drawerCount = document.getElementById("cartDrawerCount");
    const container = document.getElementById("cartItemsContainer");
    const footer = document.getElementById("cartFooter");

    if (badge) badge.textContent = String(totalItems);
    if (drawerCount) drawerCount.textContent = String(totalItems);

    const progressText = document.getElementById("shippingProgressText");
    const progressBar = document.getElementById("shippingProgressBar");
    if (progressText && progressBar) {
      if (netSubtotal >= FREE_SHIPPING_THRESHOLD) {
        progressText.textContent = "Unlocked FREE shipping on your order!";
        progressBar.style.width = "100%";
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - netSubtotal;
        const pct = Math.min(100, Math.round((netSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
        progressText.textContent = `Add ${formatINR(remaining)} more for FREE shipping (₹${FREE_SHIPPING_THRESHOLD}+)`;
        progressBar.style.width = `${pct}%`;
      }
    }

    if (container) {
      if (state.cart.length === 0) {
        container.innerHTML = `<div class="panel-empty"><p>Your shopping cart is empty.</p><p>Explore Bare Acts, AIBE combos &amp; Judiciary guides to get started.</p></div>`;
        if (footer) footer.hidden = true;
      } else {
        if (footer) footer.hidden = false;
        container.innerHTML = state.cart
          .map((entry) => {
            const book = BOOKS.find((b) => b.id === entry.id);
            if (!book) return "";
            return `
              <div class="cart-item">
                <img src="${escapeHtml(book.coverImage)}" data-fallback-src="${escapeHtml(book.remoteCoverImage || "")}" data-book-title="${escapeHtml(book.title)}" alt="${escapeHtml(book.title)}" class="cart-mini-photo" loading="eager" />
                <div>
                  <h4 class="cart-item-title">${escapeHtml(book.title)}</h4>
                  <div class="cart-item-price">${formatINR(book.price)}</div>
                  <div class="cart-item-controls">
                    <div class="qty-stepper">
                      <button type="button" data-cart-dec="${escapeHtml(book.id)}" aria-label="Decrease quantity">-</button>
                      <span>${entry.qty}</span>
                      <button type="button" data-cart-inc="${escapeHtml(book.id)}" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="remove-btn" data-cart-remove="${escapeHtml(book.id)}">Remove</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    const subEl = document.getElementById("cartSubtotal");
    const discRow = document.getElementById("cartDiscountRow");
    const discVal = document.getElementById("cartDiscountVal");
    const shipVal = document.getElementById("cartShippingVal");
    const grandEl = document.getElementById("cartGrandTotal");

    if (subEl) subEl.textContent = formatINR(subtotal);
    if (discRow && discVal) {
      discRow.hidden = discount <= 0;
      discVal.textContent = `-${formatINR(discount)}`;
    }
    if (shipVal) shipVal.textContent = shipping === 0 ? "FREE" : formatINR(shipping);
    if (grandEl) grandEl.textContent = formatINR(grandTotal);
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();
  }

  function updateWishlistUI() {
    const badge = document.getElementById("wishlistBadge");
    const countEl = document.getElementById("wishlistDrawerCount");
    const container = document.getElementById("wishlistItemsContainer");
    if (badge) badge.textContent = String(state.wishlist.length);
    if (countEl) countEl.textContent = String(state.wishlist.length);

    if (!container) return;
    if (state.wishlist.length === 0) {
      container.innerHTML = `<div class="panel-empty"><p>Your wishlist is empty.</p><p>Tap the heart icon on any law book to save it for later.</p></div>`;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const book = BOOKS.find((b) => b.id === id);
        if (!book) return "";
        return `
          <div class="cart-item">
            <img src="${escapeHtml(book.coverImage)}" data-fallback-src="${escapeHtml(book.remoteCoverImage || "")}" data-book-title="${escapeHtml(book.title)}" alt="${escapeHtml(book.title)}" class="cart-mini-photo" loading="eager" />
            <div>
              <h4 class="cart-item-title">${escapeHtml(book.title)}</h4>
              <div class="cart-item-price">${formatINR(book.price)}</div>
              <div class="cart-item-controls">
                <button type="button" class="btn btn-primary btn-sm" data-move-cart="${escapeHtml(book.id)}">Move to Cart</button>
                <button type="button" class="remove-btn" data-toggle-wish="${escapeHtml(book.id)}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* -------------------- Drawers & Modals -------------------- */
  function toggleMobileDrawer(open) {
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const btn = document.getElementById("mobileMenuOpen");
    if (!drawer || !backdrop) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    backdrop.hidden = !open;
    if (btn) btn.setAttribute("aria-expanded", String(open));
  }

  function toggleSidePanel(panelId, backdropId, open) {
    const panel = document.getElementById(panelId);
    const backdrop = document.getElementById(backdropId);
    if (!panel || !backdrop) return;
    panel.classList.toggle("open", open);
    panel.setAttribute("aria-hidden", String(!open));
    backdrop.hidden = !open;
  }

  function openProductModal(bookId) {
    const book = BOOKS.find((b) => b.id === bookId);
    const backdrop = document.getElementById("productModalBackdrop");
    const body = document.getElementById("productModalBody");
    if (!book || !backdrop || !body) return;

    const discount = calcDiscountPct(book.mrp, book.price);
    const savedAmt = Math.max(0, book.mrp - book.price);
    const inStock = book.inStock !== false;
    let modalQty = 1;

    body.innerHTML = `
      <div class="pm-cover-box">
        ${inStock ? (discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : "") : `<span class="out-of-stock-badge">Out of Stock</span>`}
        ${renderBookCoverMarkup(book)}
      </div>
      <div>
        <span class="book-category-label">${escapeHtml(book.categoryLabel)}</span>
        <span class="stock-pill ${inStock ? "in-stock" : "out-of-stock"}">${inStock ? "In Stock" : "Out of Stock"}</span>
        <h3 class="pm-title" id="pmTitle">${escapeHtml(book.title)}</h3>
        <div class="pm-meta">
          By <strong>${escapeHtml(book.author)}</strong> · Publisher: <strong>${escapeHtml(book.publisher)}</strong> · ★ ${book.rating} (${book.reviewsCount} reviews)
        </div>
        <div class="pm-price-row">
          <span class="pm-sale">${formatINR(book.price)}</span>
          <span class="pm-mrp">${formatINR(book.mrp)}</span>
          ${savedAmt > 0 ? `<span class="pm-save-pill">Save ${formatINR(savedAmt)}</span>` : ""}
        </div>
        <p>${escapeHtml(book.shortDesc)}</p>
        <ul class="pm-details-list">
          ${(book.details || []).map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
        <div class="pm-actions-row">
          <div class="qty-stepper">
            <button type="button" id="pmDec" aria-label="Decrease quantity" ${inStock ? "" : "disabled"}>-</button>
            <span id="pmQtyVal">1</span>
            <button type="button" id="pmInc" aria-label="Increase quantity" ${inStock ? "" : "disabled"}>+</button>
          </div>
          <button type="button" class="btn btn-primary" id="pmAddCart" ${inStock ? "" : "disabled"}>${inStock ? "Add to Cart" : "Out of Stock"}</button>
          <button type="button" class="btn btn-outline" id="pmBuyNow" ${inStock ? "" : "disabled"}>Buy Now</button>
        </div>
        <div class="pm-share-row">
          <span>Order / Share:</span>
          <a href="${BRAND.whatsappUrl}" id="pmWaOrder" target="_blank" rel="noopener noreferrer" class="pill-btn" style="border-color:#1fb857; color:#199c48;">${inStock ? "Order on WhatsApp" : "Request Restock on WhatsApp"}</a>
          <a href="${escapeHtml(book.coverImage)}" download class="pill-btn">Download Cover Photo</a>
          <button type="button" class="pill-btn" id="pmCopyLink">Copy Book Info</button>
        </div>
      </div>
    `;

    backdrop.hidden = false;
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();

    const qtySpan = document.getElementById("pmQtyVal");
    const pmWaLink = document.getElementById("pmWaOrder");
    function updateProductWaLink() {
      if (!pmWaLink) return;
      const lineTotal = book.price * modalQty;
      const msg = [
        "Hello Legal Rights,",
        "I would like to order & pay for the following book:",
        "",
        `Book: ${book.title}`,
        `Publisher: ${book.publisher}`,
        `Category: ${book.categoryLabel}`,
        `Quantity: ${modalQty}`,
        `Unit Price: ${formatINR(book.price)}`,
        `Total Amount: ${formatINR(lineTotal)}`,
        "",
        "Please share payment details / QR code to confirm my order."
      ].join("\n");
      pmWaLink.href = `${BRAND.whatsappUrl}?text=${encodeURIComponent(msg)}`;
    }
    updateProductWaLink();

    document.getElementById("pmDec")?.addEventListener("click", () => {
      modalQty = Math.max(1, modalQty - 1);
      if (qtySpan) qtySpan.textContent = String(modalQty);
      updateProductWaLink();
    });
    document.getElementById("pmInc")?.addEventListener("click", () => {
      modalQty += 1;
      if (qtySpan) qtySpan.textContent = String(modalQty);
      updateProductWaLink();
    });
    document.getElementById("pmAddCart")?.addEventListener("click", () => {
      addToCart(book.id, modalQty);
    });
    document.getElementById("pmBuyNow")?.addEventListener("click", () => {
      addToCart(book.id, modalQty);
      backdrop.hidden = true;
      openCheckoutModal();
    });
    document.getElementById("pmCopyLink")?.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${book.title} (${formatINR(book.price)}) — Legal Rights @legalrights__`).catch(() => {});
      }
      showToast("Book details copied!");
    });
  }

  function openRightsModal(topicId) {
    const topic = LEGAL_TOPICS.find((t) => t.id === topicId);
    const backdrop = document.getElementById("rightsModalBackdrop");
    const body = document.getElementById("rightsModalBody");
    if (!topic || !backdrop || !body) return;

    const recBook = BOOKS.find((b) => b.id === topic.recommendedBookId);
    body.innerHTML = `
      <span class="rights-tag">${escapeHtml(topic.tag)} · ${escapeHtml(topic.sourceLabel)}</span>
      <h3 id="rmTitle">${escapeHtml(topic.title)}</h3>
      <p>${escapeHtml(topic.summary)}</p>
      <h4>Key Statutory &amp; Practical Takeaways</h4>
      <ul class="rights-modal-list">
        ${topic.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
      </ul>
      ${
        recBook
          ? `<div class="form-feedback" style="background:#f0fdfa; border-color:#99f6e4; color:#134e4a; margin-bottom:16px;">
              <strong>Recommended Book:</strong> ${escapeHtml(recBook.title)} (${formatINR(recBook.price)})
            </div>`
          : ""
      }
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        ${recBook ? `<button type="button" class="btn btn-primary" id="rmViewBook">View Recommended Book</button>` : ""}
        <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ig">Watch on @legalrights__ ↗</a>
      </div>
    `;
    backdrop.hidden = false;
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();

    if (recBook) {
      document.getElementById("rmViewBook")?.addEventListener("click", () => {
        backdrop.hidden = true;
        openProductModal(recBook.id);
      });
    }
  }

  function openCheckoutModal() {
    const backdrop = document.getElementById("checkoutModalBackdrop");
    const body = document.getElementById("checkoutModalBody");
    if (!backdrop || !body) return;

    const { subtotal, discount, totalItems, grandTotal, shipping } = computeCartTotals();
    if (totalItems === 0) {
      showToast("Add at least one book before checkout.");
      return;
    }

    const itemsSnapshot = state.cart
      .map((entry) => {
        const book = BOOKS.find((b) => b.id === entry.id);
        return book ? { ...book, qty: entry.qty, lineTotal: book.price * entry.qty } : null;
      })
      .filter(Boolean);

    body.innerHTML = `
      <h3 id="coTitle">Checkout &amp; Pay via WhatsApp</h3>
      <p class="section-lead" style="margin-bottom:14px;">
        <strong>${totalItems} book(s)</strong> · Shipping: <strong>${shipping === 0 ? "FREE" : formatINR(shipping)}</strong> · Total Payable: <strong>${formatINR(grandTotal)}</strong>
      </p>
      <div class="form-feedback" style="background:#f0fdfa; border-color:#99f6e4; color:#134e4a; margin-bottom:14px;">
        Submitting this form redirects you to <strong>WhatsApp (${escapeHtml(BRAND.whatsappNumber)})</strong> with an automated message containing your book details and total for payment confirmation.
      </div>
      <form id="checkoutForm">
        <div class="form-row">
          <div class="form-group">
            <label for="coName">Full Name</label>
            <input type="text" id="coName" required placeholder="Your full name" />
          </div>
          <div class="form-group">
            <label for="coPhone">WhatsApp / Phone Number</label>
            <input type="tel" id="coPhone" required placeholder="+91 98XXXXXXXX" />
          </div>
        </div>
        <div class="form-group">
          <label for="coAddress">Complete Delivery Address &amp; PIN Code</label>
          <textarea id="coAddress" rows="3" required placeholder="House/Flat No., Street, City, State, 6-digit PIN"></textarea>
        </div>
        <div class="form-group">
          <label for="coPayment">Preferred Payment Method</label>
          <select id="coPayment">
            <option value="UPI / QR">UPI (GPay / PhonePe / Paytm)</option>
            <option value="Cash on Delivery">Cash on Delivery (COD)</option>
            <option value="Card / NetBanking">Debit / Credit Card / NetBanking</option>
          </select>
        </div>
        <button type="submit" class="btn btn-whatsapp btn-block">Proceed to Payment on WhatsApp (${formatINR(grandTotal)}) ↗</button>
      </form>
    `;

    backdrop.hidden = false;
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();

    document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const customer = document.getElementById("coName").value.trim();
      const phone = document.getElementById("coPhone").value.trim();
      const address = document.getElementById("coAddress").value.trim();
      const paymentMethod = document.getElementById("coPayment").value;
      const orderId = "LR-2026-" + Math.floor(1000 + Math.random() * 9000);

      state.orders[orderId] = {
        id: orderId,
        customer,
        total: grandTotal,
        statusStep: 1,
        date: new Date().toISOString().slice(0, 10)
      };
      saveStorage("legalRightsOrders", state.orders);

      const bookLines = itemsSnapshot.map(
        (item, idx) =>
          `${idx + 1}. ${item.title}\n   Publisher: ${item.publisher}\n   Qty: ${item.qty} x ${formatINR(item.price)} = ${formatINR(item.lineTotal)}`
      );

      const messageLines = [
        "Hello Legal Rights,",
        `I want to complete payment for Order *${orderId}*.`,
        "",
        "*Order Details:*",
        ...bookLines,
        "",
        `Subtotal: ${formatINR(subtotal)}`
      ];
      if (discount > 0) {
        messageLines.push(`Discount (LEGAL10): -${formatINR(discount)}`);
      }
      messageLines.push(
        `Shipping: ${shipping === 0 ? "FREE" : formatINR(shipping)}`,
        `*Total Payable: ${formatINR(grandTotal)}*`,
        "",
        "*Customer & Delivery Details:*",
        `Name: ${customer}`,
        `Phone: ${phone}`,
        `Address: ${address}`,
        `Payment Method: ${paymentMethod}`,
        "",
        "Please share the payment link / QR code to confirm this order."
      );

      const waPaymentUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(messageLines.join("\n"))}`;

      state.cart = [];
      state.couponApplied = false;
      saveStorage("legalRightsCart", state.cart);
      updateCartUI();

      window.open(waPaymentUrl, "_blank", "noopener,noreferrer");

      body.innerHTML = `
        <h3 id="coTitle">Redirecting to WhatsApp for Payment</h3>
        <div class="form-feedback" style="margin-bottom:16px;">
          Thank you, <strong>${escapeHtml(customer)}</strong>! Your order <strong>${escapeHtml(orderId)}</strong> (${formatINR(grandTotal)}) is ready. WhatsApp has been opened with an automated message containing your book details.
        </div>
        <p style="font-size:0.88rem; color:var(--muted);">
          If WhatsApp did not open automatically, click the button below to send your order details to <strong>${escapeHtml(BRAND.whatsappNumber)}</strong>. You can track this order anytime with ID <code>${escapeHtml(orderId)}</code>.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <a href="${waPaymentUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Open WhatsApp for Payment ↗</a>
          <button type="button" class="btn btn-primary" id="coTrackNow">Track Order Now</button>
        </div>
      `;

      document.getElementById("coTrackNow")?.addEventListener("click", () => {
        backdrop.hidden = true;
        openTrackModal(orderId);
      });
    });
  }

  function openTrackModal(prefillId = "") {
    const backdrop = document.getElementById("trackModalBackdrop");
    const input = document.getElementById("trackOrderInput");
    const result = document.getElementById("trackOrderResult");
    if (!backdrop) return;
    backdrop.hidden = false;
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();
    if (input) input.value = prefillId;
    if (result && prefillId) {
      renderOrderTracking(prefillId);
    } else if (result) {
      result.hidden = true;
    }
  }

  function renderOrderTracking(rawId) {
    const result = document.getElementById("trackOrderResult");
    if (!result) return;
    const id = rawId.trim().toUpperCase();
    const order = state.orders[id];
    result.hidden = false;
    if (!order) {
      result.innerHTML = `No order found for <strong>${escapeHtml(id)}</strong>. Try sample ID <code>LR-2026-1042</code> or place a quick test order in the cart.`;
      return;
    }
    const steps = ["Order Confirmed", "Packed & Quality Checked", "In Transit via Courier", "Delivered"];
    result.innerHTML = `
      <div><strong>Order ID:</strong> ${escapeHtml(order.id)}</div>
      <div><strong>Recipient:</strong> ${escapeHtml(order.customer)} · <strong>Total:</strong> ${formatINR(order.total)}</div>
      <ul class="track-steps">
        ${steps
          .map((label, idx) => `<li class="${idx <= order.statusStep ? "done" : ""}">${escapeHtml(label)}</li>`)
          .join("")}
      </ul>
    `;
  }

  function jumpToCategory(categoryId) {
    state.category = categoryId || "all";
    renderCatalog();
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  /* -------------------- Event Binding -------------------- */
  function bindEvents() {
    // Global click delegation for dynamic cards & category jumps
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-category-jump]");
      if (catBtn) {
        jumpToCategory(catBtn.dataset.categoryJump);
        toggleMobileDrawer(false);
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const addCartBtn = e.target.closest("[data-add-cart]");
      if (addCartBtn) {
        addToCart(addCartBtn.dataset.addCart, 1);
        return;
      }

      const openBookBtn = e.target.closest("[data-open-book]");
      if (openBookBtn) {
        openProductModal(openBookBtn.dataset.openBook);
        return;
      }

      const openRightsBtn = e.target.closest("[data-open-rights]");
      if (openRightsBtn) {
        openRightsModal(openRightsBtn.dataset.openRights);
        return;
      }

      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) {
        updateCartQty(decBtn.dataset.cartDec, -1);
        return;
      }

      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) {
        updateCartQty(incBtn.dataset.cartInc, 1);
        return;
      }

      const remBtn = e.target.closest("[data-cart-remove]");
      if (remBtn) {
        removeFromCart(remBtn.dataset.cartRemove);
        return;
      }

      const moveCartBtn = e.target.closest("[data-move-cart]");
      if (moveCartBtn) {
        const id = moveCartBtn.dataset.moveCart;
        addToCart(id, 1);
        state.wishlist = state.wishlist.filter((w) => w !== id);
        saveStorage("legalRightsWishlist", state.wishlist);
        updateWishlistUI();
        renderFeaturedAndNew();
        renderCatalog();
      }
    });

    // Keyboard accessibility for book cover preview
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.matches("[data-open-book]")) {
        openProductModal(e.target.dataset.openBook);
      }
      if (e.key === "Escape") {
        toggleMobileDrawer(false);
        toggleSidePanel("cartDrawer", "cartBackdrop", false);
        toggleSidePanel("wishlistDrawer", "wishlistBackdrop", false);
        ["productModalBackdrop", "rightsModalBackdrop", "checkoutModalBackdrop", "trackModalBackdrop"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.hidden = true;
        });
      }
    });

    // Catalog filters
    document.getElementById("categoryFilterPills")?.addEventListener("click", (e) => {
      const pill = e.target.closest(".pill-btn");
      if (!pill) return;
      state.category = pill.dataset.category;
      renderCatalog();
    });

    document.getElementById("catalogSearchInput")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    document.getElementById("catalogSortSelect")?.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    document.getElementById("resetCatalogFilters")?.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      const input = document.getElementById("catalogSearchInput");
      if (input) input.value = "";
      renderCatalog();
    });

    document.getElementById("newArrivalsViewAll")?.addEventListener("click", () => {
      state.category = "all";
      state.sort = "latest";
      const sel = document.getElementById("catalogSortSelect");
      if (sel) sel.value = "latest";
      renderCatalog();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });

    // Header Search
    const searchBar = document.getElementById("headerSearchBar");
    const searchToggle = document.getElementById("searchToggleBtn");
    searchToggle?.addEventListener("click", () => {
      if (!searchBar) return;
      const opening = searchBar.hidden;
      searchBar.hidden = !opening;
      searchToggle.setAttribute("aria-expanded", String(opening));
      if (opening) document.getElementById("headerSearchInput")?.focus();
    });

    document.getElementById("closeHeaderSearch")?.addEventListener("click", () => {
      if (searchBar) searchBar.hidden = true;
    });

    document.getElementById("headerSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("headerSearchInput")?.value || "";
      state.search = val;
      const catInput = document.getElementById("catalogSearchInput");
      if (catInput) catInput.value = val;
      renderCatalog();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });

    // Mobile drawer
    document.getElementById("mobileMenuOpen")?.addEventListener("click", () => toggleMobileDrawer(true));
    document.getElementById("mobileMenuClose")?.addEventListener("click", () => toggleMobileDrawer(false));
    document.getElementById("drawerBackdrop")?.addEventListener("click", () => toggleMobileDrawer(false));

    document.querySelectorAll(".mobile-nav-link[href^='#']").forEach((link) => {
      link.addEventListener("click", () => toggleMobileDrawer(false));
    });

    document.getElementById("mobileBooksToggle")?.addEventListener("click", () => {
      const btn = document.getElementById("mobileBooksToggle");
      const panel = document.getElementById("mobileBooksPanel");
      if (!btn || !panel) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });

    document.getElementById("mobileSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("mobileSearchInput")?.value || "";
      state.search = val;
      const catInput = document.getElementById("catalogSearchInput");
      if (catInput) catInput.value = val;
      renderCatalog();
      toggleMobileDrawer(false);
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });

    // Cart & Wishlist drawers
    document.getElementById("openCartBtn")?.addEventListener("click", () => toggleSidePanel("cartDrawer", "cartBackdrop", true));
    document.getElementById("footerCartBtn")?.addEventListener("click", () => toggleSidePanel("cartDrawer", "cartBackdrop", true));
    document.getElementById("closeCartBtn")?.addEventListener("click", () => toggleSidePanel("cartDrawer", "cartBackdrop", false));
    document.getElementById("cartBackdrop")?.addEventListener("click", () => toggleSidePanel("cartDrawer", "cartBackdrop", false));

    document.getElementById("openWishlistBtn")?.addEventListener("click", () => toggleSidePanel("wishlistDrawer", "wishlistBackdrop", true));
    document.getElementById("footerWishlistBtn")?.addEventListener("click", () => toggleSidePanel("wishlistDrawer", "wishlistBackdrop", true));
    document.getElementById("closeWishlistBtn")?.addEventListener("click", () => toggleSidePanel("wishlistDrawer", "wishlistBackdrop", false));
    document.getElementById("wishlistBackdrop")?.addEventListener("click", () => toggleSidePanel("wishlistDrawer", "wishlistBackdrop", false));

    // Coupon
    document.getElementById("couponForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = (document.getElementById("couponInput")?.value || "").trim().toUpperCase();
      const msgEl = document.getElementById("couponMsg");
      if (!msgEl) return;
      msgEl.hidden = false;
      if (code === PROMO_CODE) {
        state.couponApplied = true;
        msgEl.textContent = `${PROMO_CODE} applied! ${PROMO_DISCOUNT_PCT}% discount active.`;
        updateCartUI();
      } else {
        state.couponApplied = false;
        msgEl.textContent = `Invalid promo code. Try ${PROMO_CODE} for ${PROMO_DISCOUNT_PCT}% off.`;
        updateCartUI();
      }
    });

    document.getElementById("proceedCheckoutBtn")?.addEventListener("click", () => {
      toggleSidePanel("cartDrawer", "cartBackdrop", false);
      openCheckoutModal();
    });

    // Modals close buttons & backdrops
    [
      ["closeProductModal", "productModalBackdrop"],
      ["closeRightsModal", "rightsModalBackdrop"],
      ["closeCheckoutModal", "checkoutModalBackdrop"],
      ["closeTrackModal", "trackModalBackdrop"]
    ].forEach(([btnId, backdropId]) => {
      const btn = document.getElementById(btnId);
      const bd = document.getElementById(backdropId);
      btn?.addEventListener("click", () => {
        if (bd) bd.hidden = true;
      });
      bd?.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });

    // Track order triggers
    ["openTrackOrderNav", "openTrackOrderMobile", "footerTrackBtn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        toggleMobileDrawer(false);
        openTrackModal();
      });
    });

    document.getElementById("trackOrderForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("trackOrderInput")?.value || "";
      renderOrderTracking(id);
    });

    // Contact inquiry form
    document.getElementById("contactInquiryForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inqName")?.value.trim() || "Reader";
      const contact = document.getElementById("inqHandle")?.value.trim() || "";
      const topic = document.getElementById("inqTopic")?.value || "Inquiry";
      const message = document.getElementById("inqMessage")?.value.trim() || "";
      if (window.LRStore) {
        window.LRStore.addInquiry({ name, contact, topic, message });
      }
      const fb = document.getElementById("contactFormFeedback");
      if (fb) {
        fb.hidden = false;
        fb.innerHTML = `Thank you, <strong>${escapeHtml(name)}</strong>! Your <strong>${escapeHtml(topic)}</strong> request has been logged. For fastest response, message us on WhatsApp at <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">${escapeHtml(BRAND.whatsappNumber)}</a> or DM <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">@legalrights__</a>.`;
      }
      e.target.reset();
    });

    // Live sync across tabs when Admin Portal updates store data
    window.addEventListener("storage", (e) => {
      if (window.LRStore && (e.key === window.LRStore.KEYS.STORE_KEY || e.key === window.LRStore.KEYS.ORDERS_KEY)) {
        reloadStoreFromStorage();
      }
    });

    // Scroll to top button
    const scrollBtn = document.getElementById("scrollTopBtn");
    window.addEventListener(
      "scroll",
      () => {
        if (scrollBtn) {
          scrollBtn.classList.toggle("visible", window.scrollY > 360);
        }
      },
      { passive: true }
    );

    scrollBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function init() {
    applyBrandSettingsToDOM();
    renderCategories();
    renderFeaturedAndNew();
    renderCatalog();
    renderLegalRights();
    renderReviews();
    updateCartUI();
    updateWishlistUI();
    bindEvents();
    if (window.LRStore?.applyImageFallbacks) window.LRStore.applyImageFallbacks();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
