/* ==========================================================================
   AR Brand: ملف البيانات الرئيسي (كل حاجة في الموقع بتتغير من هنا)
   --------------------------------------------------------------------------
   site         إعدادات عامة (سرعة تغيير شعار الواجهة)
   texts        كل نصوص الموقع (الشريط العلوي، الواجهة، المميزات، الفوتر...)
   brand        روابط السوشيال
   pricing      الأسعار والعروض وحد الشحن المجاني وأيام الاستبدال
   products     المنتجات: الاسم والألوان والصور والوصف والمخزون
   reviews      آراء العملاء
   governorates / deliveryAreas   أسعار الشحن
   paymentInfo  أرقام الدفع والواتساب
   assets       اللوجو وصور الأقسام وفيديو الواجهة وفيديوهات المنتجات
   ملحوظة مهمة عن الصور والفيديوهات:
   - حط الملفات جوه  public/image/  واكتب اسم الملف بس (من غير image/ قبله).
     لو كتبت image/ في الأول مش مشكلة، الموقع بيتجاهلها.
   - اسم الملف لازم يطابق حرف بحرف (الكبير والصغير والمسافات والامتداد).
   - لما تشغّل السيرفر هيكتب لك في الشاشة أي ملف مكتوب هنا وهو مش موجود.
   - التعديل هنا بيظهر بمجرد عمل Refresh للصفحة (مفيش كاش) ومش لازم تقفل السيرفر.
   ========================================================================== */
