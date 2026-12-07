'use strict';
// AR Brand backend: zero dependencies.
// Run:  ADMIN_KEY=your-long-secret node server.js   (or double-click start.bat on Windows)
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const STORE_FILE = path.join(PUBLIC_DIR, 'store-data.js');

const ORDER_STATUSES = ['pending', 'confirmed', 'delivered', 'cancelled'];
const PAYMENT_STATUSES = ['pending', 'paid', 'failed'];
const PAYMENT_METHODS = ['cod', 'instapay', 'etisalat_cash'];

if (!fs.existsSync(STORE_FILE)) {
  console.error(`ERROR: ${STORE_FILE} not found.\nPut index.html, store-data.js, ... inside the "public" folder next to server.js.`);
  process.exit(1);
}

// ---------- store data: re-read automatically whenever store-data.js changes ----------
let STORE = null, storeMtime = 0;
function getStore() {
  const mtime = fs.statSync(STORE_FILE).mtimeMs;
  if (STORE && mtime === storeMtime) return STORE;
  delete require.cache[require.resolve(STORE_FILE)];
  try {
    STORE = require(STORE_FILE);
    storeMtime = mtime;
    checkAssets(STORE);
  } catch (e) {
    console.error('store-data.js has an error, keeping the previous version:', e.message);
    storeMtime = mtime;
    if (!STORE) throw e;
  }
  return STORE;
}

