(() => {
  "use strict";

  const S = window.LRStore;
  let store = S.loadStoreData();
  let orders = S.loadOrders();
  let inquiries = S.loadInquiries();

  const ORDER_STEPS = [
    "Order Confirmed",
    "Packed & Quality Checked",
    "In Transit via Courier",
    "Delivered"
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inr(n) {
    return "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  function toast(msg) {
    const wrap = document.getElementById("adminToastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function persistStore(message) {
    store = S.saveStoreData(store);
    updateSyncTime();
    renderAll();
    if (message) toast(message);
  }

  function updateSyncTime() {
    const el = document.getElementById("lastSyncText");
    if (!el) return;
    const t = new Date(store.updatedAt || Date.now());
    el.textContent = "Synced with user storefront · " + t.toLocaleTimeString();
  }

  /* ---------------- Auth ---------------- */
  async function showAppForSession(session) {
    document.getElementById("authScreen").hidden = true;
    document.getElementById("adminShell").hidden = false;
    document.getElementById("activeAdminUser").textContent = session.username;
    const secUser = document.getElementById("secUsername");
    if (secUser) secUser.value = session.username;
    store = S.loadStoreData();
    orders = S.loadOrders();
    inquiries = S.loadInquiries();
    populateCategorySelects();
    populateSettingsForm();
    updateSyncTime();
    renderAll();
  }

  function showLoginScreen() {
    document.getElementById("adminShell").hidden = true;
    document.getElementById("authScreen").hidden = false;
  }

  /* ---------------- Navigation ---------------- */
  const TAB_TITLES = {
    dashboard: "Dashboard",
    books: "Books & Stock Management",
    rights: "Legal Rights Briefs",
    orders: "Orders Manager",
    inquiries: "Customer Inquiries",
    settings: "Store Settings",
    security: "Security & Account"
  };

  function switchTab(tab) {
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tab}`);
    });
    document.getElementById("pageHeading").textContent = TAB_TITLES[tab] || "Dashboard";
    closeMobileSidebar();
    if (tab === "settings") populateSettingsForm();
  }

  function closeMobileSidebar() {
    document.getElementById("adminSidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").hidden = true;
  }

  /* ---------------- Rendering ---------------- */
  function populateCategorySelects() {
    const opts = store.categories
      .map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`)
      .join("");
    const filterSel = document.getElementById("adminBookCategory");
    if (filterSel) {
      const prev = filterSel.value;
      filterSel.innerHTML = `<option value="all">All Categories</option>` + opts;
      filterSel.value = prev || "all";
    }
    const bfCat = document.getElementById("bfCategory");
    if (bfCat) bfCat.innerHTML = opts;
    const bulkCat = document.getElementById("bulkCategory");
    if (bulkCat) bulkCat.innerHTML = `<option value="all">All Books</option>` + opts;
  }

  function renderAll() {
    const totalBooks = store.books.length;
    const outBooks = store.books.filter((b) => b.inStock === false);
    const inBooksCount = totalBooks - outBooks.length;
    const ordersArr = Object.values(orders);

    document.getElementById("navBooksCount").textContent = String(totalBooks);
    document.getElementById("navOrdersCount").textContent = String(ordersArr.length);
    document.getElementById("navInquiriesCount").textContent = String(inquiries.length);

    renderDashboard(totalBooks, inBooksCount, outBooks, ordersArr);
    renderBooksTable();
    renderRightsList();
    renderOrdersTable(ordersArr);
    renderInquiriesList();
    if (S.applyImageFallbacks) S.applyImageFallbacks();
  }

  function renderDashboard(totalBooks, inBooksCount, outBooks, ordersArr) {
    const revenue = ordersArr.reduce((sum, o) => sum + Number(o.total || 0), 0);
    document.getElementById("dashboardKpis").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total Catalog Books</div>
        <div class="kpi-value">${totalBooks}</div>
        <div class="kpi-sub">${inBooksCount} In Stock</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Out of Stock</div>
        <div class="kpi-value" style="color:${outBooks.length ? "#dc2626" : "#16a34a"};">${outBooks.length}</div>
        <div class="kpi-sub">${outBooks.length ? "Action needed" : "All books available"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Total Orders</div>
        <div class="kpi-value">${ordersArr.length}</div>
        <div class="kpi-sub">Order Value: ${inr(revenue)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Legal Briefs / Inquiries</div>
        <div class="kpi-value">${store.legalTopics.length} / ${inquiries.length}</div>
        <div class="kpi-sub">Live on storefront</div>
      </div>
    `;

    const alertEl = document.getElementById("outOfStockAlertList");
    if (outBooks.length === 0) {
      alertEl.innerHTML = `<p class="muted-text" style="margin:0;">All books are currently marked <strong>In Stock</strong>.</p>`;
    } else {
      alertEl.innerHTML = outBooks
        .slice(0, 6)
        .map(
          (b) => `
        <div class="alert-item">
          <span><strong>${esc(b.title.slice(0, 48))}${b.title.length > 48 ? "..." : ""}</strong></span>
          <button type="button" class="btn btn-primary btn-sm" data-toggle-stock="${esc(b.id)}">Mark In Stock</button>
        </div>`
        )
        .join("");
    }

    const recentEl = document.getElementById("recentOrdersPreview");
    if (ordersArr.length === 0) {
      recentEl.innerHTML = `<p class="muted-text" style="margin:0;">No orders placed yet.</p>`;
    } else {
      const top = [...ordersArr].reverse().slice(0, 4);
      recentEl.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              ${top
                .map(
                  (o) => `<tr>
                    <td><strong>${esc(o.id)}</strong></td>
                    <td>${esc(o.customer)}</td>
                    <td>${esc(o.date)}</td>
                    <td>${inr(o.total)}</td>
                    <td>${esc(ORDER_STEPS[o.statusStep] || "Order Confirmed")}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`;
    }
  }

  function renderBooksTable() {
    const q = (document.getElementById("adminBookSearch")?.value || "").trim().toLowerCase();
    const cat = document.getElementById("adminBookCategory")?.value || "all";
    const stock = document.getElementById("adminStockFilter")?.value || "all";

    const filtered = store.books.filter((b) => {
      if (cat !== "all" && b.category !== cat) return false;
      const isIn = b.inStock !== false;
      if (stock === "in" && !isIn) return false;
      if (stock === "out" && isIn) return false;
      if (!q) return true;
      return `${b.title} ${b.publisher} ${b.author} ${b.categoryLabel}`.toLowerCase().includes(q);
    });

    const tbody = document.getElementById("adminBooksTbody");
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="muted-text" style="text-align:center; padding:26px;">No books match the current filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((b) => {
        const isIn = b.inStock !== false;
        return `
        <tr>
          <td>
            <div class="book-cell">
              <img src="${esc(b.coverImage)}" data-fallback-src="${esc(b.remoteCoverImage || "")}" data-book-title="${esc(b.title)}" alt="" class="book-thumb" loading="eager" />
              <div>
                <strong>${esc(b.title)}</strong>
                <span>${esc(b.publisher || "")} · ${esc(b.author || "")}</span>
              </div>
            </div>
          </td>
          <td>${esc(b.categoryLabel)}</td>
          <td><input type="number" class="inline-price-input" min="0" value="${Number(b.mrp)}" data-inline-mrp="${esc(b.id)}" aria-label="MRP for ${esc(b.title)}" /></td>
          <td><input type="number" class="inline-price-input" min="0" value="${Number(b.price)}" data-inline-price="${esc(b.id)}" aria-label="Price for ${esc(b.title)}" /></td>
          <td>
            <button type="button" class="status-toggle ${isIn ? "in" : "out"}" data-toggle-stock="${esc(b.id)}">
              ${isIn ? "● In Stock" : "● Out of Stock"}
            </button>
          </td>
          <td>
            <button type="button" class="flag-chip ${b.featured ? "on" : ""}" data-toggle-flag="${esc(b.id)}" data-flag="featured">Featured</button>
            <button type="button" class="flag-chip ${b.isNew ? "on" : ""}" data-toggle-flag="${esc(b.id)}" data-flag="isNew">New</button>
          </td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn btn-outline btn-sm" data-edit-book="${esc(b.id)}">Edit</button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-delete-book="${esc(b.id)}">Delete</button>
            </div>
          </td>
        </tr>`;
      })
      .join("");
  }

  function renderRightsList() {
    const el = document.getElementById("adminRightsList");
    if (!store.legalTopics.length) {
      el.innerHTML = `<p class="muted-text">No legal briefs yet. Click "+ Add Legal Brief" to publish one.</p>`;
      return;
    }
    el.innerHTML = store.legalTopics
      .map(
        (t) => `
      <div class="right-admin-card">
        <span class="tag-badge">${esc(t.tag)}</span>
        <h4>${esc(t.title)}</h4>
        <p>${esc(t.summary)}</p>
        <div class="row-actions">
          <button type="button" class="btn btn-outline btn-sm" data-edit-right="${esc(t.id)}">Edit</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-delete-right="${esc(t.id)}">Delete</button>
        </div>
      </div>`
      )
      .join("");
  }

  function renderOrdersTable(ordersArr) {
    document.getElementById("ordersTotalLabel").textContent = `${ordersArr.length} order(s)`;
    const tbody = document.getElementById("adminOrdersTbody");
    if (!ordersArr.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted-text" style="text-align:center; padding:26px;">No orders found.</td></tr>`;
      return;
    }
    tbody.innerHTML = [...ordersArr]
      .reverse()
      .map(
        (o) => `
      <tr>
        <td><strong>${esc(o.id)}</strong></td>
        <td>${esc(o.customer)}</td>
        <td>${esc(o.date)}</td>
        <td><strong>${inr(o.total)}</strong></td>
        <td>
          <select data-order-status="${esc(o.id)}" class="inline-price-input" style="width:190px; font-weight:500;">
            ${ORDER_STEPS.map((label, idx) => `<option value="${idx}" ${Number(o.statusStep) === idx ? "selected" : ""}>${esc(label)}</option>`).join("")}
          </select>
        </td>
        <td>
          <button type="button" class="btn btn-danger-outline btn-sm" data-delete-order="${esc(o.id)}">Delete</button>
        </td>
      </tr>`
      )
      .join("");
  }

  function renderInquiriesList() {
    document.getElementById("inquiriesTotalLabel").textContent = `${inquiries.length} inquiry(ies)`;
    const el = document.getElementById("adminInquiriesList");
    if (!inquiries.length) {
      el.innerHTML = `<p class="muted-text" style="margin:0;">No contact/consultancy inquiries submitted from the user storefront yet.</p>`;
      return;
    }
    el.innerHTML = inquiries
      .map(
        (inq) => `
      <div class="inquiry-card">
        <div>
          <h4>${esc(inq.name)} <span class="tag-badge">· ${esc(inq.topic)}</span></h4>
          <p class="muted-text">${esc(inq.contact)} · ${esc(inq.date)}</p>
          <p>${esc(inq.message)}</p>
        </div>
        <div class="row-actions" style="align-items:flex-start;">
          <select data-inq-status="${esc(inq.id)}" class="inline-price-input" style="width:110px;">
            ${["New", "Replied", "Closed"].map((s) => `<option value="${s}" ${inq.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-danger-outline btn-sm" data-delete-inq="${esc(inq.id)}">Delete</button>
        </div>
      </div>`
      )
      .join("");
  }

  function populateSettingsForm() {
    const b = store.brand;
    document.getElementById("setStoreName").value = b.name || "";
    document.getElementById("setHandle").value = b.handle || "";
    document.getElementById("setHeroTitle").value = b.heroTitle || "";
    document.getElementById("setHeroSubtitle").value = b.heroSubtitle || "";
    document.getElementById("setAnnouncement").value = b.announcementNote || "";
    document.getElementById("setWaNumber").value = b.whatsappNumber || "";
    document.getElementById("setWaUrl").value = b.whatsappUrl || "";
    document.getElementById("setWaGroupUrl").value = b.whatsappGroupUrl || "";
    document.getElementById("setIgUrl").value = b.instagramUrl || "";
    document.getElementById("setFreeShip").value = Number(b.freeShippingThreshold) || 750;
    document.getElementById("setShipFee").value = Number(b.shippingFee) || 60;
    document.getElementById("setPromoCode").value = b.promoCode || "LEGAL10";
    document.getElementById("setPromoPct").value = Number(b.promoDiscountPct) || 10;
  }

  /* ---------------- Modals ---------------- */
  function openBookModal(bookId = "") {
    populateCategorySelects();
    const isEdit = Boolean(bookId);
    const book = isEdit ? store.books.find((b) => b.id === bookId) : null;
    document.getElementById("bookModalTitle").textContent = isEdit ? "Edit Book" : "Add New Book";
    document.getElementById("bfId").value = book ? book.id : "";
    document.getElementById("bfTitle").value = book ? book.title : "";
    document.getElementById("bfSubtitle").value = book ? book.subtitle || "" : "";
    document.getElementById("bfCategory").value = book ? book.category : store.categories[0]?.id || "bare-acts";
    document.getElementById("bfPublisher").value = book ? book.publisher || "" : "";
    document.getElementById("bfAuthor").value = book ? book.author || "" : "";
    document.getElementById("bfMrp").value = book ? Number(book.mrp) : 995;
    document.getElementById("bfPrice").value = book ? Number(book.price) : 799;
    document.getElementById("bfRating").value = book ? Number(book.rating || 4.8) : 4.8;
    document.getElementById("bfReviews").value = book ? Number(book.reviewsCount || 0) : 0;
    document.getElementById("bfCover").value = book ? book.coverImage || "" : "assets/logo-legal-rights.svg";
    document.getElementById("bfInStock").checked = book ? book.inStock !== false : true;
    document.getElementById("bfFeatured").checked = book ? Boolean(book.featured) : false;
    document.getElementById("bfNew").checked = book ? Boolean(book.isNew) : true;
    document.getElementById("bfBestseller").checked = book ? Boolean(book.bestseller) : false;
    document.getElementById("bfShortDesc").value = book ? book.shortDesc || "" : "";
    document.getElementById("bfDetails").value = book ? (book.details || []).join("\n") : "";
    document.getElementById("bookModalBackdrop").hidden = false;
  }

  function openRightModal(rightId = "") {
    const recSel = document.getElementById("rfRecBook");
    recSel.innerHTML = `<option value="">None</option>` + store.books.map((b) => `<option value="${esc(b.id)}">${esc(b.title.slice(0, 60))}</option>`).join("");
    const item = rightId ? store.legalTopics.find((t) => t.id === rightId) : null;
    document.getElementById("rightModalTitle").textContent = item ? "Edit Legal Brief" : "Add Legal Rights Brief";
    document.getElementById("rfId").value = item ? item.id : "";
    document.getElementById("rfTag").value = item ? item.tag || "" : "";
    document.getElementById("rfTitle").value = item ? item.title || "" : "";
    document.getElementById("rfSummary").value = item ? item.summary || "" : "";
    document.getElementById("rfSource").value = item ? item.sourceLabel || "Featured on @legalrights__" : "Featured on @legalrights__";
    recSel.value = item ? item.recommendedBookId || "" : "";
    document.getElementById("rfTakeaways").value = item ? (item.keyTakeaways || []).join("\n") : "";
    document.getElementById("rightModalBackdrop").hidden = false;
  }

  /* ---------------- Event Bindings ---------------- */
  function bindEvents() {
    // Login
    document.getElementById("toggleLoginPw").addEventListener("click", () => {
      const inp = document.getElementById("loginPassword");
      const btn = document.getElementById("toggleLoginPw");
      const showing = inp.type === "text";
      inp.type = showing ? "password" : "text";
      btn.textContent = showing ? "Show" : "Hide";
    });

    document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = document.getElementById("loginUsername").value.trim();
      const pass = document.getElementById("loginPassword").value;
      const remember = document.getElementById("rememberMe").checked;
      const errEl = document.getElementById("authError");
      const ok = await S.verifyAdminCredentials(user, pass);
      if (!ok) {
        errEl.hidden = false;
        errEl.textContent = "Invalid Admin ID or password. Please try again.";
        return;
      }
      errEl.hidden = true;
      S.setSession(user, remember);
      showAppForSession(S.getSession());
      toast("Signed in to Admin Portal");
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      S.clearSession();
      showLoginScreen();
      document.getElementById("loginPassword").value = "";
    });

    // Sidebar nav
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });
    document.getElementById("openSidebarBtn").addEventListener("click", () => {
      document.getElementById("adminSidebar").classList.add("open");
      document.getElementById("sidebarOverlay").hidden = false;
    });
    document.getElementById("sidebarOverlay").addEventListener("click", closeMobileSidebar);

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-tab]");
      if (jump) return switchTab(jump.dataset.jumpTab);

      const toggleStock = e.target.closest("[data-toggle-stock]");
      if (toggleStock) {
        const book = store.books.find((b) => b.id === toggleStock.dataset.toggleStock);
        if (!book) return;
        book.inStock = book.inStock === false;
        persistStore(`${book.title.slice(0, 28)}... marked ${book.inStock ? "In Stock" : "Out of Stock"}`);
        return;
      }

      const toggleFlag = e.target.closest("[data-toggle-flag]");
      if (toggleFlag) {
        const book = store.books.find((b) => b.id === toggleFlag.dataset.toggleFlag);
        const flag = toggleFlag.dataset.flag;
        if (!book || !flag) return;
        book[flag] = !book[flag];
        persistStore(`Updated ${flag} status`);
        return;
      }

      const editBook = e.target.closest("[data-edit-book]");
      if (editBook) return openBookModal(editBook.dataset.editBook);

      const delBook = e.target.closest("[data-delete-book]");
      if (delBook) {
        const id = delBook.dataset.deleteBook;
        if (confirm("Delete this book from the catalog?")) {
          store.books = store.books.filter((b) => b.id !== id);
          persistStore("Book deleted");
        }
        return;
      }

      const editRight = e.target.closest("[data-edit-right]");
      if (editRight) return openRightModal(editRight.dataset.editRight);

      const delRight = e.target.closest("[data-delete-right]");
      if (delRight) {
        if (confirm("Delete this Legal Rights brief?")) {
          store.legalTopics = store.legalTopics.filter((t) => t.id !== delRight.dataset.deleteRight);
          persistStore("Legal brief deleted");
        }
        return;
      }

      const delOrder = e.target.closest("[data-delete-order]");
      if (delOrder) {
        if (confirm("Delete this order record?")) {
          delete orders[delOrder.dataset.deleteOrder];
          S.saveOrders(orders);
          renderAll();
          toast("Order deleted");
        }
        return;
      }

      const delInq = e.target.closest("[data-delete-inq]");
      if (delInq) {
        inquiries = inquiries.filter((i) => i.id !== delInq.dataset.deleteInq);
        S.saveInquiries(inquiries);
        renderAll();
        toast("Inquiry removed");
      }
    });

    // Inline price / MRP / order status / inquiry status changes
    document.addEventListener("change", (e) => {
      if (e.target.dataset.inlinePrice) {
        const book = store.books.find((b) => b.id === e.target.dataset.inlinePrice);
        if (book) {
          book.price = Math.max(0, Number(e.target.value) || 0);
          persistStore(`Price updated to ${inr(book.price)}`);
        }
      } else if (e.target.dataset.inlineMrp) {
        const book = store.books.find((b) => b.id === e.target.dataset.inlineMrp);
        if (book) {
          book.mrp = Math.max(0, Number(e.target.value) || 0);
          persistStore(`MRP updated to ${inr(book.mrp)}`);
        }
      } else if (e.target.dataset.orderStatus) {
        const o = orders[e.target.dataset.orderStatus];
        if (o) {
          o.statusStep = Number(e.target.value);
          S.saveOrders(orders);
          renderAll();
          toast(`Order ${o.id} status updated`);
        }
      } else if (e.target.dataset.inqStatus) {
        const inq = inquiries.find((i) => i.id === e.target.dataset.inqStatus);
        if (inq) {
          inq.status = e.target.value;
          S.saveInquiries(inquiries);
          toast(`Inquiry marked ${inq.status}`);
        }
      }
    });

    // Filters
    document.getElementById("adminBookSearch").addEventListener("input", renderBooksTable);
    document.getElementById("adminBookCategory").addEventListener("change", renderBooksTable);
    document.getElementById("adminStockFilter").addEventListener("change", renderBooksTable);

    // Quick buttons
    document.getElementById("addBookBtn").addEventListener("click", () => openBookModal());
    document.getElementById("qaAddBook").addEventListener("click", () => openBookModal());
    document.getElementById("addRightBtn").addEventListener("click", () => openRightModal());
    document.getElementById("bulkPriceBtn").addEventListener("click", () => {
      document.getElementById("bulkModalBackdrop").hidden = false;
    });

    // Modal closes
    [["closeBookModal", "bookModalBackdrop"], ["cancelBookModal", "bookModalBackdrop"],
     ["closeRightModal", "rightModalBackdrop"], ["cancelRightModal", "rightModalBackdrop"],
     ["closeBulkModal", "bulkModalBackdrop"], ["cancelBulkModal", "bulkModalBackdrop"]].forEach(([btn, bd]) => {
      document.getElementById(btn).addEventListener("click", () => {
        document.getElementById(bd).hidden = true;
      });
    });

    // Upload cover image -> data URL
    document.getElementById("bfCoverUpload").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("bfCover").value = String(reader.result || "");
        toast("Cover image loaded!");
      };
      reader.readAsDataURL(file);
    });

    // Save Book Form
    document.getElementById("bookForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const existingId = document.getElementById("bfId").value.trim();
      const catId = document.getElementById("bfCategory").value;
      const catObj = store.categories.find((c) => c.id === catId);
      const bookObj = {
        id: existingId || "book-" + Date.now(),
        title: document.getElementById("bfTitle").value.trim(),
        subtitle: document.getElementById("bfSubtitle").value.trim(),
        category: catId,
        categoryLabel: catObj ? catObj.name : catId,
        publisher: document.getElementById("bfPublisher").value.trim() || "Legal Rights",
        author: document.getElementById("bfAuthor").value.trim() || "Editorial Board",
        mrp: Math.max(0, Number(document.getElementById("bfMrp").value) || 0),
        price: Math.max(0, Number(document.getElementById("bfPrice").value) || 0),
        rating: Number(document.getElementById("bfRating").value) || 4.8,
        reviewsCount: Number(document.getElementById("bfReviews").value) || 0,
        coverImage: document.getElementById("bfCover").value.trim() || "assets/logo-legal-rights.svg",
        inStock: document.getElementById("bfInStock").checked,
        featured: document.getElementById("bfFeatured").checked,
        isNew: document.getElementById("bfNew").checked,
        bestseller: document.getElementById("bfBestseller").checked,
        shortDesc: document.getElementById("bfShortDesc").value.trim(),
        details: document.getElementById("bfDetails").value
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      };

      if (existingId) {
        const idx = store.books.findIndex((b) => b.id === existingId);
        if (idx >= 0) store.books[idx] = { ...store.books[idx], ...bookObj };
      } else {
        store.books.unshift(bookObj);
      }
      document.getElementById("bookModalBackdrop").hidden = true;
      persistStore(existingId ? "Book updated & synced" : "New book added & synced");
    });

    // Save Legal Brief Form
    document.getElementById("rightForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const existingId = document.getElementById("rfId").value.trim();
      const obj = {
        id: existingId || "brief-" + Date.now(),
        tag: document.getElementById("rfTag").value.trim(),
        title: document.getElementById("rfTitle").value.trim(),
        summary: document.getElementById("rfSummary").value.trim(),
        sourceLabel: document.getElementById("rfSource").value.trim() || "Featured on @legalrights__",
        recommendedBookId: document.getElementById("rfRecBook").value,
        keyTakeaways: document.getElementById("rfTakeaways").value
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      };
      if (existingId) {
        const idx = store.legalTopics.findIndex((t) => t.id === existingId);
        if (idx >= 0) store.legalTopics[idx] = obj;
      } else {
        store.legalTopics.unshift(obj);
      }
      document.getElementById("rightModalBackdrop").hidden = true;
      persistStore("Legal brief saved & synced");
    });

    // Bulk Price Form
    document.getElementById("bulkPriceForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const cat = document.getElementById("bulkCategory").value;
      const delta = Number(document.getElementById("bulkDelta").value) || 0;
      let count = 0;
      store.books.forEach((b) => {
        if (cat === "all" || b.category === cat) {
          b.price = Math.max(0, Number(b.price) + delta);
          count++;
        }
      });
      document.getElementById("bulkModalBackdrop").hidden = true;
      persistStore(`Adjusted price by ${delta >= 0 ? "+" : ""}${inr(delta)} for ${count} book(s)`);
    });

    // Store Settings Form
    document.getElementById("storeSettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      store.brand = {
        ...store.brand,
        name: document.getElementById("setStoreName").value.trim(),
        handle: document.getElementById("setHandle").value.trim(),
        heroTitle: document.getElementById("setHeroTitle").value.trim(),
        heroSubtitle: document.getElementById("setHeroSubtitle").value.trim(),
        announcementNote: document.getElementById("setAnnouncement").value.trim(),
        whatsappNumber: document.getElementById("setWaNumber").value.trim(),
        whatsappUrl: document.getElementById("setWaUrl").value.trim(),
        whatsappGroupUrl: document.getElementById("setWaGroupUrl").value.trim(),
        instagramUrl: document.getElementById("setIgUrl").value.trim(),
        freeShippingThreshold: Math.max(0, Number(document.getElementById("setFreeShip").value) || 0),
        shippingFee: Math.max(0, Number(document.getElementById("setShipFee").value) || 0),
        promoCode: document.getElementById("setPromoCode").value.trim().toUpperCase(),
        promoDiscountPct: Math.max(0, Math.min(90, Number(document.getElementById("setPromoPct").value) || 0))
      };
      persistStore("Store settings saved & synced to user portal!");
    });

    // Security Form
    document.getElementById("securityForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = S.getSession();
      const currentPw = document.getElementById("secCurrentPw").value;
      const newUser = document.getElementById("secUsername").value.trim();
      const newPw = document.getElementById("secNewPw").value;
      const confirmPw = document.getElementById("secConfirmPw").value;

      const valid = await S.verifyAdminCredentials(session.username, currentPw);
      if (!valid) return toast("Current password is incorrect.");
      if (newPw && newPw !== confirmPw) return toast("New passwords do not match.");

      const updated = await S.updateAdminCredentials(newUser, newPw || "");
      S.setSession(updated.username, Boolean(localStorage.getItem(S.KEYS.SESSION_KEY)));
      document.getElementById("activeAdminUser").textContent = updated.username;
      e.target.reset();
      document.getElementById("secUsername").value = updated.username;
      toast("Admin credentials updated successfully!");
    });

    // Export / Import / Reset
    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const payload = { store, orders, inquiries, exportedAt: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "legal-rights-store-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      toast("Backup JSON exported");
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed.store) store = S.saveStoreData(parsed.store);
          if (parsed.orders) {
            orders = parsed.orders;
            S.saveOrders(orders);
          }
          if (Array.isArray(parsed.inquiries)) {
            inquiries = parsed.inquiries;
            S.saveInquiries(inquiries);
          }
          populateCategorySelects();
          populateSettingsForm();
          renderAll();
          toast("Backup imported & synced!");
        } catch {
          toast("Invalid JSON backup file.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetStoreBtn").addEventListener("click", () => {
      if (confirm("Reset all books, prices, stock, and store settings back to defaults?")) {
        store = S.resetStoreData();
        populateCategorySelects();
        populateSettingsForm();
        updateSyncTime();
        renderAll();
        toast("Store reset to defaults");
      }
    });
  }

  async function init() {
    await S.ensureDefaultAuth();
    bindEvents();
    if (S.applyImageFallbacks) S.applyImageFallbacks();
    const session = S.getSession();
    if (session && session.username) {
      showAppForSession(session);
    } else {
      showLoginScreen();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
