/* ============ Settings (edit these) ============ */
const STORE_DATA = window.AR_STORE_DATA;
const WHATSAPP = STORE_DATA.paymentInfo.contactWhatsapp;
const INSTAGRAM = STORE_DATA.brand.instagram;
const TIKTOK = STORE_DATA.brand.tiktok;
const FACEBOOK = STORE_DATA.brand.facebook;
const FREE_SHIPPING_OVER = STORE_DATA.pricing.freeShippingOver;
const EXCHANGE_DAYS = STORE_DATA.pricing.exchangeDays;
const HOODIE_PRICES = STORE_DATA.pricing.hoodiePrices;
const tierKey = h => Math.min(Math.max(h, 1), 3);
const hoodieUnit = h => HOODIE_PRICES[tierKey(h)];
const SHIPPING = Object.fromEntries(STORE_DATA.governorates.map(gov => [gov.id, gov]));
const SHIPPING_AREAS = STORE_DATA.deliveryAreas;
const HERO_ROTATE_MS = (STORE_DATA.site && STORE_DATA.site.heroRotateMs) || 5000;
const SIZE_GUIDE = STORE_DATA.sizeGuide;

/* ============ Text (English + Arabic) ============ */
const I18N = {
  en: {
    egp: 'EGP', save: n => `SAVE ${n}%`,
    ann: ['Welcome to AR Brand', `Hoodie ${HOODIE_PRICES[1]} EGP`, `Buy 2 hoodies: ${HOODIE_PRICES[2]} EGP each`, `Buy 3 hoodies: ${HOODIE_PRICES[3]} EGP each`, `Free shipping over ${FREE_SHIPPING_OVER.toLocaleString('en-US')} EGP`],
    strip: [`Hoodie ${HOODIE_PRICES[1]} EGP`, `2 hoodies ${HOODIE_PRICES[2]} each`, `3 hoodies ${HOODIE_PRICES[3]} each`, `Free shipping over ${FREE_SHIPPING_OVER.toLocaleString('en-US')} EGP`, 'Made in Egypt', 'Cash on delivery'],
    'ann.prev': 'Previous message', 'ann.next': 'Next message', 'menu.open': 'Open menu', 'menu.close': 'Close',
    'lang.aria': 'العربية', 'theme.aria': 'Switch light / dark mode', 'search.aria': 'Search', 'cart.aria': 'Open cart', 'cart.close': 'Close cart',
    'nav.hoodies': 'Hoodies', 'nav.offers': 'Offers', 'nav.about': 'About',
    'bottom.shop': 'Shop', 'bottom.wishlist': 'Wishlist', 'bottom.cart': 'Cart', 'bottom.account': 'My account',
    'bottom.nav.aria': 'Store navigation', 'bottom.shop.aria': 'Shop all products', 'bottom.wishlist.aria': 'Show wishlist', 'bottom.cart.aria': 'Open cart', 'bottom.account.aria': 'Open account help',
    'lang.group.aria': 'Choose language',
    'wishlist.toggle': 'Add or remove from wishlist',
    'account.title': 'Your account', 'account.message': 'Online orders are currently unavailable. Contact us on WhatsApp for product information.',
    'account.contact': 'Contact us on WhatsApp', 'account.wa': 'Hi AR Brand, I would like product information.',
    'hero.1.t': 'Made to move', 'hero.1.p': 'Heavyweight streetwear, made in Egypt.',
    'hero.2.t': 'Made to move', 'hero.2.p': 'Heavyweight streetwear, made in Egypt.',
    'hero.cta': 'Shop now',
    'col.title': 'Shop by collection', 'col.styles': n => n === 1 ? '1 style' : `${n} styles`,
    'shop.title': 'Best sellers', 'shop.all': 'All products', 'shop.viewAll': 'View all products', 'wishlist.title': 'Your wishlist',
    'tab.all': 'All', 'shop.none': 'No products match these filters.', 'shop.reset': 'Clear filters',
    'color.label': 'Color', 'color.all': 'All colors', 'sort.label': 'Sort', 'sort.featured': 'Featured', 'sort.low': 'Price: low to high', 'sort.high': 'Price: high to low', 'sort.disc': 'Biggest discount',
    count: n => `${n} products`,
    'badge.hoodie': `Buy 3 · ${HOODIE_PRICES[3]} each`,
    'lad.n': n => n === 1 ? '1 hoodie' : n === 2 ? '2 hoodies' : '3 or more', 'lad.each': 'each',
    'o.hn': (n, price) => n === 1 ? `1 hoodie: ${fmt(price)}` : n === 2 ? `2 hoodies: ${fmt(price)} each` : `3 or more: ${fmt(price)} each`,
    'pop.title': 'Current offers', 'pop.cta': 'Shop now',
    'f.1.t': 'Free shipping', 'f.1.s': `On orders over ${FREE_SHIPPING_OVER.toLocaleString('en-US')} EGP`,
    'f.2.t': 'Easy exchange', 'f.2.s': `Within ${EXCHANGE_DAYS} days`,
    'f.3.t': 'Made in Egypt', 'f.3.s': 'Cut and sewn locally',
    'f.4.t': 'Flexible payment', 'f.4.s': 'Cash on delivery · InstaPay · Etisalat Cash',
    'lad.title': 'Buy more, pay less', 'lad.p': `The more hoodies you buy, the lower the price per piece. Shipping is free over ${FREE_SHIPPING_OVER.toLocaleString('en-US')} EGP.`, 'lad.h': 'Hoodie price',
    'ft.tag': 'Streetwear made in Egypt.', 'ft.shop': 'Shop', 'ft.help': 'Help', 'ft.follow': 'Follow', 'ft.ship': 'Shipping', 'ft.exchange': 'Exchange policy', 'ft.size': 'Size guide', 'ft.contact': 'Contact us',
    'ft.pay': 'Cash on delivery · InstaPay · Etisalat Cash',
    'wa.aria': 'Chat on WhatsApp', 'wa.msg': 'Hi AR Brand, I have a question.', 'wa.ask': n => `Hi AR Brand, I have a question about ${n}.`, 'top.aria': 'Back to top',
    'pdp.back': 'Back', 'pdp.related': 'You may also like',
    'qv.aria': 'Quick view', 'qv.full': 'View full details',
    'opt.color': 'Color', 'opt.size': 'Size', 'sizeguide': 'Size guide', 'add': 'Add to cart', 'ask': 'Ask about this piece on WhatsApp', photo: n => `Photo ${n}`,
    'd.desc': 'Description', 'd.fabric': 'Fabric and fit', 'd.care': 'Care', 'd.ship': 'Shipping and exchange',
    'desc.hoodie': 'A heavyweight hoodie with a roomy hood and ribbed cuffs. Cut and sewn in Egypt.',
    'spec.fabric': 'Fabric', 'spec.weight': 'Weight', 'spec.fit': 'Fit',
    'spec.hoodie.fabric': 'Brushed cotton fleece', 'spec.hoodie.fit': 'Relaxed, slightly oversized',
    care: ['Machine wash cold, inside out', 'Do not bleach', 'Tumble dry low or hang dry', 'Iron on low, not on the print'],
    'd.shipText': () => `Free shipping over ${FREE_SHIPPING_OVER.toLocaleString('en-US')} EGP. Exchange within ${EXCHANGE_DAYS} days for unworn items.`,
    'hs.ex': 'day exchange', 'hs.ship': 'EGP for free shipping',
    'rv.title': 'What customers say', 'rv.count': (a, n) => `${a} out of 5 · ${n} reviews`,
    'brand.title': 'The AR look', 'brand.subtitle': 'Real photos of our pieces.',
    'chat.title': 'Real WhatsApp conversations', 'chat.subtitle': 'A few words from our customers.', 'chat.alt': n => `WhatsApp conversation ${n}`,
    'pv.label': 'The fabric in motion',
    'stock.low': n => `Only ${n} left`,
    'b.fabric': 'Brushed cotton', 'b.made': 'Made in Egypt', 'b.exchange': () => `${EXCHANGE_DAYS}-day exchange`,
    'fs.link': 'Find my size', 'fs.title': 'Find my size', 'fs.intro': 'Enter your height and weight and we will suggest a size for our relaxed fit.',
    'fs.height': 'Height (cm)', 'fs.weight': 'Weight (kg)', 'fs.go': 'Suggest my size', 'fs.bad': 'Please enter a height between 140 and 210 cm and a weight between 35 and 180 kg.',
    'fs.result': s => `Your size: ${s}`, 'fs.note': 'A guide only. Between sizes? Go up for a roomier fit, or down for a closer one.', 'fs.use': s => `Select size ${s}`,
    'sg.title': 'Size guide', 'sg.intro': 'Flat garment measurements in cm. Between two sizes? Go up for a roomier fit.',
    'sg.size': 'Size', 'sg.chest': 'Chest', 'sg.length': 'Length', 'sg.sleeve': 'Sleeve', 'sg.hoodie': 'Hoodies',
    'info.shipping': 'Shipping', 'info.shipping.p': () => `Shipping by delivery area. Free over ${FREE_SHIPPING_OVER.toLocaleString('en-US')} EGP after discount.`,
    'info.exchange': 'Exchange policy', 'info.exchange.p': () => `You can exchange unworn items with tags within ${EXCHANGE_DAYS} days of delivery. Message us on WhatsApp with your order number.`,
    'info.contact': 'Contact us', 'info.contact.p': 'The fastest way to reach us is WhatsApp.',
    'ship.unavailable': 'Temporarily unavailable',
    'cart.title': 'Your cart', 'cart.checkout': 'Checkout', 'cart.emptyT': 'Nothing here yet', 'cart.emptyP': () => `Hoodies from ${HOODIE_PRICES[1]} EGP. Buy 3 for ${HOODIE_PRICES[3]} each.`, 'cart.start': 'Start shopping',
    'sum.sub': 'Subtotal', 'sum.ship': 'Shipping', 'sum.total': 'Total', 'sum.disc': 'Offer savings', discPct: n => `Discount (${n}%)`,
    free: 'Free', atCheckout: 'Set at checkout', chooseGov: 'Choose delivery area',
    'co.areaDefault': 'Standard area in this governorate',
    remove: 'Remove', dec: 'Decrease', inc: 'Increase', sizeWord: 'Size',
    tier: n => n === 0 ? `Hoodie ${HOODIE_PRICES[1]} EGP. 2 hoodies: ${HOODIE_PRICES[2]} each, 3: ${HOODIE_PRICES[3]} each.` : n === 1 ? `Add 1 more hoodie and pay ${HOODIE_PRICES[2]} each.` : n === 2 ? `Add 1 more hoodie and pay ${HOODIE_PRICES[3]} each.` : `Best price: ${HOODIE_PRICES[3]} per hoodie.`,
    shipLeft: n => ` Free shipping in ${n}.`, shipFree: ' Shipping is free.',
    'co.title': 'Checkout', 'co.back': 'Back to cart', 'co.details': 'Delivery details', 'co.name': 'Full name', 'co.phone': 'Phone', 'co.gov': 'Governorate / Area', 'co.choose': 'Choose a delivery area…', 'co.address': 'Full address (street, building, area)', 'co.pay': 'Payment', 'co.total': 'Total to pay', 'co.place': 'Confirm order',
    'pay.cod': 'Cash on delivery', 'pay.insta': 'InstaPay', 'pay.etisalat': 'Etisalat Cash',
    'pay.cod.info': 'Pay the courier when your order arrives.',
    'pay.insta.info': 'This website does not submit orders or process payments.',
    'pay.etisalat.info': 'This website does not submit orders or process payments.',
    'co.disabled': 'Online ordering unavailable',
    'co.disabledNotice': 'Online ordering is turned off. This form will not send or save your details.',
    'err.name': 'Enter your full name', 'err.phone': 'Enter an Egyptian mobile number, e.g. 01012345678', 'err.gov': 'Choose your delivery area', 'err.address': 'Enter your street, building and area',
    'search.title': 'Search the store', 'search.ph': 'Try “hoodie” or “black”', 'search.popular': 'Popular', 'search.none': 'No products found'
  },
  ar: {
    egp: 'ج.م', save: n => `وفّر \u200E${n}%\u200E`,
    ann: ['أهلاً بك في AR Brand', `الهودي بـ ${HOODIE_PRICES[1]} جنيه`, `اشتري قطعتين: ${HOODIE_PRICES[2]} جنيه للقطعة`, `اشتري 3 قطع: ${HOODIE_PRICES[3]} جنيه للقطعة`, `شحن مجاني فوق ${FREE_SHIPPING_OVER.toLocaleString('en-US')} جنيه`],
    strip: [`الهودي بـ ${HOODIE_PRICES[1]} جنيه`, `قطعتين ${HOODIE_PRICES[2]} للقطعة`, `3 قطع ${HOODIE_PRICES[3]} للقطعة`, `شحن مجاني فوق ${FREE_SHIPPING_OVER.toLocaleString('en-US')} جنيه`, 'صناعة مصرية', 'الدفع عند الاستلام'],
    'ann.prev': 'الرسالة السابقة', 'ann.next': 'الرسالة التالية', 'menu.open': 'فتح القائمة', 'menu.close': 'إغلاق',
    'lang.aria': 'English', 'theme.aria': 'تبديل الوضع الفاتح / الداكن', 'search.aria': 'بحث', 'cart.aria': 'فتح السلة', 'cart.close': 'إغلاق السلة',
    'nav.hoodies': 'هوديز', 'nav.offers': 'العروض', 'nav.about': 'عن البراند',
    'bottom.shop': 'تسوّق', 'bottom.wishlist': 'المفضلة', 'bottom.cart': 'السلة', 'bottom.account': 'حسابي',
    'bottom.nav.aria': 'التنقل في المتجر', 'bottom.shop.aria': 'تسوّق كل المنتجات', 'bottom.wishlist.aria': 'عرض المفضلة', 'bottom.cart.aria': 'فتح السلة', 'bottom.account.aria': 'مساعدة الحساب',
    'lang.group.aria': 'اختار اللغة',
    'wishlist.toggle': 'إضافة أو حذف من المفضلة',
    'account.title': 'حسابك', 'account.message': 'الطلبات أونلاين غير متاحة حاليًا. للاستفسار عن المنتجات كلمنا على واتساب.',
    'account.contact': 'تواصل معنا على واتساب', 'account.wa': 'أهلاً AR Brand، عايز أستفسر عن منتج.',
    'hero.1.t': 'ستايل يتحرك معاك', 'hero.1.p': 'ستريت وير بخامة تقيلة، صناعة مصرية.',
    'hero.2.t': 'ستايل يتحرك معاك', 'hero.2.p': 'ستريت وير بخامة تقيلة، صناعة مصرية.',
    'hero.cta': 'تسوّق دلوقتي',
    'col.title': 'تسوّق حسب القسم', 'col.styles': n => n === 1 ? 'موديل واحد' : `${n} موديلات`,
    'shop.title': 'الأكثر مبيعاً', 'shop.all': 'كل المنتجات', 'shop.viewAll': 'تصفّح كل المنتجات', 'wishlist.title': 'قائمة المفضلة',
    'tab.all': 'الكل', 'shop.none': 'مفيش منتجات بالفلاتر دي.', 'shop.reset': 'مسح الفلاتر',
    'color.label': 'اللون', 'color.all': 'كل الألوان', 'sort.label': 'الترتيب', 'sort.featured': 'المميز', 'sort.low': 'السعر: من الأقل للأعلى', 'sort.high': 'السعر: من الأعلى للأقل', 'sort.disc': 'أكبر خصم',
    count: n => `${n} منتج`,
    'badge.hoodie': `اشتري 3 · ${HOODIE_PRICES[3]} للقطعة`,
    'lad.n': n => n === 1 ? 'هودي واحد' : n === 2 ? 'قطعتين' : '3 قطع أو أكتر', 'lad.each': 'للقطعة',
    'o.hn': (n, price) => n === 1 ? `هودي واحد: ${fmt(price)}` : n === 2 ? `قطعتين: ${fmt(price)} للقطعة` : `3 قطع أو أكتر: ${fmt(price)} للقطعة`,
    'pop.title': 'العروض الحالية', 'pop.cta': 'تسوّق دلوقتي',
    'f.1.t': 'شحن مجاني', 'f.1.s': `على الطلبات فوق ${FREE_SHIPPING_OVER.toLocaleString('en-US')} جنيه`,
    'f.2.t': 'استبدال سهل', 'f.2.s': `خلال ${EXCHANGE_DAYS} يوم`,
    'f.3.t': 'صناعة مصرية', 'f.3.s': 'قص وخياطة محلي',
    'f.4.t': 'طرق دفع مرنة', 'f.4.s': 'استلام · إنستاباي · اتصالات كاش',
    'lad.title': 'اشتري أكتر، ادفع أقل', 'lad.p': `كل ما تزود عدد الهوديز، سعر القطعة بيقل. والشحن مجاني فوق ${FREE_SHIPPING_OVER.toLocaleString('en-US')} جنيه.`, 'lad.h': 'سعر الهودي',
    'ft.tag': 'ستريت وير صناعة مصرية.', 'ft.shop': 'تسوّق', 'ft.help': 'مساعدة', 'ft.follow': 'تابعنا', 'ft.ship': 'الشحن', 'ft.exchange': 'سياسة الاستبدال', 'ft.size': 'دليل المقاسات', 'ft.contact': 'تواصل معنا',
    'ft.pay': 'الدفع عند الاستلام · إنستاباي · اتصالات كاش',
    'wa.aria': 'تواصل على واتساب', 'wa.msg': 'أهلاً AR Brand، عندي استفسار.', 'wa.ask': n => `أهلاً AR Brand، عندي استفسار عن ${n}.`, 'top.aria': 'للأعلى',
    'pdp.back': 'رجوع', 'pdp.related': 'ممكن يعجبك كمان',
    'qv.aria': 'نظرة سريعة', 'qv.full': 'عرض كل التفاصيل',
    'opt.color': 'اللون', 'opt.size': 'المقاس', 'sizeguide': 'دليل المقاسات', 'add': 'أضف للسلة', 'ask': 'اسأل عن القطعة دي على واتساب', photo: n => `صورة ${n}`,
    'd.desc': 'الوصف', 'd.fabric': 'الخامة والقَصّة', 'd.care': 'العناية', 'd.ship': 'الشحن والاستبدال',
    'desc.hoodie': 'هودي تقيل بكاب واسع وأساور مطاط. قص وخياطة في مصر.',
    'spec.fabric': 'الخامة', 'spec.weight': 'الوزن', 'spec.fit': 'القَصّة',
    'spec.hoodie.fabric': 'فليس قطن مبطّن', 'spec.hoodie.fit': 'واسعة، أوفر سايز خفيف',
    care: ['غسيل بالغسالة بماء بارد وبالمقلوب', 'ممنوع المبيّض', 'تجفيف على حرارة منخفضة أو نشر', 'كي على حرارة منخفضة وبعيد عن الطباعة'],
    'd.shipText': () => `شحن مجاني فوق ${FREE_SHIPPING_OVER.toLocaleString('en-US')} جنيه. استبدال خلال ${EXCHANGE_DAYS} يوم للقطع غير المستخدمة.`,
    'hs.ex': 'يوم استبدال', 'hs.ship': 'جنيه للشحن المجاني',
    'rv.title': 'العملاء بيقولوا إيه', 'rv.count': (a, n) => `${a} من 5 · ${n} تقييمات`,
    'brand.title': 'ستايل AR', 'brand.subtitle': 'صور حقيقية من قطعنا.',
    'chat.title': 'محادثات واتساب حقيقية', 'chat.subtitle': 'كلام من عملائنا.', 'chat.alt': n => `محادثة واتساب رقم ${n}`,
    'pv.label': 'الخامة وهي بتتحرك',
    'stock.low': n => n === 1 ? 'باقي قطعة واحدة بس' : n === 2 ? 'باقي قطعتين بس' : `باقي ${n} قطع بس`,
    'b.fabric': 'فليس قطن', 'b.made': 'صناعة مصرية', 'b.exchange': () => `استبدال خلال ${EXCHANGE_DAYS} يوم`,
    'fs.link': 'اعرف مقاسك', 'fs.title': 'اعرف مقاسك', 'fs.intro': 'اكتب طولك ووزنك وهنقترح عليك المقاس المناسب للقَصّة الواسعة بتاعتنا.',
    'fs.height': 'الطول (سم)', 'fs.weight': 'الوزن (كجم)', 'fs.go': 'اقترح مقاسي', 'fs.bad': 'اكتب طول من 140 لـ 210 سم ووزن من 35 لـ 180 كجم.',
    'fs.result': s => `مقاسك: ${s}`, 'fs.note': 'ده اقتراح تقريبي. لو بين مقاسين، خد الأكبر لقَصّة أوسع أو الأصغر لقَصّة أضيق.', 'fs.use': s => `اختار مقاس ${s}`,
    'sg.title': 'دليل المقاسات', 'sg.intro': 'قياسات القطعة وهي مفرودة بالسنتيمتر. لو بين مقاسين، خد الأكبر لقَصّة أوسع.',
    'sg.size': 'المقاس', 'sg.chest': 'الصدر', 'sg.length': 'الطول', 'sg.sleeve': 'الكم', 'sg.hoodie': 'هوديز',
    'info.shipping': 'الشحن', 'info.shipping.p': () => `سعر الشحن حسب منطقة التوصيل. مجاني فوق ${FREE_SHIPPING_OVER.toLocaleString('en-US')} جنيه بعد الخصم.`,
    'info.exchange': 'سياسة الاستبدال', 'info.exchange.p': () => `ممكن تستبدل القطع غير المستخدمة وعليها التيكت خلال ${EXCHANGE_DAYS} يوم من الاستلام. ابعتلنا على واتساب ومعاك رقم الطلب.`,
    'info.contact': 'تواصل معنا', 'info.contact.p': 'أسرع طريقة تكلمنا بيها هي واتساب.',
    'ship.unavailable': 'التوصيل غير متاح مؤقتًا',
    'cart.title': 'سلتك', 'cart.checkout': 'إتمام الشراء', 'cart.emptyT': 'السلة فاضية', 'cart.emptyP': () => `هوديز بـ ${HOODIE_PRICES[1]} جنيه. 3 قطع بـ ${HOODIE_PRICES[3]} للقطعة.`, 'cart.start': 'ابدأ التسوّق',
    'sum.sub': 'المجموع', 'sum.ship': 'الشحن', 'sum.total': 'الإجمالي', 'sum.disc': 'توفير العرض', discPct: n => `الخصم (\u200E${n}%\u200E)`,
    free: 'مجاني', atCheckout: 'يتحدد عند الدفع', chooseGov: 'اختار منطقة التوصيل',
    'co.areaDefault': 'السعر الأساسي للمحافظة',
    remove: 'حذف', dec: 'تقليل', inc: 'زيادة', sizeWord: 'مقاس',
    tier: n => n === 0 ? `الهودي بـ ${HOODIE_PRICES[1]} جنيه. قطعتين بـ ${HOODIE_PRICES[2]} للقطعة و3 قطع بـ ${HOODIE_PRICES[3]}.` : n === 1 ? `ضيف هودي كمان والقطعة بـ ${HOODIE_PRICES[2]}.` : n === 2 ? `ضيف هودي كمان والقطعة بـ ${HOODIE_PRICES[3]}.` : `وصلت لأفضل سعر: ${HOODIE_PRICES[3]} للهودي.`,
    shipLeft: n => ` باقي ${n} على الشحن المجاني.`, shipFree: ' الشحن مجاني.',
    'co.title': 'إتمام الشراء', 'co.back': 'رجوع للسلة', 'co.details': 'بيانات التوصيل', 'co.name': 'الاسم بالكامل', 'co.phone': 'رقم الموبايل', 'co.gov': 'المحافظة / المنطقة', 'co.choose': 'اختار منطقة التوصيل…', 'co.address': 'العنوان بالتفصيل (الشارع والعمارة والمنطقة)', 'co.pay': 'طريقة الدفع', 'co.total': 'الإجمالي للدفع', 'co.place': 'تأكيد الطلب',
    'pay.cod': 'الدفع عند الاستلام', 'pay.insta': 'إنستاباي', 'pay.etisalat': 'اتصالات كاش',
    'pay.cod.info': 'ادفع للمندوب وقت استلام الطلب.',
    'pay.insta.info': 'الموقع لا يسجل الطلبات ولا ينفذ المدفوعات.',
    'pay.etisalat.info': 'الموقع لا يسجل الطلبات ولا ينفذ المدفوعات.',
    'co.disabled': 'الطلب أونلاين غير متاح',
    'co.disabledNotice': 'تسجيل الطلبات متوقف. بياناتك لن تُرسل أو تُحفظ من خلال هذا النموذج.',
    'err.name': 'اكتب اسمك بالكامل', 'err.phone': 'اكتب رقم موبايل مصري، مثال 01012345678', 'err.gov': 'اختار منطقة التوصيل', 'err.address': 'اكتب الشارع والعمارة والمنطقة',
    'search.title': 'ابحث في المتجر', 'search.ph': 'جرّب «هودي» أو «أسود»', 'search.popular': 'الأكثر طلباً', 'search.none': 'مفيش منتجات'
  }
};

