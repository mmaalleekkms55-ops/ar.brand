(() => {
  const STORE_DATA = window.AR_STORE_DATA;
  const PRODUCTS = STORE_DATA.products;
  const SIZES = STORE_DATA.sizes;
  const STRINGS = {
    en: {
      checkout: 'Checkout', continue: 'Continue shopping', title: 'Checkout', delivery: 'Delivery details', name: 'Full name',
      phone: 'Phone number', governorate: 'Governorate', chooseGov: 'Choose your governorate', area: 'Specific area',
      chooseArea: 'Choose an area (optional)', address: 'Full address', payment: 'Payment method',
      cod: 'Cash on delivery', codDescription: 'Pay when your order arrives.', transferDescription: 'Transfer manually after placing the order.',
      paymentHelp: 'Send the transfer, then message us on WhatsApp with the order number.',
      promo: 'Promo code', comingSoon: 'Coming soon', promoNote: 'Promo codes will be available soon. No discount is applied.',
      placeOrder: 'Place order', sending: 'Placing your order…', orderFailed: 'Could not place the order. Please check your details and try again.', thanks: 'Your order is confirmed ✅', thanksNote: 'We will contact you shortly. Keep your order number for any inquiry.', orderNo: 'Order number', orderTotal: 'Total', whatsapp: 'Inquire on WhatsApp', waText: 'Hello, I would like to ask about my order number',
      summary: 'Your order', subtotal: 'Subtotal', discount: 'Discount',
      shipping: 'Shipping', chooseShipping: 'Choose governorate', total: 'Total', free: 'Free',
      shippingNote: 'Free shipping applies automatically over the threshold.', empty: 'Your cart is empty.', returnStore: 'Return to store',
      southSinai: 'Delivery temporarily unavailable'
    },
    ar: {
      checkout: 'إتمام الطلب', continue: 'متابعة التسوق', title: 'إتمام الطلب', delivery: 'بيانات التوصيل', name: 'الاسم بالكامل',
      phone: 'رقم الهاتف', governorate: 'المحافظة', chooseGov: 'اختر المحافظة', area: 'المنطقة بالتحديد',
      chooseArea: 'اختر المنطقة (اختياري)', address: 'العنوان بالتفصيل', payment: 'طريقة الدفع',
      cod: 'الدفع عند الاستلام', codDescription: 'ادفع عند وصول الطلب.', transferDescription: 'حوّل يدوياً بعد تأكيد الطلب.',
      paymentHelp: 'حوّل المبلغ وابعتلنا رقم الطلب على واتساب.',
      promo: 'كود الخصم', comingSoon: 'قريباً', promoNote: 'أكواد الخصم هتكون متاحة قريباً. لا يتم تطبيق خصم حالياً.',
      placeOrder: 'تأكيد الطلب', sending: 'جاري تأكيد الطلب…', orderFailed: 'تعذّر إرسال الطلب. راجع بياناتك وحاول مرة تانية.', thanks: 'تم تأكيد طلبك ✅', thanksNote: 'هنتواصل معاك قريباً. احتفظ برقم الطلب لو عايز تستفسر عن أي حاجة.', orderNo: 'رقم الطلب', orderTotal: 'الإجمالي', whatsapp: 'استفسر على واتساب', waText: 'السلام عليكم، عايز أستفسر عن طلبي رقم',
      summary: 'طلبك', subtotal: 'المجموع الفرعي', discount: 'الخصم',
      shipping: 'الشحن', chooseShipping: 'اختر المحافظة', total: 'الإجمالي', free: 'مجاناً',
      shippingNote: 'الشحن المجاني بيتطبق تلقائياً عند الوصول للحد.', empty: 'سلتك فارغة.', returnStore: 'العودة للمتجر',
      southSinai: 'التوصيل غير متاح مؤقتاً'
    }
  };
  const storedLang = localStorage.getItem('ar-lang');
  const lang = (storedLang || ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en')) === 'ar' ? 'ar' : 'en';
  const t = key => STRINGS[lang][key];
  const $ = selector => document.querySelector(selector);
  const form = $('#checkoutForm');
  const submitButton = $('#submitOrder');
  const governorateSelect = $('#governorate');
  const areaSelect = $('#deliveryArea');
  const areaWrap = $('#deliveryAreaWrap');
  const orderNotice = $('#orderStatusNotice');
  const formatMoney = amount => `${Number(amount).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} ${lang === 'ar' ? 'جنيه' : 'EGP'}`;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const imageUrl = file => {
    if (!file) return '';
    file = String(file).trim().replace(/\\/g, '/');
    if (/^(?:[a-z]+:)?\/\//i.test(file) || file.startsWith('/')) return file;
    const base = STORE_DATA.assets.basePath || '';
    if (base && file.startsWith(base)) file = file.slice(base.length);
    return base + file.split('/').map(part => encodeURIComponent(part).replace(/['()]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase())).join('/');
  };

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = localStorage.getItem('ar-theme') || 'light';
  const logo = document.querySelector('[data-logo]');
  if (logo) {
    const A = STORE_DATA.assets, dark = document.documentElement.dataset.theme === 'dark';
    const file = (dark ? A.logoWhite : A.logoBlack) || A.logo;
    if (file) logo.src = imageUrl(file);
  }

  function readCart() {
    let stored;
    try {
      stored = JSON.parse(localStorage.getItem('ar-cart') || '[]');
    } catch (error) {
      console.error('Unable to read the saved cart.', error);
      return [];
    }
    if (!Array.isArray(stored)) return [];
    return stored.filter(line => {
      if (!line || !PRODUCTS[line.id]) return false;
      return Number.isInteger(line.c) && line.c >= 0 && line.c < PRODUCTS[line.id].colors.length &&
        SIZES.includes(line.s) && Number.isInteger(line.q) && line.q > 0 && line.q <= 20;
    });
  }

  const cart = readCart();

  function estimateTotals() {
    // hoodie price drops with the number of hoodies: 1 / 2 / 3+ (pricing.hoodiePrices in store-data.js)
    const count = cart.reduce((total, line) => total + line.q, 0);
    const tier = Math.min(Math.max(count, 1), 3);
    const unit = STORE_DATA.pricing.hoodiePrices[tier];
    const lines = cart.map(line => unit * line.q);
    const subtotal = count * STORE_DATA.pricing.hoodiePrices[1];
    const discountedSubtotal = lines.reduce((total, line) => total + line, 0);
    const governorate = STORE_DATA.governorates.find(item => item.id === governorateSelect.value);
    const area = STORE_DATA.deliveryAreas.find(item =>
      item.id === areaSelect.value && item.governorates.includes(governorateSelect.value)
    );
    const shippingFee = area ? area.price : governorate ? governorate.price : null;
    const freeShipping = cart.length > 0 && discountedSubtotal >= STORE_DATA.pricing.freeShippingOver;
    const shipping = !cart.length || freeShipping ? 0 : shippingFee;
    return {
      lines,
      subtotal,
      discount: Math.max(0, subtotal - discountedSubtotal),
      shipping,
      total: shipping == null ? null : discountedSubtotal + shipping
    };
  }

  function renderItems() {
    const totals = estimateTotals();
    $('#checkoutItems').innerHTML = cart.map((line, index) => {
      const product = PRODUCTS[line.id];
      const color = product.colors[line.c];
      const images = product.images[color[0]] || [];
      const productName = lang === 'ar' ? product.nameAr : product.name;
      return `<article class="checkout-item">
        <div class="checkout-item-image"><img src="${imageUrl(images[0])}" alt="" onerror="this.style.visibility='hidden'"><span>${line.q}</span></div>
        <div class="checkout-item-info"><b>${escapeHtml(productName)}</b><small><i style="--checkout-color:${color[1]}"></i>${escapeHtml(lang === 'ar' ? color[2] : color[0])} · ${escapeHtml(line.s)}</small></div>
        <b class="checkout-item-price">${formatMoney(totals.lines[index])}</b>
      </article>`;
    }).join('');
    $('#emptyCart').hidden = cart.length > 0;
    $('.checkout-totals').hidden = cart.length === 0;
    form.hidden = cart.length === 0;
    if (!cart.length) $('#emptyCartMessage').textContent = t('empty');
  }

  function buildGovernorates() {
    governorateSelect.innerHTML = `<option value="">${escapeHtml(t('chooseGov'))}</option>` + STORE_DATA.governorates.map(governorate => {
      const name = lang === 'ar' ? governorate.nameAr : governorate.nameEn;
      const price = governorate.available === false ? t('southSinai') : formatMoney(governorate.price);
      return `<option value="${escapeHtml(governorate.id)}"${governorate.available === false ? ' disabled' : ''}>${escapeHtml(name)} — ${escapeHtml(price)}</option>`;
    }).join('');
    buildAreas();
  }

  function buildAreas() {
    const areas = STORE_DATA.deliveryAreas.filter(area => area.governorates.includes(governorateSelect.value));
    areaWrap.hidden = areas.length === 0;
    areaSelect.innerHTML = `<option value="">${escapeHtml(t('chooseArea'))}</option>` + areas.map(area =>
      `<option value="${escapeHtml(area.id)}">${escapeHtml(lang === 'ar' ? area.nameAr : area.nameEn)} — ${formatMoney(area.price)}</option>`
    ).join('');
  }

  function updateTotals() {
    const totals = estimateTotals();
    $('#subtotalValue').textContent = formatMoney(totals.subtotal);
    $('#shippingValue').textContent = totals.shipping === 0
      ? t('free')
      : totals.shipping == null ? t('chooseShipping') : formatMoney(totals.shipping);
    $('#totalValue').textContent = totals.total == null ? '—' : formatMoney(totals.total);
    $('#discountRow').hidden = totals.discount <= 0;
    $('#discountValue').textContent = totals.discount > 0 ? `−${formatMoney(totals.discount)}` : '—';
    submitButton.disabled = cart.length === 0 || !form.checkValidity();
  }

  function applyLanguage() {
    const values = {
      '#secureLabel': 'checkout', '#continueShopping': 'continue', '#pageTitle': 'title',
      '#deliveryTitle': 'delivery', '#nameLabel': 'name', '#phoneLabel': 'phone',
      '#governorateLabel': 'governorate', '#areaLabel': 'area', '#addressLabel': 'address',
      '#paymentTitle': 'payment', '#codLabel': 'cod', '#codDescription': 'codDescription',
      '#instapayDescription': 'transferDescription', '#etisalatDescription': 'transferDescription',
      '#promoTitle': 'promo', '#promoApply': 'comingSoon', '#promoNote': 'promoNote',
      '#submitOrder': 'placeOrder', '#summaryTitle': 'summary', '#subtotalLabel': 'subtotal',
      '#discountLabel': 'discount', '#shippingLabel': 'shipping', '#totalLabel': 'total',
      '#shippingNote': 'shippingNote', '#returnToStore': 'returnStore'
    };
    Object.entries(values).forEach(([selector, key]) => { $(selector).textContent = t(key); });
    document.title = `${t('checkout')} | AR Brand`;
  }

  function updatePaymentHelp() {
    const method = form.elements.paymentMethod.value;
    const help = $('#paymentHelp');
    if (method === 'cod') {
      help.hidden = true;
      return;
    }
    const destination = method === 'instapay' ? STORE_DATA.paymentInfo.instapay : STORE_DATA.paymentInfo.etisalatCash;
    const name = method === 'instapay' ? 'InstaPay' : 'Etisalat Cash';
    help.textContent = destination ? `${name}: ${destination}. ${t('paymentHelp')}` : t('paymentHelp');
    help.hidden = false;
  }

  // 01012345678 / ٠١٠١٢٣٤٥٦٧٨ / +20 101 234 5678 / 1012345678  ->  01012345678
  function normalizePhone(value) {
    let v = String(value || '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/\D/g, '');
    if (v.startsWith('0020')) v = v.slice(4);
    if (v.startsWith('20') && v.length === 12) v = v.slice(2);
    if (/^1[0125]\d{8}$/.test(v)) v = '0' + v;
    return v.slice(0, 11);
  }

  // Saves the order. Supabase when store-data.js has supabase.url + anonKey, otherwise the Node server (/api/orders).
  async function sendOrder(payload) {
    // Email (Web3Forms) has priority when store-data.js > emailOrders.accessKey is filled
    const EMAIL = STORE_DATA.emailOrders || {};
    if (EMAIL.accessKey) {
      const totals = estimateTotals();
      const gov = STORE_DATA.governorates.find(g => g.id === payload.governorate);
      const area = STORE_DATA.deliveryAreas.find(a => a.id === payload.deliveryArea && a.governorates.includes(payload.governorate));
      const methods = { cod: 'الدفع عند الاستلام', instapay: 'إنستاباي', etisalat_cash: 'اتصالات كاش' };
      const id = 'AR-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + (1000 + Math.floor(Math.random() * 9000));
      const items = cart.map(l => {
        const prod = PRODUCTS[l.id];
        return `${prod.nameAr} · ${prod.colors[l.c][2]} · ${l.s} × ${l.q}`;
      }).join('\n');
      const message = [
        `رقم الطلب: ${id}`, `الاسم: ${payload.name}`, `الهاتف: ${payload.phone}`,
        `واتساب: https://wa.me/2${payload.phone}`,
        `المحافظة: ${gov ? gov.nameAr : payload.governorate}${area ? ' — ' + area.nameAr : ''}`,
        `العنوان: ${payload.address}`, `الدفع: ${methods[payload.paymentMethod] || payload.paymentMethod}`,
        '', 'المنتجات:', items, '',
        `المجموع: ${totals.subtotal} · الخصم: ${totals.discount} · الشحن: ${totals.shipping}`,
        `الإجمالي: ${totals.total} جنيه`
      ].join('\n');
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: EMAIL.accessKey, subject: `طلب جديد ${id} — ${totals.total} جنيه`, from_name: 'AR Brand',
          // each field below becomes its own column in the Web3Forms Submissions table / CSV export
          order_id: id,
          name: payload.name,
          phone: payload.phone,
          governorate: gov ? gov.nameAr : payload.governorate,
          area: area ? area.nameAr : '',
          address: String(payload.address || ''),
          payment: methods[payload.paymentMethod] || payload.paymentMethod,
          items: items.replace(/\n/g, ' | '),
          colors: cart.map(l => `${PRODUCTS[l.id].colors[l.c][2]} × ${l.q}`).join(' | '),
          sizes: cart.map(l => `${l.s} × ${l.q}`).join(' | '),
          pieces: cart.reduce((n, l) => n + l.q, 0),
          unit_price: cart.length ? Math.round(totals.lines[0] / cart[0].q) : 0,
          subtotal: totals.subtotal,
          discount: totals.discount,
          shipping: totals.shipping,
          total: totals.total,
          whatsapp: `https://wa.me/2${payload.phone}`,
          message
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw Object.assign(new Error('failed'), { status: response.status });
      return { id, total: totals.total };
    }
    // Google Sheets (Apps Script) has priority when store-data.js > sheets.url is filled
    const SHEETS = STORE_DATA.sheets || {};
    if (SHEETS.url) {
      const totals = estimateTotals();
      const gov = STORE_DATA.governorates.find(g => g.id === payload.governorate);
      const area = STORE_DATA.deliveryAreas.find(a => a.id === payload.deliveryArea && a.governorates.includes(payload.governorate));
      const p = {
        name: payload.name, phone: payload.phone, address: payload.address,
        governorate: gov ? gov.nameAr : payload.governorate, area: area ? area.nameAr : '',
        payment: payload.paymentMethod,
        items: cart.map(l => {
          const prod = PRODUCTS[l.id];
          return { name: prod.nameAr, color: prod.colors[l.c][2], size: l.s, qty: l.q };
        }),
        subtotal: totals.subtotal, discount: totals.discount, shipping: totals.shipping, total: totals.total
      };
      // text/plain avoids the CORS preflight that Apps Script does not answer
      const response = await fetch(SHEETS.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.id) throw Object.assign(new Error(result.error || 'failed'), { status: response.status });
      return { id: result.id, total: totals.total };
    }
    const SB = STORE_DATA.supabase || {};
    if (!(SB.url && SB.anonKey)) {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.id) throw Object.assign(new Error(result.error || 'failed'), { status: response.status });
      return result;
    }
    const totals = estimateTotals();
    const gov = STORE_DATA.governorates.find(g => g.id === payload.governorate);
    const area = STORE_DATA.deliveryAreas.find(a => a.id === payload.deliveryArea && a.governorates.includes(payload.governorate));
    const p = {
      name: payload.name, phone: payload.phone, address: payload.address,
      governorate: gov ? gov.nameAr : payload.governorate, area: area ? area.nameAr : '',
      payment: payload.paymentMethod,
      items: cart.map((l, i) => {
        const prod = PRODUCTS[l.id];
        return { id: l.id, name: prod.nameAr, color: prod.colors[l.c][2], size: l.s, qty: l.q, lineTotal: totals.lines[i] };
      }),
      subtotal: totals.subtotal, discount: totals.discount, shipping: totals.shipping, total: totals.total
    };
    const response = await fetch(SB.url.replace(/\/+$/, '') + '/rest/v1/rpc/create_order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SB.anonKey, Authorization: 'Bearer ' + SB.anonKey },
      body: JSON.stringify({ p })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.id) throw Object.assign(new Error(result.message || 'failed'), { status: response.status });
    return { id: result.id, total: totals.total };
  }

  function failMessage(error) {
    const ar = lang === 'ar', msg = String(error && error.message || '');
    const pick = (arText, enText) => (ar ? arText : enText);
    if (msg === 'invalid_phone') return pick('رقم الهاتف غير صحيح (11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015).', 'Invalid phone number (11 digits starting 010, 011, 012 or 015).');
    if (msg === 'invalid_name') return pick('اكتب الاسم بالكامل.', 'Please enter your full name.');
    if (msg === 'invalid_address') return pick('اكتب العنوان بالتفصيل.', 'Please enter your full address.');
    if (msg === 'invalid_governorate') return pick('التوصيل غير متاح للمحافظة دي حالياً.', 'Delivery is not available to this governorate right now.');
    if (msg === 'out_of_stock') return pick('الكمية المطلوبة مش متوفرة حالياً. قلّل الكمية أو كلمنا على واتساب.', 'The requested quantity is not in stock. Reduce the quantity or message us on WhatsApp.');
    if (msg === 'too_many_requests') return pick('طلبات كتير في وقت قصير، حاول بعد شوية.', 'Too many requests, please try again shortly.');
    if (error && (error.status === 404 || error.status === 405 || error.status === 0)) return pick('مفيش مكان بيستقبل الطلبات: ضيف بيانات Supabase في store-data.js (الخطوات في README.txt).', 'No order storage is set up: add your Supabase details in store-data.js (see README.txt).');
    if (error instanceof TypeError) return pick('تعذّر الاتصال بالسيرفر. اتأكد من الإنترنت وحاول تاني.', 'Could not reach the server. Check your connection and try again.');
    return t('orderFailed');
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const errorBox = $('#checkoutError');
    errorBox.hidden = true;
    submitButton.disabled = true;
    orderNotice.textContent = t('sending');
    try {
      const data = new FormData(form);
      const payload = {
        name: String(data.get('name') || '').trim(), phone: normalizePhone(data.get('phone')), address: data.get('address'),
        governorate: data.get('governorate'), deliveryArea: data.get('deliveryArea') || '',
        paymentMethod: data.get('paymentMethod'),
        items: cart.map(line => ({ id: line.id, c: line.c, s: line.s, q: line.q }))
      };
      const result = await sendOrder(payload);
      const totals = { total: result.total };
      localStorage.removeItem('ar-cart');
      const wa = STORE_DATA.paymentInfo.contactWhatsapp;
      form.innerHTML = `<h1>${escapeHtml(t('thanks'))}</h1>
        <p><b>${escapeHtml(t('orderNo'))}:</b> ${escapeHtml(result.id)}</p>
        <p><b>${escapeHtml(t('orderTotal'))}:</b> ${formatMoney(totals.total)}</p>
        <p class="checkout-muted">${escapeHtml(t('thanksNote'))}</p>
        ${wa ? `<a class="btn solid wide" target="_blank" rel="noopener" href="https://wa.me/${escapeHtml(wa)}?text=${encodeURIComponent(t('waText') + ' ' + result.id)}">${escapeHtml(t('whatsapp'))}</a>` : ''}`;
      $('#checkoutItems').innerHTML = '';
      document.querySelector('.checkout-totals').hidden = true;
      orderNotice.textContent = '';
    } catch (error) {
      console.error(error);
      errorBox.textContent = failMessage(error);
      errorBox.hidden = false;
      orderNotice.textContent = '';
      submitButton.disabled = false;
    }
  });
  form.elements.phone.addEventListener('input', event => {
    const clean = normalizePhone(event.target.value);
    if (clean !== event.target.value) event.target.value = clean;
  });
  form.addEventListener('input', updateTotals);
  document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener('change', updatePaymentHelp);
  });
  governorateSelect.addEventListener('change', () => {
    buildAreas();
    renderItems();
    updateTotals();
  });
  areaSelect.addEventListener('change', updateTotals);

  applyLanguage();
  buildGovernorates();
  renderItems();
  updateTotals();
  updatePaymentHelp();
})();