const AR_STORE_DATA = {
  site: {
    heroRotateMs: 5000 // سرعة تبديل نص الواجهة بالملي ثانية (5000 = 5 ثواني)
  },
  /* نصوص الموقع. تقدر تكتب جوه النص الرموز دي وهتتبدّل بالقيم الحقيقية من pricing تلقائي:
     {hoodie1} {hoodie2} {hoodie3} سعر الهودي لـ 1 و2 و3 قطع
     {freeShipping} حد الشحن المجاني | {exchangeDays} أيام الاستبدال
     أي مفتاح مش مكتوب هنا بيرجع للنص الافتراضي بتاع الموقع. */
  texts: {
    en: {
      ann: ['Welcome to AR Brand', 'Hoodie {hoodie1} EGP', 'Buy 2 hoodies: {hoodie2} EGP each', 'Buy 3 hoodies: {hoodie3} EGP each', 'Free shipping over {freeShipping} EGP'],
      strip: ['Hoodie {hoodie1} EGP', '2 hoodies {hoodie2} each', '3 hoodies {hoodie3} each', 'Free shipping over {freeShipping} EGP', 'Made in Egypt', 'Cash on delivery'],
      'hero.1.t': 'Made to move', 'hero.1.p': 'Heavyweight streetwear, made in Egypt.',
      'hero.2.t': 'Made to move', 'hero.2.p': 'Heavyweight streetwear, made in Egypt.',
      'hero.cta': 'Shop now',
      'col.title': 'Shop by collection', 'shop.title': 'Best sellers', 'pop.title': 'Current offers',
      'f.1.t': 'Free shipping', 'f.1.s': 'On orders over {freeShipping} EGP',
      'f.2.t': 'Easy exchange', 'f.2.s': 'Within {exchangeDays} days',
      'f.3.t': 'Made in Egypt', 'f.3.s': 'Cut and sewn locally',
      'f.4.t': 'Flexible payment', 'f.4.s': 'Cash on delivery · InstaPay · Etisalat Cash',
      'lad.title': 'Buy more, pay less',
      'lad.p': 'The more hoodies you buy, the lower the price per piece. Shipping is free over {freeShipping} EGP.',
      'lad.h': 'Hoodie price',
      'ft.tag': 'Streetwear made in Egypt.', 'ft.pay': 'Cash on delivery · InstaPay · Etisalat Cash',
      'wa.msg': 'Hi AR Brand, I have a question.',
      'account.message': 'Add items to your cart and check out online. For any question, message us on WhatsApp.'
    },
    ar: {
      ann: ['أهلاً بك في AR Brand', 'الهودي بـ {hoodie1} جنيه', 'اشتري قطعتين: {hoodie2} جنيه للقطعة', 'اشتري 3 قطع: {hoodie3} جنيه للقطعة', 'شحن مجاني فوق {freeShipping} جنيه'],
      strip: ['الهودي بـ {hoodie1} جنيه', 'قطعتين {hoodie2} للقطعة', '3 قطع {hoodie3} للقطعة', 'شحن مجاني فوق {freeShipping} جنيه', 'صناعة مصرية', 'الدفع عند الاستلام'],
      'hero.1.t': 'ستايل يتحرك معاك', 'hero.1.p': 'ستريت وير بخامة تقيلة، صناعة مصرية.',
      'hero.2.t': 'ستايل يتحرك معاك', 'hero.2.p': 'ستريت وير بخامة تقيلة، صناعة مصرية.',
      'hero.cta': 'تسوّق دلوقتي',
      'col.title': 'تسوّق حسب القسم', 'shop.title': 'الأكثر مبيعاً', 'pop.title': 'العروض الحالية',
      'f.1.t': 'شحن مجاني', 'f.1.s': 'على الطلبات فوق {freeShipping} جنيه',
      'f.2.t': 'استبدال سهل', 'f.2.s': 'خلال {exchangeDays} يوم',
      'f.3.t': 'صناعة مصرية', 'f.3.s': 'قص وخياطة محلي',
      'f.4.t': 'طرق دفع مرنة', 'f.4.s': 'استلام · إنستاباي · اتصالات كاش',
      'lad.title': 'اشتري أكتر، ادفع أقل',
      'lad.p': 'كل ما تزود عدد الهوديز، سعر القطعة بيقل. والشحن مجاني فوق {freeShipping} جنيه.',
      'lad.h': 'سعر الهودي',
      'ft.tag': 'ستريت وير صناعة مصرية.', 'ft.pay': 'الدفع عند الاستلام · إنستاباي · اتصالات كاش',
      'wa.msg': 'أهلاً AR Brand، عندي استفسار.',
      'account.message': 'ضيف المنتجات للسلة وكمّل طلبك أونلاين. ولأي استفسار كلمنا على واتساب.'
    }
  },
  brand: {
    name: 'AR Brand',
    instagram: 'abdo_ahmed_ar',
    tiktok: 'arbrand_eg1',
    facebook: 'https://www.facebook.com/share/19g3NK6x3w/?mibextid=wwXIfr'
  },
  pricing: {
    freeShippingOver: 1500,
    exchangeDays: 14,
    lowStockAt: 5,
    hoodiePrices: { 1: 699, 2: 665, 3: 655 }
  },
  sizes: ['L', 'XL', '2XL'],
  sizeGuide: {
    hoodie: { cols: ['chest', 'length', 'sleeve'], rows: { L: [61, 72, 63], XL: [64, 74, 64], '2XL': [67, 76, 65] } }
  },
  products: {
    'ar-hoodie': {
      id: 'ar-hoodie',
      name: 'AR Hoodie',
      nameAr: 'هودي AR',
      type: 'hoodie',
      stock: 30,
      colors: [
        ['Burgundy', '#6b1e2b', 'برجندي'],
        ['Dark Steel', '#4a4f55', 'حديدي لامع'],
        ['Black', '#17181a', 'أسود']
      ],
      images: {
        Burgundy: ['image/Burgundy Hoodie Garden Portrait.png', 'Comfy fits __.jpg', 'hero.jpg'],
        'Dark Steel': ['image/Charcoal Hoodie in the Garden (1).png'],
        Black: ['image/Young Man by Madonna Statue (1).png', 'Comfy fits __.jpg', '']
      },
      description: {
        en: 'A heavyweight hoodie with a roomy hood and ribbed cuffs. Cut and sewn in Egypt.',
        ar: 'هودي تقيل بكاب واسع وأساور مطاط. قص وخياطة في مصر.'
      },
      specs: {
        gsm: 380,
        fabric: { en: 'Brushed cotton fleece', ar: 'فليس قطن مبطّن' },
        fit: { en: 'Relaxed, slightly oversized', ar: 'واسعة، أوفر سايز خفيف' }
      }
    }
  },
  reviews: [
    { name: 'Omar', city: 'Cairo', product: 'ar-hoodie', stars: 5, en: 'Heavy fabric and the fit is exactly what I wanted. Feels like a much more expensive hoodie.', ar: 'القماش تقيل والقَصّة زي ما كنت عايز بالظبط. حاسس إنه هودي أغلى من سعره.' },
    { name: 'Mariam', city: 'Alexandria', product: 'ar-hoodie', stars: 5, en: 'Ordered the hoodie and it arrived fast. Soft inside and the colour matches the photos.', ar: 'طلبت الهودي ووصل بسرعة. ناعم من جوه واللون زي الصور بالظبط.' },
  ],
  governorates: [
    { id: 'alexandria', nameEn: 'Alexandria', nameAr: 'الإسكندرية', price: 115 },
    { id: 'aswan', nameEn: 'Aswan', nameAr: 'أسوان', price: 100 },
    { id: 'asyut', nameEn: 'Asyut', nameAr: 'أسيوط', price: 100 },
    { id: 'beheira', nameEn: 'Beheira', nameAr: 'البحيرة', price: 85 },
    { id: 'beni_suef', nameEn: 'Beni Suef', nameAr: 'بني سويف', price: 95 },
    { id: 'cairo', nameEn: 'Cairo', nameAr: 'القاهرة', price: 70 },
    { id: 'dakahlia', nameEn: 'Dakahlia', nameAr: 'الدقهلية', price: 85 },
    { id: 'damietta', nameEn: 'Damietta', nameAr: 'دمياط', price: 85 },
    { id: 'faiyum', nameEn: 'Faiyum', nameAr: 'الفيوم', price: 95 },
    { id: 'gharbia', nameEn: 'Gharbia', nameAr: 'الغربية', price: 85 },
    { id: 'giza', nameEn: 'Giza', nameAr: 'الجيزة', price: 70 },
    { id: 'ismailia', nameEn: 'Ismailia', nameAr: 'الإسماعيلية', price: 85 },
    { id: 'kafr_el_sheikh', nameEn: 'Kafr El Sheikh', nameAr: 'كفر الشيخ', price: 85 },
    { id: 'luxor', nameEn: 'Luxor', nameAr: 'الأقصر', price: 100 },
    { id: 'matrouh', nameEn: 'Marsa Matrouh', nameAr: 'مطروح', price: 115 },
    { id: 'minya', nameEn: 'Minya', nameAr: 'المنيا', price: 95 },
    { id: 'monufia', nameEn: 'Monufia', nameAr: 'المنوفية', price: 85 },
    { id: 'new_valley', nameEn: 'New Valley', nameAr: 'الوادي الجديد', price: 135 },
    { id: 'north_sinai', nameEn: 'North Sinai', nameAr: 'شمال سيناء', price: 85 },
    { id: 'port_said', nameEn: 'Port Said', nameAr: 'بورسعيد', price: 85 },
    { id: 'qalyubia', nameEn: 'Qalyubia', nameAr: 'القليوبية', price: 85 },
    { id: 'qena', nameEn: 'Qena', nameAr: 'قنا', price: 100 },
    { id: 'red_sea', nameEn: 'Red Sea', nameAr: 'البحر الأحمر', price: 135 },
    { id: 'sharqia', nameEn: 'Sharqia', nameAr: 'الشرقية', price: 85 },
    { id: 'sohag', nameEn: 'Sohag', nameAr: 'سوهاج', price: 100 },
    { id: 'south_sinai', nameEn: 'South Sinai', nameAr: 'جنوب سيناء', price: null, available: false },
    { id: 'suez', nameEn: 'Suez', nameAr: 'السويس', price: 85 }
  ],
  deliveryAreas: [
    {
      id: 'new_settlements',
      governorates: ['cairo', 'giza'],
      nameEn: 'New Settlements & New Cities',
      nameAr: 'التجمعات والمدن الجديدة',
      price: 75
    },
    {
      id: 'nearby_cairo_areas',
      governorates: ['cairo', 'qalyubia'],
      nameEn: 'Shubra El Kheima, El Marg, El Khosous, Moassasat El Zakah, Gesr El Suez & El Salam',
      nameAr: 'شبرا الخيمة والمرج والخصوص ومؤسسة الزكاة وجسر السويس والسلام',
      price: 70
    },
    {
      id: 'october_helwan',
      governorates: ['cairo', 'giza'],
      nameEn: '6th of October, Sheikh Zayed, Hadayek October, Helwan, 15th of May & Giza Outskirts',
      nameAr: '6 أكتوبر والشيخ زايد وحدائق أكتوبر وحلوان و15 مايو وأطراف الجيزة',
      price: 70
    }
  ],
  // قاعدة الطلبات (Supabase، مجانية ومش محتاجة Node). الصق هنا Project URL و anon key (الخطوات في README.txt).
  // لو سيبتهم فاضيين الموقع بيحاول يبعت الطلب لسيرفر Node (server.js).
  supabase: { url: '', anonKey: '' },
  // Google Sheets (الأسهل): الصق هنا رابط Web app اللي بيطلع من Apps Script (الخطوات في README-sheets.txt)
  sheets: { url: '' },
  // الطلبات على الإيميل (الأسهل): خد مفتاح مجاني من web3forms.com والصقه هنا
  emailOrders: { accessKey: '596d5e32-11b7-4d76-822b-00be2b9ab9fc' },
  paymentInfo: {
    accountName: 'AR Brand',
    instapay: '01116105138',
    etisalatCash: '01116105138',
    contactWhatsapp: '201116105138'
  },
  assets: {
    basePath: 'image/',
    logo: 'logo-transparent.png',          // احتياطي لو لوجو الأسود/الأبيض مش موجود
    logoBlack: 'logo black.png',            // بيظهر لما الموقع أبيض (Light)
    logoWhite: 'logo white.png',            // بيظهر لما الموقع أسود (Dark) وفوق فيديو الواجهة
    // صور الأقسام (المفتاح = نوع المنتج، والقيمة = اسم الملف جوه public/image/)
    images: {
      'collection-hoodie': 'WhatsApp Image 2026-12-06 at 8.33.57 PM (1).jpeg',  // صورة قسم الهودي
      'mega-hoodie': 'WhatsApp Image 2026-12-06 at 8.33.57 PM (1).jpeg'         // صورة العرض الكبير + بديل أي منتج من غير صورة
    },
    heroVideos: {
      home: 'image/WhatsApp Video 2026-12-06 at 8.41.31 PM (1).mp4',
      products: ''
    },
    productVideos: {},
    customerChatPhotos: [],
    // صور البراند (قسم "ستايل AR" بعد المنتجات). أسهل طريقة: سيب القايمة فاضية [] وحط صورك في فولدر image بالأسماء:
    //   brand-1.jpg  brand-2.jpg ... لحد brand-7.jpg   (يقبل jpg أو jpeg أو png أو webp). brand-1 بتطلع الكبيرة.
    // أو اكتب أسماء ملفاتك هنا بدل كده: ['صورة1.jpg', { file: 'صورة2.jpg', ar: 'وصف', en: 'Alt text' }]
    brandGallery: ['image/WhatsApp Image 2026-12-06 at 8.34.01 PM.jpeg','image/WhatsApp Image 2026-12-06 at 8.33.55 PM (3).jpeg','image/Download (13).mp4','image/WhatsApp Image 2026-12-06 at 8.33.58 PM (1).jpeg','image/WhatsApp Image 2026-12-06 at 8.33.58 PM (2).jpeg','image/WhatsApp Image 2026-12-06 at 8.33.59 PM.jpeg'],
    imageLibrary: [
      'logo black.png',
      'logo white.png',
      'logo-transparent.png',
      'logo.png',
      'hero.jpg',
      'download (27).jpg',
      'Comfy fits __.jpg',
      '',
      'sand.jpg',
      'image/WhatsApp Image 2026-12-06 at 8.33.55 PM (3).jpeg',
      'WhatsApp Image 2026-12-06 at 8.33.57 PM (1).jpeg'
    ],
    videoLibrary: [
      '',
    ]
  }
};

if (typeof window !== 'undefined') window.AR_STORE_DATA = AR_STORE_DATA;
if (typeof module !== 'undefined' && module.exports) module.exports = AR_STORE_DATA;