/* ============ Text overrides from store-data.js (texts) ============ */
(function applyTextOverrides() {
  const num = n => Number(n).toLocaleString('en-US');
  const vars = {
    hoodie1: HOODIE_PRICES[1], hoodie2: HOODIE_PRICES[2], hoodie3: HOODIE_PRICES[3],
    freeShipping: num(FREE_SHIPPING_OVER), exchangeDays: EXCHANGE_DAYS
  };
  const fill = v => typeof v === 'string' ? v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : v;
  const texts = STORE_DATA.texts || {};
  ['en', 'ar'].forEach(code => {
    Object.entries(texts[code] || {}).forEach(([key, value]) => {
      I18N[code][key] = Array.isArray(value) ? value.map(fill) : fill(value);
    });
  });
})();

/* ============ Products ============ */
const PRODUCTS = Object.values(STORE_DATA.products).map(product => ({
  ...product,
  price: HOODIE_PRICES[1],
  ar: product.nameAr
}));
const STOCK = Object.fromEntries(PRODUCTS.map(product => [product.id, product.stock]));
const LOW_STOCK_AT = STORE_DATA.pricing.lowStockAt;
const REVIEWS = STORE_DATA.reviews;
const SIZES = STORE_DATA.sizes;
const TYPES = [...new Set(PRODUCTS.map(product => product.type))];

