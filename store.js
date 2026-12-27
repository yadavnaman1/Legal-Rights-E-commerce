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

  function loadStoreData() {
    const defaults = getDefaultStoreData();
    const saved = safeParse(localStorage.getItem(STORE_KEY), null);
    if (!saved || typeof saved !== "object") {
      return defaults;
    }
    return {
      brand: { ...defaults.brand, ...(saved.brand || {}) },
      categories: Array.isArray(saved.categories) && saved.categories.length ? saved.categories : defaults.categories,
      books: Array.isArray(saved.books) ? saved.books : defaults.books,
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
