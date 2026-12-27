// Shared Store & Authentication Layer for Legal Rights (User Portal + Admin Portal)
(function () {
  "use strict";

  const STORE_KEY = "legalRightsStoreData";
  const AUTH_KEY = "legalRightsAdminAuth_v2";
  const SESSION_KEY = "legalRightsAdminSession_v2";
  const INQUIRIES_KEY = "legalRightsInquiries";
  const ORDERS_KEY = "legalRightsOrders";

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getDefaultStoreData() {
    const brand = clone(window.LEGAL_RIGHTS_BRAND || {});
    return {
      brand: {
        name: brand.name || "Legal Rights",
        handle: brand.handle || "@legalrights__",
        displayName: brand.displayName || "Law_icon_our_rights",
        instagramUrl: brand.instagramUrl || "https://www.instagram.com/legalrights__/",
        threadsUrl: brand.threadsUrl || "https://www.threads.net/@legalrights__",
        whatsappNumber: brand.whatsappNumber || "+91 6398506775",
        whatsappUrl: brand.whatsappUrl || "https://wa.me/916398506775",
        whatsappGroupUrl: brand.whatsappGroupUrl || "https://chat.whatsapp.com/E1L9cvkfmdSECOyNoRUShO?s=cl&p=a&iam=2",
        followers: brand.followers || "122K+",
        postsCount: brand.postsCount || "6,011",
        freeShippingThreshold: Number(brand.freeShippingThreshold) || 750,
        shippingFee: 60,
        promoCode: "LEGAL10",
        promoDiscountPct: 10,
        announcementNote: "FREE SHIPPING ON ORDERS OVER ₹750",
        heroTitle: "Welcome To Legal Rights",
        heroSubtitle: "Leading Online Law Books Store & Know Your Rights Hub — Curated for Judiciary Aspirants, Law Students & Corporate Professionals",
        tagline: brand.tagline || "Law Books, Bare Acts & Legal Awareness Hub for Judiciary Aspirants & Professionals"
      },
      categories: clone(window.CATEGORIES || []),
      books: clone(window.BOOKS_CATALOG || []).map((b) => ({
        ...b,
        inStock: b.inStock !== false
      })),
      legalTopics: clone(window.LEGAL_RIGHTS_TOPICS || []),
      reviews: clone(window.REVIEWS || []),
      updatedAt: new Date().toISOString()
    };
  }

  const LOGO_FALLBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240"><circle cx="120" cy="120" r="115" fill="#0d2317" stroke="#cfd6d9" stroke-width="5"/><g fill="#f2f4f5" stroke="#f2f4f5"><circle cx="120" cy="68" r="5"/><rect x="117" y="72" width="6" height="82" rx="2"/><rect x="96" y="152" width="48" height="7" rx="3"/><path d="M72 90 Q120 78 168 90" fill="none" stroke-width="5" stroke-linecap="round"/><line x1="72" y1="90" x2="55" y2="128" stroke-width="2"/><line x1="72" y1="90" x2="89" y2="128" stroke-width="2"/><path d="M53 128 Q72 142 91 128 Z" stroke="none"/><line x1="168" y1="90" x2="151" y2="128" stroke-width="2"/><line x1="168" y1="90" x2="185" y2="128" stroke-width="2"/><path d="M149 128 Q168 142 187 128 Z" stroke="none"/></g><text x="120" y="48" text-anchor="middle" fill="#f4f7f5" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="28">Legal</text><text x="120" y="198" text-anchor="middle" fill="#f4f7f5" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="28">Rights</text></svg>`;
  const LOGO_DATA_URI = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(LOGO_FALLBACK_SVG);

  function makeBookPlaceholderUri(title) {
    const clean = String(title || "Law Book").slice(0, 48).replace(/[<>&"']/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400"><rect width="300" height="400" rx="10" fill="#143426"/><rect width="16" height="400" fill="#0b1f16"/><rect x="34" y="34" width="236" height="332" rx="6" fill="none" stroke="#d4af37" stroke-width="2" opacity="0.65"/><text x="152" y="110" text-anchor="middle" fill="#d4af37" font-family="Georgia, serif" font-size="14" font-weight="700">LEGAL RIGHTS</text><text x="152" y="195" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="16" font-weight="600">${clean.slice(0, 24)}</text><text x="152" y="220" text-anchor="middle" fill="#d8e3dc" font-family="Arial, sans-serif" font-size="14">${clean.slice(24, 48)}</text><text x="152" y="330" text-anchor="middle" fill="#9be8de" font-family="Arial, sans-serif" font-size="12">@legalrights__</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function applyImageFallbacks() {
    document.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound === "1") return;
      img.dataset.fallbackBound = "1";
      const handleError = () => {
        const src = img.getAttribute("src") || "";
        const remote = img.dataset.fallbackSrc || "";
        if (src.includes("hero-books.jpg")) {
          img.style.display = "none";
          return;
        }
        if (src.includes("logo-legal-rights.svg") && img.dataset.step !== "logo") {
          img.dataset.step = "logo";
          img.src = LOGO_DATA_URI;
          return;
        }
        if (remote && src !== remote && img.dataset.step !== "remote") {
          img.dataset.step = "remote";
          img.src = remote;
          return;
        }
        if (img.dataset.step !== "placeholder") {
          img.dataset.step = "placeholder";
          img.src = makeBookPlaceholderUri(img.dataset.bookTitle || img.alt || "Legal Rights");
        }
      };
      img.addEventListener("error", handleError);
      // If image already failed before listener attached
      if (img.complete && img.naturalWidth === 0) {
        handleError();
      }
    });
  }

  function loadStoreData() {
    const defaults = getDefaultStoreData();
    const saved = safeParse(localStorage.getItem(STORE_KEY), null);
    if (!saved || typeof saved !== "object") {
      return defaults;
    }
    const defaultMap = new Map(defaults.books.map((b) => [b.id, b]));
    const mergedBooks = Array.isArray(saved.books)
      ? saved.books.map((b) => {
          const def = defaultMap.get(b.id);
          return def && !b.remoteCoverImage && def.remoteCoverImage
            ? { ...b, remoteCoverImage: def.remoteCoverImage }
            : b;
        })
      : defaults.books;
    return {
      brand: { ...defaults.brand, ...(saved.brand || {}) },
      categories: Array.isArray(saved.categories) && saved.categories.length ? saved.categories : defaults.categories,
      books: mergedBooks,
      legalTopics: Array.isArray(saved.legalTopics) ? saved.legalTopics : defaults.legalTopics,
      reviews: Array.isArray(saved.reviews) && saved.reviews.length ? saved.reviews : defaults.reviews,
      updatedAt: saved.updatedAt || defaults.updatedAt
    };
  }

  function saveStoreData(data) {
    data.updatedAt = new Date().toISOString();
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return data;
  }

  function resetStoreData() {
    localStorage.removeItem(STORE_KEY);
    return getDefaultStoreData();
  }

  function loadOrders() {
    const fallback = {
      "LR-2026-1042": {
        id: "LR-2026-1042",
        customer: "Sample Judiciary Aspirant",
        total: 1499,
        statusStep: 2,
        date: "2026-12-01"
      }
    };
    return safeParse(localStorage.getItem(ORDERS_KEY), fallback);
  }

  function saveOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  function loadInquiries() {
    return safeParse(localStorage.getItem(INQUIRIES_KEY), []);
  }

  function saveInquiries(list) {
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(list));
  }

  function addInquiry(entry) {
    const list = loadInquiries();
    list.unshift({
      id: "INQ-" + Date.now().toString().slice(-6),
      name: entry.name || "Reader",
      contact: entry.contact || "",
      topic: entry.topic || "General Inquiry",
      message: entry.message || "",
      date: new Date().toISOString().slice(0, 10),
      status: "New"
    });
    saveInquiries(list);
    return list;
  }

  // Deterministic lightweight fallback hash (only used if SubtleCrypto is unavailable)
  function fallbackHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  async function hashPassword(password) {
    const salted = "LR_ADMIN_V1::" + password;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const bytes = new TextEncoder().encode(salted);
        const digest = await window.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch {
        return "fb_" + fallbackHash(salted);
      }
    }
    return "fb_" + fallbackHash(salted);
  }

  async function ensureDefaultAuth() {
    localStorage.removeItem("legalRightsAdminAuth");
    localStorage.removeItem("legalRightsAdminSession");
    sessionStorage.removeItem("legalRightsAdminSession");
    const existing = safeParse(localStorage.getItem(AUTH_KEY), null);
    if (existing && existing.username && existing.passwordHash) {
      return existing;
    }
    const passwordHash = await hashPassword("pryan#8077");
    const auth = {
      username: "nayan06398",
      passwordHash,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    return auth;
  }

  async function verifyAdminCredentials(username, password) {
    const auth = await ensureDefaultAuth();
    const inputHash = await hashPassword(password);
    return auth.username.toLowerCase() === String(username || "").trim().toLowerCase() && auth.passwordHash === inputHash;
  }

  async function updateAdminCredentials(newUsername, newPassword) {
    const auth = await ensureDefaultAuth();
    const cleanUser = String(newUsername || "").trim() || auth.username;
    const passwordHash = newPassword ? await hashPassword(newPassword) : auth.passwordHash;
    const updated = {
      username: cleanUser,
      passwordHash,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(updated));
    return updated;
  }

  function setSession(username, remember) {
    const payload = JSON.stringify({
      username,
      loggedInAt: Date.now()
    });
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function getSession() {
    return (
      safeParse(sessionStorage.getItem(SESSION_KEY), null) ||
      safeParse(localStorage.getItem(SESSION_KEY), null)
    );
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  }

  window.LRStore = {
    KEYS: { STORE_KEY, AUTH_KEY, SESSION_KEY, INQUIRIES_KEY, ORDERS_KEY },
    LOGO_DATA_URI,
    makeBookPlaceholderUri,
    applyImageFallbacks,
    getDefaultStoreData,
    loadStoreData,
    saveStoreData,
    resetStoreData,
    loadOrders,
    saveOrders,
    loadInquiries,
    saveInquiries,
    addInquiry,
    ensureDefaultAuth,
    verifyAdminCredentials,
    updateAdminCredentials,
    setSession,
    getSession,
    clearSession
  };
})();