/* ============ State + helpers ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* blocked */ } } };
const html = document.documentElement;
const assetUrl = file => {
  if (!file) return '';
  file = String(file).trim().replace(/\\/g, '/');
  if (/^(?:[a-z]+:)?\/\//i.test(file) || file.startsWith('/')) return file;
  const basePath = STORE_DATA.assets.basePath || '';
  if (basePath && file.startsWith(basePath)) file = file.slice(basePath.length); // "image/x.jpg" written in the data file still works
  return basePath + file.split('/').map(part => encodeURIComponent(part).replace(/['()]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase())).join('/');
};
/* Logo follows the theme: black logo on the white site, white logo on the dark site.
   Over the home hero video (header not scrolled) it is always the white one. */
const LOGO = STORE_DATA.assets;
const logoFile = white => (white ? LOGO.logoWhite : LOGO.logoBlack) || LOGO.logo;
function paintLogos() {
  const dark = (document.documentElement.dataset.theme || localStorage.getItem('ar-theme')) === 'dark';
  const overHero = document.body.dataset.page === 'home' && !document.body.classList.contains('scrolled');
  $$('img[data-logo]').forEach(img => {
    const white = dark || (overHero && !!img.closest('.top'));
    const file = logoFile(white);
    if (!file) return img.remove();
    if (img.dataset.logoFile !== file) { img.dataset.logoFile = file; img.src = assetUrl(file); }
  });
}
paintLogos();
[LOGO.logoBlack, LOGO.logoWhite].forEach(f => { if (f) new Image().src = assetUrl(f); }); // preload both, no flash on switch
$$('[data-image]').forEach(img => {
  const file = STORE_DATA.assets.images[img.dataset.image];
  if (file) img.src = assetUrl(file);
  else img.remove();
});
$$('[data-n]').forEach(label => {
  const price = HOODIE_PRICES[Number(label.dataset.n)];
  if (price != null) label.textContent = price;
});

let lang = ls.get('ar-lang') || ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en');
let theme = ls.get('ar-theme') || 'light';
const t = (k, ...a) => { const v = I18N[lang][k] ?? I18N.en[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const fmt = n => n.toLocaleString('en-US') + ' ' + t('egp');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const byId = id => PRODUCTS.find(p => p.id === id);
const pname = p => (lang === 'ar' ? p.ar : p.name);
const cname = c => (lang === 'ar' ? c[2] : c[0]);
const typeLabel = () => t('nav.hoodies');
const lowStock = p => (STOCK[p.id] > 0 && STOCK[p.id] <= LOW_STOCK_AT ? STOCK[p.id] : 0);
const pct = p => (p.was ? Math.round(((p.was - p.price) / p.was) * 100) : 0);
const pageType = document.body.dataset.page || 'home';
const BEST_SELLER_IDS = new Set(PRODUCTS.map(product => product.id));
const pimg = (p, ci, n) => {
  const files = p.images[p.colors[ci][0]] || [];
  return assetUrl(files[n - 1] || files[0] || STORE_DATA.assets.images['mega-hoodie']);
};
const ICON_PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"></path></svg>';
const ICON_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"></path></svg>';

/* ============ Garment drawings (fallback when a photo is missing) ============ */
const accentFor = hex => {
  const n = parseInt(hex.slice(1), 16);
  const l = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return l > 150 ? '#0f0f12' : '#ffffff';
};
const FONT = 'Archivo, Arial, sans-serif';
const hoodieG = (c, a) => `
  <path d="M70 30 L48 38 L16 64 L6 152 L36 158 L44 106 L44 202 Q100 216 156 202 L156 106 L164 158 L194 152 L184 64 L152 38 L130 30Z" fill="${c}"/>
  <path d="M6 152 L36 158 L35 171 L5 165Z M194 152 L164 158 L165 171 L195 165Z M44 197 Q100 211 156 197 L156 209 Q100 223 44 209Z" fill="rgba(0,0,0,.28)"/>
  <path d="M60 152 L140 152 L148 188 L52 188Z" fill="rgba(0,0,0,.16)"/>
  <path d="M70 30 Q100 -6 130 30 Q120 56 100 60 Q80 56 70 30Z" fill="${c}"/>
  <path d="M70 30 Q100 -6 130 30 Q120 56 100 60 Q80 56 70 30Z" fill="rgba(0,0,0,.26)"/>
  <path d="M83 33 Q100 12 117 33 Q110 49 100 51 Q90 49 83 33Z" fill="rgba(0,0,0,.4)"/>
  <path d="M94 58 V94 M106 58 V94" stroke="${a}" stroke-width="3" stroke-linecap="round" fill="none"/>
  <text x="100" y="128" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="26" fill="${a}">AR</text>`;
function svgInner(type, hex) {
  const a = accentFor(hex);
  return hoodieG(hex, a);
}
const svgFor = (type, hex) => `<svg viewBox="0 0 200 230" aria-hidden="true">${svgInner(type, hex)}</svg>`;
$$('[data-art]').forEach(el => { el.innerHTML = svgInner(el.dataset.art, el.dataset.color); });

// a drawing underneath + photos on top; photos that don't exist remove themselves
const ERR = 'onerror="this.remove()"';
const layers = (p, ci, slots = [1, 2]) =>
  `<div class="layers"><div class="art-fb">${svgFor(p.type, p.colors[ci][1])}</div>` +
  slots.map(k => `<img class="i${k}" src="${pimg(p, ci, k)}" alt="${k === 1 ? esc(pname(p) + ' ' + cname(p.colors[ci])) : ''}" loading="lazy" ${ERR}>`).join('') + '</div>';
const thumbHTML = (p, ci) => `<div class="thumb">${layers(p, ci, [1])}</div>`;

/* ============ Logo fallback ============ */
$$('img[data-logo]').forEach(img => {
  const swap = () => { const b = document.createElement('b'); b.className = 'wordmark'; b.textContent = 'AR BRAND'; img.replaceWith(b); };
  if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener('error', swap, { once: true });
});

/* ============ Language + theme ============ */
function renderExtras() {
  // headline: last word in bold for a stronger look
  $$('.hl').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    if (!words[0]) return;
    el.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i);
      if (i === words.length - 1 && words.length > 1) { const em = document.createElement('em'); em.textContent = w; s.append(em); } else s.textContent = w;
      el.append(s, ' ');
    });
  });
  const stats = $('#heroStats');
  if (stats) stats.innerHTML = [['DROP 1', ''], [EXCHANGE_DAYS, 'hs.ex'], [FREE_SHIPPING_OVER.toLocaleString('en-US'), 'hs.ship']]
    .map(([n, k]) => `<div><b>${n}</b>${k ? `<span>${t(k)}</span>` : ''}</div>`).join('');
  const hs = $('#hoodieStairs'), num = n => n.toLocaleString('en-US');
  if (hs) hs.innerHTML = [1, 2, 3].map(n => `<div class="step"><span>${t('lad.n', n)}</span><b>${num(hoodieUnit(n))}</b><small>${t('egp')}${n > 1 ? ' ' + t('lad.each') : ''}</small></div>`).join('');
  const grid = $('#reviewGrid');
  if (grid) {
    const list = REVIEWS.filter(r => byId(r.product));
    $('#reviews').hidden = !list.length;
    const avg = list.length ? (list.reduce((s, r) => s + r.stars, 0) / list.length).toFixed(1) : 0;
    $('#rvSummary').textContent = list.length ? t('rv.count', avg, list.length) : '';
    grid.innerHTML = list.map(r => `<figure class="rv"><div class="stars" role="img" aria-label="${r.stars}/5">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div><blockquote>${esc(lang === 'ar' ? r.ar : r.en)}</blockquote><figcaption><b>${esc(r.name)}</b><span>${esc(r.city)} · ${pname(byId(r.product))}</span></figcaption></figure>`).join('');
  }
}
function applyI18n() {
  $$('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  $$('[data-i-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.iAria)));
  $$('[data-i-ph]').forEach(el => el.setAttribute('placeholder', t(el.dataset.iPh)));
  $$('[data-chat-index]').forEach(el => { el.alt = t('chat.alt', +el.dataset.chatIndex); });
  $$('[data-count]').forEach(el => { el.textContent = t('col.styles', PRODUCTS.filter(p => p.type === el.dataset.count).length); });
  $$('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  const msg = encodeURIComponent(t('wa.msg'));
  $('#waBtn').href = $('#waLink2').href = `https://wa.me/${WHATSAPP}?text=${msg}`;
  $('#igLink').href = `https://instagram.com/${INSTAGRAM}`;
  $('#ttLink').href = `https://www.tiktok.com/@${TIKTOK}`;
  $('#fbLink').href = FACEBOOK;
  fillStrip(); renderExtras();
  showAnn(0);
}
function setLang(l) {
  html.classList.add('switching'); setTimeout(() => html.classList.remove('switching'), 60);
  lang = l; ls.set('ar-lang', l);
  html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr';
  applyI18n(); renderPaymentHelp(); buildSelects(); buildGovs(); renderGrid(); renderCart(); renderSearch();
  setCartView(cartEl.dataset.view);
  if (view) { view.mode === 'pdp' ? (renderView(), renderRelated()) : renderView(); }
  closeSheet();
}
function setTheme(th) { theme = th; ls.set('ar-theme', th); html.dataset.theme = th; paintLogos(); }
$$('[data-lang]').forEach(button => button.addEventListener('click', () => setLang(button.dataset.lang)));
$('#themeBtn').addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark'));

/* ============ Announcement bar + strip ============ */
let annIndex = 0;
function showAnn(step) {
  const list = I18N[lang].ann;
  annIndex = (annIndex + step + list.length) % list.length;
  $('#annText').innerHTML = `<span>${list[annIndex]}</span>`;
}
$('#annPrev').addEventListener('click', () => showAnn(-1));
$('#annNext').addEventListener('click', () => showAnn(1));
setInterval(() => showAnn(1), 5000);

function fillStrip() {
  const once = I18N[lang].strip.map(w => `<span>${w}</span>`).join('');
  const stripEl = $('#strip'); if (!stripEl) return;
  stripEl.innerHTML = (once + once).repeat(2); // 4 copies, animation shifts by 50%
}

function loadBrandGallery() {
  const section = $('#brandGallery'), grid = $('#brandGrid');
  if (!section || !grid) return;
  // 1) photos listed in store-data.js (assets.brandGallery)  2) otherwise brand-1 ... brand-7 (jpg/jpeg/png/webp) inside the image folder
  const listed = (STORE_DATA.assets.brandGallery || []).map(x => typeof x === 'string' ? { file: x } : x).filter(x => x && x.file);
  const isVideo = file => /\.(mp4|webm|mov)$/i.test(file);
  const tryLoad = file => new Promise(done => {
    if (isVideo(file)) { const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => done(file); v.onerror = () => done(null); v.src = assetUrl(file); return; }
    const im = new Image(); im.onload = () => done(file); im.onerror = () => done(null); im.src = assetUrl(file);
  });
  const tryAny = async (base, meta) => { for (const ext of ['jpg', 'jpeg', 'png', 'webp']) { const f = await tryLoad(base + '.' + ext); if (f) return { ...meta, file: f }; } return null; };
  const jobs = listed.length ? listed.map(it => tryLoad(it.file).then(f => f && it)) : [1, 2, 3, 4, 5, 6, 7].map(n => tryAny('brand-' + n, {}));
  Promise.all(jobs).then(res => {
    const ok = res.filter(Boolean).slice(0, 7);
    if (!ok.length) {
      // no photos found: hidden for visitors; on your own computer (localhost / opened as a file) show guide tiles so you can see the section is installed
      const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
      if (!local) return;
      grid.innerHTML = [1, 2, 3, 4, 5].map(n => `<div class="brand-shot brand-empty"><span>brand-${n}.jpg<br><small>image/</small></span></div>`).join('');
      section.hidden = false;
      return;
    }
    grid.innerHTML = ok.map(it => { const src = assetUrl(it.file); if (isVideo(it.file)) return `<div class="brand-shot brand-video"><video src="${src}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(it[lang] || it.alt || 'AR Brand')}"></video></div>`; return `<a class="brand-shot" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(it[lang] || it.alt || 'AR Brand')}" loading="lazy"></a>`; }).join('');
    section.hidden = false;
    initBrandCarousel(grid);
  });
}

function initBrandCarousel(grid) {
  const items = [...grid.querySelectorAll('.brand-shot')];
  if (!items.length) return;
  const wrap = grid.parentElement, dotsBox = document.getElementById('brandDots');
  const prevBtn = wrap && wrap.querySelector('.brand-prev'), nextBtn = wrap && wrap.querySelector('.brand-next');
  let current = null;
  const goTo = el => { const g = grid.getBoundingClientRect(), b = el.getBoundingClientRect(); grid.scrollBy({ left: (b.left + b.width / 2) - (g.left + g.width / 2), behavior: 'smooth' }); };
  const dots = dotsBox ? items.map((el, i) => { const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Photo ' + (i + 1)); d.addEventListener('click', () => goTo(el)); dotsBox.appendChild(d); return d; }) : [];
  const step = dir => { // dir: -1 = left on screen, +1 = right on screen (works in RTL too)
    const cx = el => { const b = el.getBoundingClientRect(); return b.left + b.width / 2; };
    const here = cx(current || items[0]);
    const cand = items.filter(el => dir > 0 ? cx(el) > here + 4 : cx(el) < here - 4).sort((a, b) => Math.abs(cx(a) - here) - Math.abs(cx(b) - here))[0];
    if (cand) goTo(cand);
  };
  if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step(1));
  const paint = () => {
    const g = grid.getBoundingClientRect(), mid = g.left + g.width / 2;
    let best = null, bestD = Infinity;
    items.forEach(el => { const b = el.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bestD) { bestD = d; best = el; } });
    items.forEach(el => el.classList.toggle('is-center', el === best));
    dots.forEach((d, i) => d.classList.toggle('is-on', items[i] === best));
    current = best;
    if (prevBtn && nextBtn) {
      const cx = el => { const b = el.getBoundingClientRect(); return b.left + b.width / 2; };
      prevBtn.disabled = !items.some(el => cx(el) < cx(best) - 4);
      nextBtn.disabled = !items.some(el => cx(el) > cx(best) + 4);
    }
  };
  const centerOn = el => { const g = grid.getBoundingClientRect(), b = el.getBoundingClientRect(); grid.scrollLeft += (b.left + b.width / 2) - (g.left + g.width / 2); };
  let raf = 0;
  grid.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); }, { passive: true });
  window.addEventListener('resize', paint);
  centerOn(items[Math.floor((items.length - 1) / 2)]);
  paint();
  // mouse drag (touch screens already swipe natively)
  let down = false, moved = false, sx = 0, sl = 0;
  grid.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = grid.scrollLeft; });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 4) { moved = true; grid.classList.add('is-drag'); }
    if (moved) grid.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { down = false; grid.classList.remove('is-drag'); });
  grid.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  grid.addEventListener('dragstart', e => e.preventDefault());
}