// warn about every image/video named in store-data.js that is missing from public/image
function checkAssets(store) {
  const a = store.assets || {};
  const base = a.basePath || '';
  const files = new Set();
  const add = f => { if (f && typeof f === 'string' && !/^(?:[a-z]+:)?\/\//i.test(f) && !f.startsWith('/')) files.add(f.replace(/\\/g, '/')); };
  add(a.logo); add(a.logoBlack); add(a.logoWhite);
  Object.values(a.images || {}).forEach(add);
  Object.values(a.heroVideos || {}).forEach(add);
  Object.values(a.productVideos || {}).forEach(add);
  (a.customerChatPhotos || []).forEach(add);
  Object.values(store.products || {}).forEach(p => Object.values(p.images || {}).forEach(list => list.forEach(add)));
  const missing = [...files].filter(f => {
    const rel = base && f.startsWith(base) ? f.slice(base.length) : f;
    return !fs.existsSync(path.join(PUBLIC_DIR, base, rel));
  });
  if (missing.length) {
    console.warn(`\n⚠ ${missing.length} file(s) named in store-data.js are NOT in public/${base}:`);
    missing.forEach(f => console.warn('   - ' + f));
    console.warn('');
  }
}
getStore();

// ---------- storage (JSON file, atomic writes + backup) ----------
fs.mkdirSync(DATA_DIR, { recursive: true });
let orders = [];
try { orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
function saveOrders() {
  const tmp = ORDERS_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(orders, null, 2));
  try { fs.copyFileSync(ORDERS_FILE, ORDERS_FILE + '.bak'); } catch (e) { /* first save */ }
  fs.renameSync(tmp, ORDERS_FILE);
}

// ---------- stock: store-data stock minus everything sold in non-cancelled orders ----------
function remainingStock(store) {
  const left = Object.fromEntries(Object.values(store.products).map(p => [p.id, Number(p.stock) || 0]));
  for (const o of orders) {
    if (o.status === 'cancelled') continue;
    for (const i of o.items) if (i.id in left) left[i.id] -= i.qty;
  }
  for (const id in left) left[id] = Math.max(0, left[id]);
  return left;
}

// ---------- pricing (mirrors checkout.js, computed on the server) ----------
function priceCart(store, cart, governorateId, areaId) {
  const P = store.products;
  const hoodies = cart.reduce((n, l) => n + l.q, 0);
  const unit = store.pricing.hoodiePrices[Math.min(Math.max(hoodies, 1), 3)];   // 1 / 2 / 3+ hoodies
  const lineTotals = cart.map(l => unit * l.q);
  const subtotal = hoodies * store.pricing.hoodiePrices[1];
  const items = lineTotals.reduce((a, b) => a + b, 0);
  const gov = store.governorates.find(g => g.id === governorateId);
  const area = store.deliveryAreas.find(a => a.id === areaId && a.governorates.includes(governorateId));
  const fee = area ? area.price : gov.price;
  const shipping = items >= store.pricing.freeShippingOver ? 0 : fee;
  return { lineTotals, subtotal, discount: Math.max(0, subtotal - items), shipping, total: items + shipping };
}

// ---------- validation ----------
// 01012345678 / Arabic digits / +20 101 234 5678  ->  01012345678
function normalizePhone(v) {
  let d = String(v ?? '').replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 0x660).replace(/[\u06f0-\u06f9]/g, c => c.charCodeAt(0) - 0x6f0).replace(/\D/g, '');
  if (d.startsWith('0020')) d = d.slice(4);
  if (d.startsWith('20') && d.length === 12) d = d.slice(2);
  if (/^1[0125]\d{8}$/.test(d)) d = '0' + d;
  return d;
}
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
function validateOrder(store, body) {
  if (!body || typeof body !== 'object') return { error: 'invalid_body' };
  const name = clean(body.name, 100), phone = normalizePhone(body.phone), address = clean(body.address, 300);
  if (name.length < 3) return { error: 'invalid_name' };
  if (!/^01[0125][0-9]{8}$/.test(phone)) return { error: 'invalid_phone' };
  if (address.length < 8) return { error: 'invalid_address' };
  const gov = store.governorates.find(g => g.id === body.governorate);
  if (!gov || gov.available === false) return { error: 'invalid_governorate' };
  const areaId = body.deliveryArea ? String(body.deliveryArea) : '';
  if (areaId && !store.deliveryAreas.some(a => a.id === areaId && a.governorates.includes(gov.id))) return { error: 'invalid_area' };
  if (!PAYMENT_METHODS.includes(body.paymentMethod)) return { error: 'invalid_payment' };
  if (!Array.isArray(body.items) || !body.items.length || body.items.length > 20) return { error: 'invalid_items' };
  const cart = [];
  for (const l of body.items) {
    const p = l && store.products[l.id];
    if (!p || !Number.isInteger(l.c) || l.c < 0 || l.c >= p.colors.length ||
        !store.sizes.includes(l.s) || !Number.isInteger(l.q) || l.q < 1 || l.q > 20) return { error: 'invalid_items' };
    cart.push({ id: l.id, c: l.c, s: l.s, q: l.q });
  }
  if (cart.reduce((n, l) => n + l.q, 0) > 50) return { error: 'invalid_items' };
  const left = remainingStock(store), asked = {};
  for (const l of cart) asked[l.id] = (asked[l.id] || 0) + l.q;
  for (const id in asked) if (asked[id] > left[id]) return { error: 'out_of_stock' };
  return { value: { name, phone, address, gov, areaId, paymentMethod: body.paymentMethod, cart } };
}

// ---------- helpers ----------
const hits = new Map();
const recent = (key, windowMs) => { const now = Date.now(); const l = (hits.get(key) || []).filter(t => now - t < windowMs); hits.set(key, l); return l; };
const hit = key => { recent(key, 3600e3).push(Date.now()); };
function limited(key, max, windowMs) { hit(key); return recent(key, windowMs).length > max; }
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (!v.some(t => now - t < 3600e3)) hits.delete(k); }, 600e3).unref();
const clientIp = req => (TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress || '';
function send(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}
function readBody(req, limit = 50_000) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(Object.assign(new Error('too_large'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch { reject(Object.assign(new Error('bad_json'), { status: 400 })); } });
    req.on('error', reject);
  });
}
const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const adminEnabled = ADMIN_KEY.length >= 8;
function isAdmin(req) {
  return adminEnabled && crypto.timingSafeEqual(sha(req.headers['x-admin-key'] || ''), sha(ADMIN_KEY));
}
function newOrderId() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  let id; do { id = `AR-${d}-${crypto.randomInt(1000, 10000)}`; } while (orders.some(o => o.id === id));
  return id;
}

