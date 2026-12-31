(() => {
  'use strict';

  const cfg = window.STORE_CONFIG || {};
  const products = cfg.products || { premium: [], stars: [] };
  const currency = cfg.currency || 'تومان';
  const prefix = String(cfg.botStartPrefix || '78485136').replace(/[^A-Za-z0-9_]/g, '');
  const botUsername = String(cfg.botUsername || '').replace(/^@/, '').trim();
  const STORAGE_KEY = '78485136_cart_v1';

  const $ = (sel) => document.querySelector(sel);
  const fa = (n) => Number(n).toLocaleString('fa-IR');
  const money = (n) => `${fa(n)} ${currency}`;
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const ICONS = {
    premium: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 2.8 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 2.8Z"/></svg>',
    stars: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.5Z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.1 11.2a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.5L21.5 7H6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  const findProduct = (id) => {
    for (const type of ['premium', 'stars']) {
      const item = (products[type] || []).find((p) => p.id === id);
      if (item) return { ...item, type };
    }
    return null;
  };

  let activeTab = 'premium';
  let cart = loadCart();
  let currentOrderCode = '';
  let toastTimer;

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const out = {};
      for (const [id, qty] of Object.entries(raw)) {
        if (findProduct(id) && Number.isInteger(qty) && qty > 0 && qty <= 99) out[id] = qty;
      }
      return out;
    } catch { return {}; }
  }

  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch { /* storage unavailable */ }
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast('کد سفارش کپی شد'), () => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('کد سفارش کپی شد'); }
    catch { toast('کپی ممکن نشد؛ کد را به‌صورت دستی انتخاب کنید'); }
    ta.remove();
  }

  function renderProducts() {
    const grid = $('#productGrid');
    const list = products[activeTab] || [];
    grid.innerHTML = list.map((p) => `
      <article class="product-card" data-type="${activeTab}">
        ${p.badge ? `<span class="product-badge">${escapeHtml(p.badge)}</span>` : ''}
        <div class="product-icon">${ICONS[activeTab]}</div>
        <h3 class="product-title">${escapeHtml(p.title)}</h3>
        <p class="product-sub">${escapeHtml(p.subtitle || '')}</p>
        <div class="product-price">${money(p.price)}</div>
        <div class="product-actions">
          <button class="btn btn-primary" type="button" data-buy="${escapeHtml(p.id)}">خرید از ربات</button>
          <button class="add-cart" type="button" data-add="${escapeHtml(p.id)}" aria-label="افزودن به سبد خرید" title="افزودن به سبد">${ICONS.plus}</button>
        </div>
      </article>
    `).join('');
  }

  function setTab(tab) {
    if (tab !== 'premium' && tab !== 'stars') return;
    activeTab = tab;
    document.querySelectorAll('.tab').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    renderProducts();
  }

  function cartEntries() {
    return Object.entries(cart)
      .map(([id, qty]) => ({ product: findProduct(id), qty }))
      .filter((e) => e.product);
  }

  function cartTotal() {
    return cartEntries().reduce((sum, e) => sum + e.product.price * e.qty, 0);
  }

  function renderCart() {
    const entries = cartEntries();
    const count = entries.reduce((s, e) => s + e.qty, 0);
    const badge = $('#cartCount');
    badge.textContent = fa(count);
    badge.hidden = count === 0;
    $('#checkoutBtn').disabled = entries.length === 0;
    $('#cartUsernameField').hidden = entries.length === 0;

    const box = $('#cartItems');
    if (entries.length === 0) {
      box.innerHTML = `<div class="cart-empty">${ICONS.cart}<p>سبد خرید خالی است</p></div>`;
    } else {
      box.innerHTML = entries.map(({ product: p, qty }) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <b>${escapeHtml(p.title)}</b>
            <span>${money(p.price * qty)}</span>
            <div class="qty">
              <button type="button" data-qty="${escapeHtml(p.id)}" data-delta="-1" aria-label="کاهش تعداد">−</button>
              <span>${fa(qty)}</span>
              <button type="button" data-qty="${escapeHtml(p.id)}" data-delta="1" aria-label="افزایش تعداد">+</button>
            </div>
          </div>
          <button class="remove-item" type="button" data-remove="${escapeHtml(p.id)}">حذف</button>
        </div>
      `).join('');
    }
    $('#cartTotal').textContent = money(cartTotal());
  }

  function addToCart(id) {
    if (!findProduct(id)) return;
    cart[id] = Math.min(99, (cart[id] || 0) + 1);
    saveCart();
    renderCart();
    toast('به سبد خرید اضافه شد');
  }

  function changeQty(id, delta) {
    const next = (cart[id] || 0) + delta;
    if (next <= 0) delete cart[id];
    else cart[id] = Math.min(99, next);
    saveCart();
    renderCart();
  }

  function compactId(id) {
    return id.replace(/^premium-/, 'P').replace(/^stars-/, 'S').toUpperCase();
  }

  function makeOrderCode(entries, username) {
    const parts = entries.map(({ product: p, qty }) => `${compactId(p.id)}x${qty}`);
    const cleanUser = (username || '').replace(/^@/, '').match(/^[A-Za-z0-9_]{4,32}$/)?.[0] || '';
    if (cleanUser) parts.push(`U${cleanUser}`);
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    let code = [prefix, ...parts, rand].join('-');
    if (code.length > 64) {
      let hash = 2166136261;
      for (const ch of parts.join('')) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
      code = `${prefix}-${hash.toString(36).toUpperCase()}-${rand}`;
    }
    return code;
  }

  function botUrl(payload) {
    if (!/^[A-Za-z0-9_]{3,32}$/.test(botUsername)) return '';
    return `https://t.me/${botUsername}${payload ? '?start=' + encodeURIComponent(payload) : ''}`;
  }

  function openOrderModal(entries, username) {
    if (!entries.length) return;
    const total = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
    const code = makeOrderCode(entries, username);
    currentOrderCode = code;

    $('#orderSummary').innerHTML =
      entries.map(({ product: p, qty }) => `
        <div class="order-summary-row"><span>${escapeHtml(p.title)} × ${fa(qty)}</span><b>${money(p.price * qty)}</b></div>
      `).join('') +
      (username ? `<div class="order-summary-row"><span>یوزرنیم</span><b dir="ltr">${escapeHtml(username)}</b></div>` : '') +
      `<div class="order-summary-row order-summary-total"><span>مجموع</span><b>${money(total)}</b></div>`;

    $('#orderCode').textContent = code;
    const url = botUrl(code);
    const btn = $('#openBotBtn');
    const note = $('#setupNote');
    if (url) {
      btn.href = url;
      btn.removeAttribute('disabled');
      btn.textContent = 'باز کردن ربات تلگرام';
      note.hidden = true;
    } else {
      btn.href = '#';
      btn.setAttribute('disabled', '');
      btn.textContent = 'ربات تنظیم نشده است';
      note.hidden = false;
    }
    closeCart();
    $('#orderModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    $('#orderModal').hidden = true;
    if (!$('#cartDrawer').classList.contains('open')) document.body.style.overflow = '';
  }

  function openCart() {
    $('#cartDrawer').classList.add('open');
    $('#cartDrawer').setAttribute('aria-hidden', 'false');
    $('#overlay').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    $('#cartDrawer').classList.remove('open');
    $('#cartDrawer').setAttribute('aria-hidden', 'true');
    $('#overlay').hidden = true;
    if ($('#orderModal').hidden) document.body.style.overflow = '';
  }

  function openBot() {
    const url = botUrl('');
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
    else toast('برای فعال‌سازی ربات، botUsername را در config.js تنظیم کنید');
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const botLink = e.target.closest('#openBotBtn');
    if (botLink && botLink.hasAttribute('disabled')) {
      e.preventDefault();
      toast('برای فعال‌سازی ربات، botUsername را در config.js تنظیم کنید');
      return;
    }

    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) { setTab(tabBtn.dataset.tab); return; }

    const buyBtn = e.target.closest('[data-buy]');
    if (buyBtn) {
      const product = findProduct(buyBtn.dataset.buy);
      if (product) openOrderModal([{ product, qty: 1 }], '');
      return;
    }

    const addBtn = e.target.closest('[data-add]');
    if (addBtn) { addToCart(addBtn.dataset.add); return; }

    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) { changeQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta)); return; }

    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) { delete cart[removeBtn.dataset.remove]; saveCart(); renderCart(); }
  });

  $('#cartTrigger').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#overlay').addEventListener('click', closeCart);
  $('#checkoutBtn').addEventListener('click', () => {
    const username = $('#cartUsername').value.trim();
    if (username && !/^@?[A-Za-z0-9_]{4,32}$/.test(username)) {
      toast('یوزرنیم تلگرام معتبر نیست (مثال: @username)');
      return;
    }
    openOrderModal(cartEntries(), username);
  });
  $('#closeModal').addEventListener('click', closeModal);
  $('#modalBackBtn').addEventListener('click', closeModal);
  $('#copyCodeBtn').addEventListener('click', () => copyText(currentOrderCode));
  $('#headerBotBtn').addEventListener('click', openBot);
  $('#footerBotBtn').addEventListener('click', openBot);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeCart(); }
  });

  const support = String(cfg.supportUsername || '').replace(/^@/, '').trim();
  if (/^[A-Za-z0-9_]{3,32}$/.test(support)) {
    const link = $('#supportLink');
    link.href = `https://t.me/${support}`;
    link.hidden = false;
  }

  renderProducts();
  renderCart();
})();