function loadWhatsAppPhotos() {
  const section = $('#whatsappChats');
  const gallery = $('#chatGallery');
  if (!section || !gallery) return;

  const photos = (STORE_DATA.assets.customerChatPhotos || []).map(assetUrl);
  Promise.all(photos.map(src => fetch(src, { method: 'HEAD', cache: 'no-store' }).then(response => response.ok ? src : null)))
    .then(results => {
      const available = results.filter(Boolean);
      if (!available.length) return;
      gallery.innerHTML = available.map((src, i) => `<a class="chat-photo" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(t('chat.alt', i + 1))}" data-chat-index="${i + 1}" loading="lazy"></a>`).join('');
      section.hidden = false;
    })
    .catch(error => console.error('Unable to check WhatsApp gallery screenshots.', error));
}

/* ============ Hero: rotating headline, video ============ */
const slides = $$('.hs');
const progressButtons = $$('#heroProgress [data-hero-slide]');
let heroIdx = 0;
function showHeroSlide(index) {
  if (!slides.length) return;
  heroIdx = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('on', i === heroIdx));
  progressButtons.forEach((button, i) => {
    button.setAttribute('aria-current', String(i === heroIdx));
    button.style.setProperty('--slide-duration', `${HERO_ROTATE_MS}ms`);
  });
}
progressButtons.forEach(button => button.addEventListener('click', () => showHeroSlide(+button.dataset.heroSlide)));
if (slides.length > 1 && !reduceMotion) {
  // start rotating only once the intro curtain has lifted, so slide 1 gets its full time
  const startHero = () => setInterval(() => showHeroSlide(heroIdx + 1), HERO_ROTATE_MS);
  if (window.__introGo || !html.classList.contains('intro')) startHero();
  else document.addEventListener('introgo', startHero, { once: true });
}
showHeroSlide(heroIdx);
const heroVideo = $('#heroVideo');
const heroVideoFile = STORE_DATA.assets.heroVideos[pageType];
if (heroVideo && heroVideoFile) {
  heroVideo.src = assetUrl(heroVideoFile);
  heroVideo.poster = assetUrl(STORE_DATA.assets.images['mega-hoodie']);
  heroVideo.addEventListener('error', () => console.warn('Hero video failed to load (check the file name in store-data.js):', heroVideo.src), { once: true });
  heroVideo.load();
} else if (heroVideo) {
  heroVideo.remove();
}
if (heroVideo) {
  // keep the loop alive: restart if the video ends or stalls halfway (some browsers/files stop silently)
  const restart = () => { if (document.hidden || reduceMotion) return; const p = heroVideo.play(); if (p && p.catch) p.catch(() => {}); };
  heroVideo.addEventListener('ended', () => { heroVideo.currentTime = 0; restart(); });
  heroVideo.addEventListener('pause', () => { if (!heroVideo.ended) setTimeout(() => { if (heroVideo.paused && !document.hidden) restart(); }, 400); });
  let lastT = -1;
  setInterval(() => { // frozen for 3s while it should be playing -> jump back to the start
    if (document.hidden || reduceMotion || heroVideo.paused || heroVideo.readyState < 2) { lastT = -1; return; }
    if (heroVideo.currentTime === lastT) { heroVideo.currentTime = 0; restart(); }
    lastT = heroVideo.currentTime;
  }, 3000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) restart(); });
}
if (heroVideo && reduceMotion) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); }
if (heroVideo && !reduceMotion) {
  // first frame is already showing behind the curtain; playback starts once the curtain has lifted
  const startVideo = () => setTimeout(() => { const p = heroVideo.play(); if (p && p.catch) p.catch(() => {}); }, 900);
  if (window.__introGo || !html.classList.contains('intro')) startVideo();
  else document.addEventListener('introgo', startVideo, { once: true });
}