// ---------- API ----------
async function handleApi(req, res, url) {
  const ip = clientIp(req);
  const store = getStore();

  if (req.method === 'GET' && url.pathname === '/api/stock') return send(res, 200, remainingStock(store));

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    // limit is per IP; mobile networks in Egypt share IPs between many people, so keep it generous
    if (limited('order:' + ip, 10, 10 * 60e3)) return send(res, 429, { error: 'too_many_requests' });
    const { value: v, error } = validateOrder(store, await readBody(req));
    if (error) return send(res, 400, { error });
    const pricing = priceCart(store, v.cart, v.gov.id, v.areaId);
    const area = store.deliveryAreas.find(a => a.id === v.areaId);
    const order = {
      id: newOrderId(), createdAt: new Date().toISOString(),
      status: 'pending', paymentStatus: 'pending', paymentMethod: v.paymentMethod,
      customer: { name: v.name, phone: v.phone },
      delivery: { governorate: v.gov.id, governorateName: v.gov.nameAr, area: v.areaId || null, areaName: area ? area.nameAr : null, address: v.address },
      items: v.cart.map((l, i) => {
        const p = store.products[l.id];
        return { id: l.id, name: p.nameAr, color: p.colors[l.c][2], size: l.s, qty: l.q, lineTotal: pricing.lineTotals[i] };
      }),
      subtotal: pricing.subtotal, discount: pricing.discount, shipping: pricing.shipping, total: pricing.total
    };
    orders.unshift(order);
    try { saveOrders(); } catch (e) {
      orders.shift();                                   // do not confirm an order that was not saved
      console.error('Could not save the order (check write permission on the data folder):', e.message);
      return send(res, 500, { error: 'save_failed' });
    }
    console.log(`New order ${order.id} · ${order.total} EGP · ${order.customer.name}`);
    return send(res, 201, { id: order.id, total: order.total });
  }

  if (url.pathname.startsWith('/api/admin/')) {
    if (!adminEnabled) return send(res, 503, { error: 'admin_disabled' });
    // only FAILED logins are rate-limited, so the dashboard's 30s refresh never locks you out
    if (recent('adminfail:' + ip, 10 * 60e3).length >= 10) return send(res, 429, { error: 'too_many_requests' });
    if (!isAdmin(req)) { hit('adminfail:' + ip); return send(res, 401, { error: 'unauthorized' }); }
    if (req.method === 'GET' && url.pathname === '/api/admin/orders') {
      const left = remainingStock(store);
      const stock = Object.values(store.products).map(p => ({ id: p.id, name: p.nameAr, total: Number(p.stock) || 0, left: left[p.id] }));
      return send(res, 200, { orders, stock, lowStockAt: store.pricing.lowStockAt });
    }
    const m = url.pathname.match(/^\/api\/admin\/orders\/([A-Za-z0-9-]+)$/);
    if (m && req.method === 'PATCH') {
      const order = orders.find(o => o.id === m[1]);
      if (!order) return send(res, 404, { error: 'not_found' });
      const body = await readBody(req, 2000);
      if (body.status !== undefined) { if (!ORDER_STATUSES.includes(body.status)) return send(res, 400, { error: 'invalid_status' }); order.status = body.status; }
      if (body.paymentStatus !== undefined) { if (!PAYMENT_STATUSES.includes(body.paymentStatus)) return send(res, 400, { error: 'invalid_status' }); order.paymentStatus = body.paymentStatus; }
      order.updatedAt = new Date().toISOString(); saveOrders();
      return send(res, 200, { order });
    }
  }
  send(res, 404, { error: 'not_found' });
}

// ---------- static files (with Range support for video, and no stale caching) ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime', '.woff2': 'font/woff2' };
function serveStatic(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  let rel; try { rel = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end(); }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(PUBLIC_DIR, rel);
  const ext = path.extname(file).toLowerCase();
  if (!file.startsWith(PUBLIC_DIR + path.sep) || !MIME[ext] || rel.split('/').some(s => s.startsWith('.'))) { res.writeHead(404); return res.end('Not found'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Not found'); }
    // "no-cache" = the browser keeps a copy but asks us first, so edits to store-data.js / images show up on the next refresh
    const headers = { 'Content-Type': MIME[ext], 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes',
      'ETag': `W/"${st.size.toString(16)}-${Math.floor(st.mtimeMs).toString(16)}"`, 'Last-Modified': st.mtime.toUTCString() };
    if (req.headers['if-none-match'] === headers.ETag) { res.writeHead(304, headers); return res.end(); }
    let start = 0, end = st.size - 1, status = 200;
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2]) && st.size > 0) {
      if (m[1] === '') start = Math.max(0, st.size - Number(m[2]));
      else { start = Number(m[1]); if (m[2] !== '') end = Math.min(Number(m[2]), st.size - 1); }
      if (start > end || start >= st.size) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      status = 206; headers['Content-Range'] = `bytes ${start}-${end}/${st.size}`;
    }
    headers['Content-Length'] = st.size === 0 ? 0 : end - start + 1;
    res.writeHead(status, headers);
    if (req.method === 'HEAD' || st.size === 0) return res.end();
    const stream = fs.createReadStream(file, { start, end });
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
}

http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) await handleApi(req, res, url);
    else serveStatic(req, res, url);
  } catch (e) {
    if (!res.headersSent) send(res, e.status || 500, { error: e.status ? e.message : 'server_error' });
    if (!e.status) console.error(e);
  }
}).listen(PORT, () => {
  console.log(`AR Brand running on http://localhost:${PORT}`);
  if (!ADMIN_KEY) console.log('ADMIN_KEY not set: admin disabled');
  else if (!adminEnabled) console.log('ADMIN_KEY is too short (min 8 characters): admin disabled');
  else console.log(`Admin: http://localhost:${PORT}/admin.html`);
});