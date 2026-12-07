/* AR Brand: لوحة الإدارة. بتكلم السيرفر على /api/admin/* بمفتاح الإدارة (ADMIN_KEY). */
(() => {
  'use strict';
  const STORE = window.AR_STORE_DATA || {};
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = n => Number(n || 0).toLocaleString('ar-EG');

  const STATUS = { pending: 'جديد', confirmed: 'مؤكد', delivered: 'تم التسليم', cancelled: 'ملغي' };
  const PAY = { pending: 'لسه ما اتدفعش', paid: 'مدفوع', failed: 'فشل الدفع' };
  const METHOD = { cod: 'الدفع عند الاستلام', instapay: 'إنستاباي', etisalat_cash: 'اتصالات كاش' };
  const KEY_NAME = 'ar-admin-key';
  const BASE_TITLE = 'لوحة الإدارة | AR Brand';

  let key = '';
  try { key = sessionStorage.getItem(KEY_NAME) || ''; } catch (e) { /* blocked */ }
  let orders = [], stock = [], lowAt = 5, filter = 'all', timer = null;
  const openIds = new Set();

  const loginPanel = $('loginPanel'), dashboard = $('dashboard'), loginError = $('loginError');
  const ordersEl = $('orders'), filtersEl = $('filters'), stockEl = $('stockList'), onlineEl = $('online');

  // ---- Supabase mode (store-data.js > supabase.url + anonKey): orders live in Supabase, no Node server needed ----
  const SB = STORE.supabase || {};
  const useSupabase = !!(SB.url && SB.anonKey);
  async function rpc(fn, args) {
    const res = await fetch(SB.url.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, {
      method: 'POST', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', apikey: SB.anonKey, Authorization: 'Bearer ' + SB.anonKey },
      body: JSON.stringify(args)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = String(data.message || 'failed');
      throw Object.assign(new Error(msg), { status: msg === 'unauthorized' ? 401 : res.status });
    }
    return data;
  }
  const fromRow = r => ({
    id: r.id, createdAt: r.created_at, status: r.status, paymentStatus: r.payment_status, paymentMethod: r.payment_method,
    customer: { name: r.name, phone: r.phone },
    delivery: { governorateName: r.governorate || '', areaName: r.area || '', area: '', address: r.address },
    items: (Array.isArray(r.items) ? r.items : []).map(i => ({ name: i.name, color: i.color, size: i.size, qty: i.qty, lineTotal: i.lineTotal })),
    subtotal: Number(r.subtotal) || 0, discount: Number(r.discount) || 0, shipping: Number(r.shipping) || 0, total: Number(r.total) || 0
  });
  async function supabaseApi(path, options) {
    if (options.method === 'PATCH') {
      const id = decodeURIComponent(path.split('/').pop());
      const body = JSON.parse(options.body || '{}');
      await rpc('admin_set_status', { key_in: key, order_id: id, new_status: body.status ?? null, new_payment: body.paymentStatus ?? null });
      const o = orders.find(x => x.id === id);
      return { order: o ? { ...o, ...(body.status ? { status: body.status } : {}), ...(body.paymentStatus ? { paymentStatus: body.paymentStatus } : {}) } : null };
    }
    const rows = await rpc('admin_list_orders', { key_in: key });
    return { orders: (Array.isArray(rows) ? rows : []).map(fromRow), stock: [], lowStockAt: 5 };
  }

  async function api(path, options = {}) {
    if (useSupabase) return supabaseApi(path, options);
    const res = await fetch(path, {
      ...options, cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': key, ...(options.headers || {}) }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || 'failed'), { status: res.status });
    return data;
  }

  function errorText(e) {
    if (e.status === 401) return 'مفتاح الإدارة غلط.';
    if (useSupabase && e.status === 404) return 'رابط Supabase أو الجداول مش متظبطة (راجع supabase.url وشغّل supabase-setup.sql).';
    if (e.status === 503) return 'اللوحة مقفولة: ADMIN_KEY مش متظبط على السيرفر (لازم 8 حروف على الأقل).';
    if (e.status === 429) return 'محاولات كتير غلط. استنى شوية وجرّب تاني.';
    return 'تعذّر الاتصال بالسيرفر.';
  }

  async function load() {
    const data = await api('/api/admin/orders');
    orders = data.orders || [];
    stock = data.stock || [];
    lowAt = data.lowStockAt ?? 5;
    onlineEl.classList.remove('is-off'); onlineEl.textContent = 'متصل';
    render();
  }

  async function enter(silent) {
    try {
      await load();
      loginPanel.hidden = true; dashboard.hidden = false;
      try { sessionStorage.setItem(KEY_NAME, key); } catch (e) { /* blocked */ }
      clearInterval(timer); timer = setInterval(refresh, 30000);
    } catch (e) {
      key = ''; try { sessionStorage.removeItem(KEY_NAME); } catch (x) { /* blocked */ }
      loginPanel.hidden = false; dashboard.hidden = true;
      if (!silent) { loginError.textContent = errorText(e); loginError.hidden = false; }
    }
  }

  async function refresh() {
    try { await load(); } catch (e) {
      if (e.status === 401) return logout();
      onlineEl.classList.add('is-off'); onlineEl.textContent = 'غير متصل';
    }
  }

  function logout() {
    key = ''; try { sessionStorage.removeItem(KEY_NAME); } catch (e) { /* blocked */ }
    clearInterval(timer);
    dashboard.hidden = true; loginPanel.hidden = false; $('keyInput').value = '';
  }

  const areaName = o => o.delivery.areaName || ((STORE.deliveryAreas || []).find(a => a.id === o.delivery.area) || {}).nameAr || '';
  const waLink = phone => 'https://wa.me/2' + String(phone).replace(/\D/g, '');
  const select = (field, map, current) =>
    `<select data-f="${field}">${Object.entries(map).map(([v, l]) => `<option value="${v}"${v === current ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;

  function orderHTML(o) {
    const d = o.delivery, c = o.customer;
    const when = new Date(o.createdAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    const items = o.items.map(i => `<li>${esc(i.name)} · ${esc(i.color)} · ${esc(i.size)} × ${num(i.qty)} <b>— ${num(i.lineTotal)} جنيه</b></li>`).join('');
    return `<details class="order${o.status === 'pending' ? ' is-new' : ''}" data-id="${esc(o.id)}"${openIds.has(o.id) ? ' open' : ''}>
      <summary>
        <div class="sum-row"><h2>${esc(o.id)}</h2>
          <div class="pills"><span class="pill ${esc(o.status)}">${esc(STATUS[o.status] || o.status)}</span><span class="pill ${esc(o.paymentStatus)}">${esc(PAY[o.paymentStatus] || o.paymentStatus)}</span></div></div>
        <div class="sum-line"><span>العميل:</span> ${esc(c.name)} · <time>${esc(when)}</time></div>
        <div class="sum-line"><span>الإجمالي:</span> <b>${num(o.total)} جنيه</b></div>
      </summary>
      <div class="more">
        <div class="info">
          <div><span>الهاتف</span><a href="tel:${esc(c.phone)}" dir="ltr">${esc(c.phone)}</a></div>
          <div><span>المحافظة</span>${esc(d.governorateName)}${areaName(o) ? ' — ' + esc(areaName(o)) : ''}</div>
          <div><span>العنوان</span>${esc(d.address)}</div>
          <div><span>الدفع</span>${esc(METHOD[o.paymentMethod] || o.paymentMethod)}</div>
        </div>
        <ul class="items">${items}</ul>
        <div class="totals"><span>المنتجات: ${num(o.subtotal - o.discount)} · الشحن: ${o.shipping ? num(o.shipping) : 'مجاني'}${o.discount ? ` <small>(خصم العرض ${num(o.discount)})</small>` : ''}</span><span>الإجمالي: ${num(o.total)} جنيه</span></div>
        <div class="actions">
          <a class="btn small primary" target="_blank" rel="noopener" href="${esc(waLink(c.phone))}">واتساب</a>
          <a class="btn small" href="tel:${esc(c.phone)}">اتصال</a>
        </div>
        <div class="controls">
          <label>حالة الطلب ${select('status', STATUS, o.status)}</label>
          <label>حالة الدفع ${select('paymentStatus', PAY, o.paymentStatus)}</label>
        </div>
      </div>
    </details>`;
  }

  function render() {
    const pending = orders.filter(o => o.status === 'pending').length;
    $('statTotal').textContent = num(orders.length);
    $('statNew').textContent = num(pending);
    document.title = (pending ? `(${pending}) ` : '') + BASE_TITLE;

    const tabs = [['all', 'الكل', orders.length], ...Object.entries(STATUS).map(([k, l]) => [k, l, orders.filter(o => o.status === k).length])];
    filtersEl.innerHTML = tabs.map(([k, l, n]) => `<button type="button" class="filter${k === filter ? ' is-active' : ''}" data-filter="${k}">${l}<b>${num(n)}</b></button>`).join('');

    stockEl.previousElementSibling.hidden = stockEl.hidden = !stock.length;
    stockEl.innerHTML = stock.map(s => {
      const low = s.left <= lowAt;
      return `<div class="stock-row${low ? ' low' : ''}"><div><b>${esc(s.name)}</b>${low ? `<small>${s.left === 0 ? 'خلص من المخزون' : 'المخزون قرّب يخلص'}</small>` : ''}</div><span>المتبقي: <b>${num(s.left)}</b> من ${num(s.total)}</span></div>`;
    }).join('');

    const list = filter === 'all' ? orders : orders.filter(o => o.status === filter);
    ordersEl.innerHTML = list.length ? list.map(orderHTML).join('') : '<p class="empty">مفيش طلبات هنا لسه.</p>';
  }

  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    filter = b.dataset.filter; render();
  });

  ordersEl.addEventListener('toggle', e => {
    const d = e.target; if (!d.matches || !d.matches('details.order')) return;
    d.open ? openIds.add(d.dataset.id) : openIds.delete(d.dataset.id);
  }, true);

  ordersEl.addEventListener('change', async e => {
    const sel = e.target.closest('select[data-f]'); if (!sel) return;
    const id = sel.closest('details.order').dataset.id;
    sel.disabled = true;
    try {
      const { order } = await api('/api/admin/orders/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ [sel.dataset.f]: sel.value }) });
      const i = orders.findIndex(o => o.id === id); if (i >= 0) orders[i] = order;
      await load();
    } catch (err) {
      alert(err.status === 401 ? errorText(err) : 'ما اتحفظش التغيير. جرّب تاني.');
      render();
    }
  });

  $('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    loginError.hidden = true;
    key = $('keyInput').value.trim();
    if (key) enter(false);
  });
  $('refreshBtn').addEventListener('click', refresh);
  $('logoutBtn').addEventListener('click', logout);

  if (key) enter(true);
})();