/* ============ Shop: filter, sort, grid ============ */
const grid = $('#grid');
const requestedType = new URLSearchParams(location.search).get('type');
const pageDefaultType = document.body.dataset.type;
const startType = TYPES.includes(requestedType) ? requestedType : (TYPES.includes(pageDefaultType) ? pageDefaultType : 'all');
let currentFilter = startType, colorFilter = 'all', sortBy = 'featured', wishlistMode = false;
let wishlist = [];
try { wishlist = JSON.parse(ls.get('ar-wishlist') || '[]').filter(id => byId(id)); } catch (e) { wishlist = []; }

function buildSelects() {
  const colors = [];
  PRODUCTS.forEach(p => p.colors.forEach(c => { if (!colors.find(x => x[0] === c[0])) colors.push(c); }));
  $('#colorSel').innerHTML = `<option value="all">${t('color.all')}</option>` + colors.map(c => `<option value="${c[0]}">${cname(c)}</option>`).join('');
  $('#sortSel').innerHTML = ['featured', 'low', 'high', 'disc'].map(k => `<option value="${k}">${t('sort.' + k)}</option>`).join('');
  $('#colorSel').value = colorFilter; $('#sortSel').value = sortBy;
}
function buildGovs() {
  const sel = $('#govSel'), cur = sel.value;
  sel.innerHTML = `<option value="">${t('co.choose')}</option>` + STORE_DATA.governorates
    .map(gov => {
      const name = lang === 'ar' ? gov.nameAr : gov.nameEn;
      const price = gov.available === false ? t('ship.unavailable') : fmt(gov.price);
      return `<option value="${gov.id}"${gov.available === false ? ' disabled' : ''}>${name} — ${price}</option>`;
    }).join('');
  sel.value = cur;
  buildDeliveryAreas();
}

function buildDeliveryAreas() {
  const wrap = $('#deliveryAreaWrap'), sel = $('#deliveryAreaSel');
  if (!wrap || !sel) return;
  const areas = SHIPPING_AREAS.filter(area => area.governorates.includes(govSel));
  wrap.hidden = areas.length === 0;
  if (!areas.some(area => area.id === deliveryAreaSel)) deliveryAreaSel = '';
  sel.innerHTML = `<option value="">${t('co.areaDefault')}</option>` + areas
    .map(area => `<option value="${area.id}">${lang === 'ar' ? area.nameAr : area.nameEn} — ${fmt(area.price)}</option>`)
    .join('');
  sel.value = deliveryAreaSel;
}

function cardHTML(p, ci = 0) {
  return `
  <article class="card" data-id="${p.id}" data-color="${ci}">
    <div class="card-art" data-open>
      <span class="off">${t('badge.' + p.type)}</span>
      ${layers(p, ci, [1, 2])}
      ${lowStock(p) ? `<span class="stock">${t('stock.low', lowStock(p))}</span>` : ''}
      <button class="heart" data-wish type="button" aria-label="${t('wishlist.toggle')}" aria-pressed="${wishlist.includes(p.id)}">${ICON_HEART}</button>
      <button class="qv" data-qv aria-label="${t('qv.aria')}">${ICON_PLUS}</button>
    </div>
    <div class="card-body">
      <h3 data-open>${pname(p)}<small>${typeLabel(p.type)}</small></h3>
      <div class="price"><b>${fmt(p.price)}</b>${p.was ? `<del>${fmt(p.was)}</del>` : ''}</div>
      <div class="swatches" aria-label="${t('opt.color')}">
        <span class="sw" style="--sw:${p.colors[ci][1]}" aria-hidden="true"></span>
        <small>${cname(p.colors[ci])}</small>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  let list = PRODUCTS.filter(p =>
    (wishlistMode ? wishlist.includes(p.id) : pageType === 'products' || BEST_SELLER_IDS.has(p.id)) &&
    (currentFilter === 'all' || p.type === currentFilter));
  let variants = list.flatMap(p => p.colors.map((color, colorIndex) => ({ p, color, colorIndex })))
    .filter(({ color }) => colorFilter === 'all' || color[0] === colorFilter);
  if (sortBy === 'low') variants = [...variants].sort((a, b) => a.p.price - b.p.price);
  if (sortBy === 'high') variants = [...variants].sort((a, b) => b.p.price - a.p.price);
  if (sortBy === 'disc') variants = [...variants].sort((a, b) => pct(b.p) - pct(a.p));
  grid.innerHTML = variants.map(({ p, colorIndex }) => cardHTML(p, colorIndex)).join('');
  $('#count').textContent = t('count', variants.length);
  $('#noResults').hidden = variants.length > 0;
  $('#shopTitle').textContent = wishlistMode ? t('wishlist.title') : pageType === 'products' ? (pageDefaultType === 'hoodie' ? t('nav.hoodies') : t('shop.all')) : t('shop.title');
  $('.shop-all').hidden = pageType !== 'home' || wishlistMode;
  $('#bottomWishlist').setAttribute('aria-pressed', String(wishlistMode));
  $$('.tab').forEach(tb => tb.setAttribute('aria-selected', String(tb.dataset.tab === currentFilter)));
}
function setFilter(type, scroll = true) {
  wishlistMode = false; currentFilter = type; renderGrid();
  if (scroll) $('#shop').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}
$$('.tab').forEach(tb => tb.addEventListener('click', () => setFilter(tb.dataset.tab, false)));
$('#colorSel').addEventListener('change', e => { colorFilter = e.target.value; renderGrid(); });
$('#sortSel').addEventListener('change', e => { sortBy = e.target.value; renderGrid(); });
$('#resetFilters').addEventListener('click', () => { currentFilter = 'all'; colorFilter = 'all'; sortBy = 'featured'; buildSelects(); renderGrid(); });

document.addEventListener('click', e => {
  const link = e.target.closest('[data-filter]');
  if (!link) return;
  const destination = new URL(link.href, location.href);
  if (destination.pathname !== location.pathname || destination.search !== location.search) return;
  e.preventDefault();
  setMenu(false); hidePDP();
  setFilter(link.dataset.filter);
});

// crossfade between colours instead of a hard swap
function swapLayers(card, p, k) {
  const art = $('.card-art', card);
  $$('.layers', art).slice(0, -1).forEach(el => el.remove());
  const old = $$('.layers', art).pop();
  const tmp = document.createElement('div'); tmp.innerHTML = layers(p, k);
  const fresh = tmp.firstElementChild;
  if (reduceMotion || !old) { if (old) old.replaceWith(fresh); return; }
  fresh.classList.add('swap-in');
  old.after(fresh);
  setTimeout(() => { old.remove(); fresh.classList.remove('swap-in'); }, 480);
}
// card clicks (shop grid + related products)
function onCardClick(e) {
  const card = e.target.closest('.card');
  if (!card) return;
  const p = byId(card.dataset.id);
  if (e.target.closest('[data-wish]')) {
    wishlist = wishlist.includes(p.id) ? wishlist.filter(id => id !== p.id) : [...wishlist, p.id];
    ls.set('ar-wishlist', JSON.stringify(wishlist));
    renderGrid();
    if (view && view.mode === 'pdp') renderRelated();
    return;
  }
  const sw = e.target.closest('[data-sw]');
  if (sw) {
    const k = +sw.dataset.sw;
    card.dataset.color = k;
    swapLayers(card, p, k);
    $$('.sw', card).forEach(b => b.setAttribute('aria-pressed', String(b === sw)));
    return;
  }
  if (e.target.closest('[data-qv]')) { openQV(p.id, +card.dataset.color); return; }
  if (e.target.closest('[data-open]')) openPDP(p.id, +card.dataset.color);
}
grid.addEventListener('click', onCardClick);
$('#pdpRelated').addEventListener('click', onCardClick);

/* ============ Product view (product page + quick view) ============ */
const pdp = $('#pdp'), qv = $('#qv'), sheet = $('#sheet');
let view = null;       // { p, c, s, slot, mode: 'pdp' | 'qv' }
let pendingColor = 0;

const pvideo = p => {
  const file = STORE_DATA.assets.productVideos[p.id] || STORE_DATA.assets.productVideos[p.type];
  if (!file) return '';
  return `<div class="p-video-wrap" hidden><span>${t('pv.label')}</span><video class="p-video" autoplay muted loop playsinline preload="metadata" onloadeddata="this.closest('.p-video-wrap').hidden=false"><source src="${esc(assetUrl(file))}" type="video/mp4"></video></div>`;
};
const ERR_THUMB = `onerror="this.closest('button').remove()"`;
function offerLines() {
  return [1, 2, 3].map(n => t('o.hn', n, hoodieUnit(n)));
}
function viewHTML(v) {
  const p = v.p, col = p.colors[v.c], full = v.mode === 'pdp', sp = p.specs;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t('wa.ask', pname(p)))}`;
  const thumbCount = Math.min(3, Math.max(1, (p.images[col[0]] || []).length));
  const thumbs = Array.from({ length: thumbCount }, (_, i) => i + 1).map(k => `<button class="th${k === v.slot ? ' on' : ''}" data-slot="${k}" aria-label="${t('photo', k)}"><div class="art-fb">${k === 1 ? svgFor(p.type, col[1]) : ''}</div><img src="${pimg(p, v.c, k)}" alt="" ${k === 1 ? ERR : ERR_THUMB}></button>`).join('');
  const details = full ? `
    <div class="acc">
      <details open><summary>${t('d.desc')}</summary><p>${p.description[lang] || p.description.en}</p></details>
      <details><summary>${t('d.fabric')}</summary>
        <dl class="specs"><div><dt>${t('spec.fabric')}</dt><dd>${sp.fabric[lang] || sp.fabric.en}</dd></div><div><dt>${t('spec.weight')}</dt><dd>${sp.gsm} GSM</dd></div><div><dt>${t('spec.fit')}</dt><dd>${sp.fit[lang] || sp.fit.en}</dd></div></dl></details>
      <details><summary>${t('d.care')}</summary><ul>${I18N[lang].care.map(c => `<li>${c}</li>`).join('')}</ul></details>
      <details><summary>${t('d.ship')}</summary><p>${t('d.shipText')}</p></details>
    </div>` : `<button class="link full" data-full>${t('qv.full')}</button>`;
  return `
  <div class="gal">
    <div class="thumbs">${thumbs}</div>
    <div class="main-img"><div class="art-fb">${svgFor(p.type, col[1])}</div><img src="${pimg(p, v.c, v.slot)}" alt="${esc(pname(p) + ' ' + cname(col))}" ${ERR}></div>
  </div>
  <div class="info">
    <h2 class="p-title">${pname(p)}</h2>
    <p class="p-sub">${typeLabel(p.type)}</p>
    <div class="price big"><b>${fmt(p.price)}</b>${p.was ? `<del>${fmt(p.was)}</del>` : ''}<span class="off inline">${t('badge.' + p.type)}</span></div>
    <ul class="offers">${offerLines(p).map(l => `<li>${l}</li>`).join('')}</ul>
    <div class="opt"><div class="lab"><span>${t('opt.color')}: <b>${cname(col)}</b></span></div>
      <div class="swatches lg">${p.colors.map((c, k) => `<button class="sw" data-vsw="${k}" style="--sw:${c[1]}" aria-label="${cname(c)}" aria-pressed="${k === v.c}"></button>`).join('')}</div></div>
    <div class="opt"><div class="lab"><span>${t('opt.size')}: <b>${v.s}</b></span><span class="lab-links"><button class="link" data-fs>${t('fs.link')}</button><button class="link" data-sg>${t('sizeguide')}</button></span></div>
      <div class="sizes">${SIZES.map(s => `<button class="sz" data-sz="${s}" aria-pressed="${s === v.s}">${s}</button>`).join('')}</div>
      ${lowStock(p) ? `<p class="stock-note">${t('stock.low', lowStock(p))}</p>` : ''}</div>
    <button class="btn solid wide" data-add>${t('add')}</button>
    <ul class="badges"><li>${t('b.fabric')}</li><li>${t('b.made')}</li><li>${t('b.exchange')}</li></ul>
    ${full ? pvideo(p) : ''}
    ${full ? `<a class="wa-link" href="${wa}" target="_blank" rel="noopener">${t('ask')}</a>` : ''}
    ${details}
  </div>`;
}
function renderView() {
  const box = view.mode === 'pdp' ? $('#pdpTop') : $('#qvBody');
  box.innerHTML = viewHTML(view);
}
function renderRelated() {
  const p = view.p;
  const list = PRODUCTS.filter(x => x.id !== p.id).sort((a, b) => (b.type === p.type) - (a.type === p.type)).slice(0, 4);
  $('#pdpRelated').innerHTML = list.map(x => cardHTML(x)).join('');
}
function onViewClick(e) {
  if (!view) return;
  const q = s => e.target.closest(s);
  let el;
  if ((el = q('[data-vsw]'))) { view.c = +el.dataset.vsw; view.slot = 1; renderView(); return; }
  if ((el = q('[data-sz]'))) { view.s = el.dataset.sz; renderView(); return; }
  if ((el = q('[data-slot]'))) { view.slot = +el.dataset.slot; renderView(); return; }
  if (q('[data-fs]')) { openSizeFinder(); return; }
  if (q('[data-sg]')) { openSizeGuide(view.p.type); return; }
  if (q('[data-full]')) { const { p, c } = view; closeQV(); openPDP(p.id, c); return; }
  if (q('[data-add]')) { addToCart(view.p.id, view.c, view.s); if (view.mode === 'qv') closeQV(); setCart(true); }
}
pdp.addEventListener('click', e => {
  if (e.target.closest('[data-back]')) { closePDP(); return; }
  if (e.target.closest('[data-cart-open]')) { setCart(true); return; }
  if (e.target.closest('.card')) return; // related cards handled separately
  onViewClick(e);
});
qv.addEventListener('click', e => { if (e.target === qv || e.target.closest('[data-modal-close]')) { closeQV(); return; } onViewClick(e); });

function showPDP(id, c = 0) {
  const p = byId(id);
  if (!p) return;
  view = { p, c, s: SIZES[0], slot: 1, mode: 'pdp' };
  renderView(); renderRelated();
  pdp.scrollTop = 0;
  pdp.classList.add('open'); pdp.setAttribute('aria-hidden', 'false');
  syncLock();
}
function hidePDP() {
  if (!pdp.classList.contains('open')) return;
  pdp.classList.remove('open'); pdp.setAttribute('aria-hidden', 'true');
  if (view && view.mode === 'pdp') view = null;
  syncLock();
}
function openPDP(id, c = 0) {
  closeQV(); setSearch(false);
  pendingColor = c;
  if (location.hash === '#p-' + id) showPDP(id, c); else location.hash = 'p-' + id;
}
function closePDP() {
  if (location.hash.startsWith('#p-')) history.replaceState(null, '', location.pathname + location.search);
  hidePDP();
}
function route() {
  const h = location.hash;
  if (h.startsWith('#p-')) { showPDP(h.slice(3), pendingColor); pendingColor = 0; } else hidePDP();
}
window.addEventListener('hashchange', route);

function openQV(id, c = 0) {
  view = { p: byId(id), c, s: SIZES[0], slot: 1, mode: 'qv' };
  renderView();
  qv.classList.add('open'); qv.setAttribute('aria-hidden', 'false'); syncLock();
}
function closeQV() {
  if (!qv.classList.contains('open')) return;
  qv.classList.remove('open'); qv.setAttribute('aria-hidden', 'true');
  if (view && view.mode === 'qv') view = null;
  syncLock();
}

/* ============ Size guide + info sheets ============ */
function openSheet(content) {
  $('#sheetBody').innerHTML = content;
  sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); syncLock();
}
function closeSheet() {
  if (!sheet.classList.contains('open')) return;
  sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); syncLock();
}
function openSizeGuide(type = 'all') {
  const types = type === 'all' ? ['hoodie'] : [type];
  const tables = types.map(ty => {
    const g = SIZE_GUIDE[ty];
    return `${types.length > 1 ? `<h4>${t('sg.' + ty)}</h4>` : ''}<div class="tbl"><table><thead><tr><th>${t('sg.size')}</th>${g.cols.map(c => `<th>${t('sg.' + c)}</th>`).join('')}</tr></thead><tbody>${SIZES.map(s => `<tr><th>${s}</th>${g.rows[s].map(n => `<td>${n}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }).join('');
  openSheet(`<h3>${t('sg.title')}</h3><p class="muted">${t('sg.intro')}</p>${tables}`);
}
function openInfo(key) {
  let body = `<p class="muted">${t('info.' + key + '.p')}</p>`;
  if (key === 'shipping') {
    const zones = STORE_DATA.governorates
      .map(gov => `<tr><th>${lang === 'ar' ? gov.nameAr : gov.nameEn}</th><td>${gov.available === false ? t('ship.unavailable') : fmt(gov.price)}</td></tr>`)
      .join('');
    const areas = SHIPPING_AREAS
      .map(area => `<tr><th>${lang === 'ar' ? area.nameAr : area.nameEn}</th><td>${fmt(area.price)}</td></tr>`)
      .join('');
    body += `<div class="tbl"><table><tbody>${zones}${areas}</tbody></table></div>`;
  }
  if (key === 'contact') body += `<p><a class="wa-link" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a> · <a class="wa-link" href="https://instagram.com/${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></p>`;
  openSheet(`<h3>${t('info.' + key)}</h3>${body}`);
}
function openOffers() {
  const hood = [1, 2, 3].map(n => `<li>${t('o.hn', n, hoodieUnit(n))}</li>`).join('');
  openSheet(`<h3>${t('pop.title')}</h3><ul class="offers">${hood}</ul><button class="btn solid wide" type="button" data-modal-close>${t('pop.cta')}</button>`);
}
function openAccount() {
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t('account.wa'))}`;
  openSheet(`<h3>${t('account.title')}</h3><p class="muted">${t('account.message')}</p><p><a class="wa-link" href="${wa}" target="_blank" rel="noopener">${t('account.contact')}</a></p>`);
}
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-modal-close]')) closeSheet(); });
document.addEventListener('click', e => {
  const info = e.target.closest('[data-info]');
  if (info) openInfo(info.dataset.info);
  else if (e.target.closest('[data-sizeguide]')) openSizeGuide('all');
});

/* ============ Cart ============ */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('ar-cart') || '[]'); } catch (e) { cart = []; }
cart = cart.filter(l => {
  const product = byId(l.id);
  if (!product) return false;
  return Number.isInteger(l.c) && l.c >= 0 && l.c < product.colors.length;
});
const save = () => ls.set('ar-cart', JSON.stringify(cart));
let govSel = '';
let deliveryAreaSel = '';

function addToCart(id, colorIdx, size) {
  const found = cart.find(l => l.id === id && l.c === colorIdx && l.s === size);
  if (found) found.q += 1; else cart.push({ id, c: colorIdx, s: size, q: 1 });
  renderCart();
  const badge = $('#cartCount');
  badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
}

// Hoodie price drops with quantity: 1 / 2 / 3+ hoodies in the cart (see pricing.hoodiePrices).
function priceCart() {
  const h = cart.reduce((n, l) => n + l.q, 0);
  return { h, lines: cart.map(l => hoodieUnit(h) * l.q) };
}

function totals() {
  const pc = priceCart();
  let count = 0, sub = 0;
  cart.forEach(l => { count += l.q; sub += byId(l.id).price * l.q; });
  const after = pc.lines.reduce((s, x) => s + x, 0);
  const disc = Math.max(0, sub - after);
  const free = count > 0 && after >= FREE_SHIPPING_OVER;
  const fee = govSel
    ? SHIPPING_AREAS.find(area => area.id === deliveryAreaSel && area.governorates.includes(govSel))?.price ?? SHIPPING[govSel]?.price ?? null
    : null;
  const ship = count === 0 || free ? 0 : (fee ?? 0);
  return { count, sub, disc, after, free, fee, ship, total: after + ship, h: pc.h, lines: pc.lines };
}

function renderCart() {
  const tt = totals();
  const lines = $('#lines');
  $('#cartCount').textContent = tt.count;
  $('#bottomCartCount').textContent = tt.count;

  if (!cart.length) {
    lines.innerHTML = `<div class="empty"><h3>${t('cart.emptyT')}</h3><p>${t('cart.emptyP')}</p><button class="btn solid" data-close>${t('cart.start')}</button></div>`;
  } else {
    lines.innerHTML = cart.map((l, i) => {
      const p = byId(l.id), c = p.colors[l.c];
      return `<div class="line-item">
        ${thumbHTML(p, l.c)}
        <div class="li-main"><h4>${pname(p)}</h4><small>${cname(c)} · ${t('sizeWord')} ${l.s}</small>
          <div class="qty"><button data-q="-1" data-i="${i}" aria-label="${t('dec')}">−</button><span>${l.q}</span><button data-q="1" data-i="${i}" aria-label="${t('inc')}">+</button></div>
        </div>
        <div class="li-side"><span>${fmt(tt.lines[i])}</span><button class="rm" data-rm="${i}">${t('remove')}</button></div>
      </div>`;
    }).join('');
  }

  $('#barFill').style.width = [0, 33.3, 66.6, 100][Math.min(tt.h, 3)] + '%';
  $$('.bar b').forEach(b => b.classList.toggle('on', tt.h >= +b.dataset.n));
  let msg = t('tier', Math.min(tt.h, 3));
  if (tt.count && !tt.free) msg += t('shipLeft', fmt(FREE_SHIPPING_OVER - tt.after));
  if (tt.count && tt.free) msg += t('shipFree');
  $('#tierMsg').textContent = msg;

  const discLabel = t('sum.disc');
  const shipText = tt.count === 0 ? '—' : tt.free ? t('free') : tt.fee == null ? t('atCheckout') : fmt(tt.fee);
  $('#sSub').textContent = $('#coSub').textContent = fmt(tt.sub);
  $('#sDiscLabel').textContent = $('#coDiscLabel').textContent = discLabel;
  $('#sDisc').textContent = $('#coDisc').textContent = tt.disc ? '−' + fmt(tt.disc) : '—';
  $('#sShip').textContent = shipText;
  $('#coShip').textContent = tt.free ? t('free') : tt.fee == null ? t('chooseGov') : fmt(tt.fee);
  $('#sTotal').textContent = fmt(tt.total);
  $('#coTotal').textContent = fmt(tt.total);
  $('#coDiscRow').style.display = tt.disc ? '' : 'none';
  $('#cartFoot').style.display = cart.length ? '' : 'none';
  save();
}

$('#lines').addEventListener('click', e => {
  const q = e.target.closest('[data-q]');
  if (q) {
    const l = cart[+q.dataset.i];
    l.q += +q.dataset.q;
    if (l.q < 1) cart.splice(+q.dataset.i, 1);
    renderCart(); return;
  }
  const rm = e.target.closest('[data-rm]');
  if (rm) { cart.splice(+rm.dataset.rm, 1); renderCart(); }
});

/* ============ Drawers, overlay, search, scroll lock ============ */
const cartEl = $('#cart'), menuEl = $('#menu'), overlay = $('#overlay'), searchPanel = $('#searchPanel');
const desktopNav = $('.nav'), megaMenu = $('#megaMenu');
let megaTimer;

function closeMegaMenu() {
  if (!megaMenu) return;
  megaMenu.classList.remove('open');
  megaMenu.setAttribute('aria-hidden', 'true');
}
function openMegaMenu(filter) {
  if (!megaMenu || !filter || !megaMenu.querySelector(`[data-filter="${filter}"]`)) {
    closeMegaMenu();
    return;
  }
  window.clearTimeout(megaTimer);
  megaMenu.classList.add('open');
  megaMenu.setAttribute('aria-hidden', 'false');
}
function scheduleMegaClose() {
  window.clearTimeout(megaTimer);
  megaTimer = window.setTimeout(closeMegaMenu, 140);
}
if (desktopNav && megaMenu) {
  desktopNav.querySelectorAll('a').forEach(link => {
    const show = () => openMegaMenu(link.dataset.filter);
    link.addEventListener('pointerenter', show);
    link.addEventListener('focus', show);
  });
  desktopNav.addEventListener('pointerleave', scheduleMegaClose);
  megaMenu.addEventListener('pointerenter', () => window.clearTimeout(megaTimer));
  megaMenu.addEventListener('pointerleave', scheduleMegaClose);
  megaMenu.addEventListener('focusout', event => {
    if (!megaMenu.contains(event.relatedTarget) && !desktopNav.contains(event.relatedTarget)) scheduleMegaClose();
  });
}

function syncLock() {
  const side = cartEl.classList.contains('open') || menuEl.classList.contains('open');
  overlay.classList.toggle('open', side);
  const any = side || [pdp, qv, sheet].some(el => el.classList.contains('open'));
  document.body.classList.toggle('lock', any);
}
function setCartView(v) {
  cartEl.dataset.view = v;
  $('#cartTitle').textContent = t('cart.title');
}
function setCart(open) {
  cartEl.classList.toggle('open', open);
  cartEl.setAttribute('aria-hidden', String(!open));
  if (open) { setSearch(false); setMenu(false); setCartView('cart'); renderCart(); setTimeout(() => $('.x', cartEl).focus(), 400); }
  syncLock();
}
function setMenu(open) {
  if (open) closeMegaMenu();
  menuEl.classList.toggle('open', open);
  menuEl.setAttribute('aria-hidden', String(!open));
  syncLock();
}
function setSearch(open) {
  searchPanel.classList.toggle('open', open);
  if (open) { renderSearch(); setTimeout(() => $('#searchInput').focus(), 300); }
}

$('#cartBtn').addEventListener('click', () => setCart(true));
$('#bottomWishlist').addEventListener('click', () => {
  wishlistMode = !wishlistMode;
  currentFilter = 'all'; colorFilter = 'all'; buildSelects(); renderGrid();
  $('#shop').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
});
$('#bottomCart').addEventListener('click', () => setCart(true));
$('#bottomAccount').addEventListener('click', openAccount);
$('#menuBtn').addEventListener('click', () => setMenu(true));
$('#searchBtn').addEventListener('click', () => setSearch(true));
$('#searchClose').addEventListener('click', () => setSearch(false));
overlay.addEventListener('click', () => { setCart(false); setMenu(false); });
document.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) {
    setCart(false); setMenu(false);
    if (e.target.closest('.empty') || e.target.closest('.done')) { hidePDP(); closePDPHash(); $('#shop').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
  }
});
function closePDPHash() { if (location.hash.startsWith('#p-')) history.replaceState(null, '', location.pathname + location.search); }
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (megaMenu && megaMenu.classList.contains('open')) closeMegaMenu();
  else if (sheet.classList.contains('open')) closeSheet();
  else if (qv.classList.contains('open')) closeQV();
  else if (searchPanel.classList.contains('open')) setSearch(false);
  else if (cartEl.classList.contains('open') || menuEl.classList.contains('open')) { setCart(false); setMenu(false); }
  else if (pdp.classList.contains('open')) closePDP();
});

// search with product thumbnails
function renderSearch() {
  const q = $('#searchInput').value.trim().toLowerCase();
  const hay = p => [p.name, p.ar, p.type, typeLabel(p.type), ...p.colors.map(c => c[0] + ' ' + c[2])].join(' ').toLowerCase();
  const list = q ? PRODUCTS.filter(p => hay(p).includes(q)) : PRODUCTS.slice(0, 4);
  $('#searchResults').innerHTML = (q ? '' : `<p class="sr-h">${t('search.popular')}</p>`) + (list.length
    ? list.map(p => `<button class="sr-item" data-go="${p.id}">${thumbHTML(p, 0)}<span class="sr-t"><b>${pname(p)}</b><small>${typeLabel(p.type)}</small></span><span class="sr-p">${fmt(p.price)}</span></button>`).join('')
    : `<p class="sr-h">${t('search.none')}</p>`);
}
$('#searchInput').addEventListener('input', renderSearch);
$('#searchResults').addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) { setSearch(false); openPDP(b.dataset.go); }
});

/* ============ Checkout ============ */
function renderPaymentHelp() {
  const paymentMethod = $('#orderForm').elements.pay.value;
  const key = paymentMethod === 'cod' ? 'pay.cod.info' : paymentMethod === 'instapay' ? 'pay.insta.info' : 'pay.etisalat.info';
  $('#paymentHelp').textContent = t(key);
}
$$('input[name="pay"]').forEach(input => input.addEventListener('change', renderPaymentHelp));
$('#toCheckout').addEventListener('click', () => {
  if (cart.length) window.location.href = '/checkout.html';
});
$('#backToCart').addEventListener('click', () => setCartView('cart'));
$('#govSel').addEventListener('change', e => {
  govSel = e.target.value;
  deliveryAreaSel = '';
  buildDeliveryAreas();
  renderCart();
});
$('#deliveryAreaSel').addEventListener('change', e => {
  deliveryAreaSel = e.target.value;
  renderCart();
});

$('#orderForm').addEventListener('submit', event => event.preventDefault());

/* ============ Scroll behaviour: header, back to top ============ */
const toTop = $('#toTop');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  document.body.classList.toggle('scrolled', y > 40);
  paintLogos();
  if (y > 40) closeMegaMenu();
  toTop.classList.toggle('show', y > 700);
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
const recommendSize = (h, w) => {
  let i = w <= 80 ? 0 : w <= 95 ? 1 : 2; // L / XL / 2XL
  if (h >= 185) i += 1; else if (h < 165) i -= 1;
  return SIZES[Math.min(SIZES.length - 1, Math.max(0, i))];
};
function openSizeFinder() {
  openSheet(`<h3>${t('fs.title')}</h3><p class="muted">${t('fs.intro')}</p>
    <div class="fs">
      <label><span>${t('fs.height')}</span><input id="fsH" type="number" inputmode="numeric" min="140" max="210" placeholder="175"></label>
      <label><span>${t('fs.weight')}</span><input id="fsW" type="number" inputmode="numeric" min="35" max="180" placeholder="72"></label>
    </div>
    <button class="btn solid wide" data-fs-go type="button">${t('fs.go')}</button>
    <div class="fs-result" id="fsResult" aria-live="polite"></div>`);
  setTimeout(() => { const f = $('#fsH'); if (f) f.focus(); }, 60);
}
function calcSize() {
  const h = +$('#fsH').value, w = +$('#fsW').value, out = $('#fsResult');
  if (!(h >= 140 && h <= 210 && w >= 35 && w <= 180)) { out.innerHTML = `<p class="bad">${t('fs.bad')}</p>`; return; }
  const s = recommendSize(h, w);
  out.innerHTML = `<b class="fs-size">${t('fs.result', s)}</b><p class="muted">${t('fs.note')}</p>` +
    (view ? `<button class="btn solid wide" data-fs-use="${s}" type="button">${t('fs.use', s)}</button>` : '');
}
sheet.addEventListener('click', e => {
  if (e.target.closest('[data-fs-go]')) { calcSize(); return; }
  const use = e.target.closest('[data-fs-use]');
  if (use && view) { view.s = use.dataset.fsUse; renderView(); closeSheet(); }
});
sheet.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('.fs')) { e.preventDefault(); calcSize(); } });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

/* ============ Motion extras: scroll bar, spotlight, tilt ============ */
(() => {
  if (reduceMotion) return;
  const bar = document.createElement('i'); bar.className = 'scroll-bar'; document.body.append(bar);
  const fx = $('.bg-fx');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let ticking = false;
  const onScrollFx = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScrollFx); } }, { passive: true });
  onScrollFx();

  if (fine) {
    let spot = false, mx = 0, my = 0;
    document.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (fx && !spot) { spot = true; requestAnimationFrame(() => { spot = false; fx.style.setProperty('--mx', mx + 'px'); fx.style.setProperty('--my', my + 'px'); }); }
      const art = e.target.closest && e.target.closest('.card-art');
      if (!art) return;
      const r = art.getBoundingClientRect();
      art.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 7).toFixed(2) + 'deg');
      art.style.setProperty('--rx', ((-((e.clientY - r.top) / r.height - .5)) * 7).toFixed(2) + 'deg');
    });
    document.addEventListener('pointerout', e => {
      const art = e.target.closest && e.target.closest('.card-art');
      if (art && !art.contains(e.relatedTarget)) { art.style.removeProperty('--rx'); art.style.removeProperty('--ry'); }
    });
  }

})();

/* ============ Hero parallax ============ */
(() => {
  const heroEl = $('#hero');
  if (!heroEl || reduceMotion) return;
  let ticking = false;
  const move = () => {
    ticking = false;
    const y = window.scrollY, hh = heroEl.offsetHeight;
    if (y > hh) return;
    heroEl.style.setProperty('--py', Math.min(y * 0.18, hh * 0.12) + 'px');
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
})();

/* ============ Start ============ */
html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr'; html.dataset.theme = theme;
applyI18n(); renderPaymentHelp(); loadBrandGallery(); loadWhatsAppPhotos(); buildSelects(); buildGovs(); renderGrid(); renderCart(); setCartView('cart'); onScroll(); route();

document.body.classList.add('motion-ready');
const revealItems = $$('#brandGallery, #collections, #shop, .features, #ladder, #reviews, #whatsappChats');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach(item => item.classList.add('reveal', 'is-visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach(item => {
    item.classList.add('reveal');
    revealObserver.observe(item);
  });
}

// The intro curtain is handled by the small inline script at the top of each HTML page.

// Offers pop-up: shown once per visit, right after the intro curtain lifts
(() => {
  try { if (sessionStorage.getItem('ar-offers')) return; sessionStorage.setItem('ar-offers', '1'); } catch (e) { /* storage blocked: show anyway */ }
  const go = () => setTimeout(openOffers, 900);
  if (window.__introGo || !html.classList.contains('intro')) go(); else document.addEventListener('introgo', go, { once: true });
})();

/* ============ Live stock from the server (falls back to store-data.js numbers) ============ */
fetch('/api/stock', { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : null))
  .then(data => {
    if (!data) return;
    Object.keys(data).forEach(id => { if (id in STOCK) STOCK[id] = data[id]; });
    try { renderGrid(); if (view) renderView(); } catch (e) { /* page without a grid */ }
  })
  .catch(() => {});