AR Brand — الطلبات في Google Sheets (مجاني ومن غير سيرفر)
=========================================================

الخطوات (مرة واحدة، حوالي 5 دقايق)
----------------------------------
1) افتح sheets.google.com واعمل شيت جديد فاضي. سمّيه "طلبات AR Brand".

2) من القايمة: Extensions (إضافات) > Apps Script.

3) امسح أي كود موجود، والصق محتوى ملف Code.gs كله.
   لو عايز إيميل مع كل طلب: اكتب إيميلك في أول سطر
       var NOTIFY_EMAIL = 'your@email.com';

4) دوس Save، وبعدين اختار الدالة setup من فوق ودوس Run.
   هيطلب صلاحيات: Review permissions > اختار حسابك > Advanced > Go to (unsafe) > Allow.
   (ده عادي لأن السكريبت بتاعك أنت.) هيتجهز تبويب "الطلبات" في الشيت.

5) دوس Deploy > New deployment.
   - Select type: Web app
   - Execute as: Me
   - Who has access: Anyone
   دوس Deploy وانسخ رابط Web app (بينتهي بـ /exec).

6) افتح store-data.js والصق الرابط هنا:
       sheets: { url: 'الرابط هنا' },

7) ارفع الموقع (فولدر public) على Netlify أو Cloudflare Pages، وجرّب اطلب طلب.
   الطلب هيظهر في الشيت على طول.

استخدام الشيت
-------------
- افتح الشيت من تطبيق Google Sheets على الموبايل.
- عمودي "حالة الطلب" و"حالة الدفع" فيهم قايمة منسدلة، غيّر منها.
- رقم العميل: دوس عليه واتصل أو ابعت واتساب.

مهم
---
- لو عدّلت Code.gs بعد النشر: Deploy > Manage deployments > Edit > Version: New version > Deploy.
  (الرابط بيفضل زي ما هو.)
- لوحة admin.html ما بتشتغلش مع الشيت، الشيت هو اللوحة.
- المخزون مش بيتخصم لوحده. غيّر stock في store-data.js بإيدك.
- خد نسخة من الشيت من وقت للتاني (File > Download).
- ما ترفعش server.js ولا start.bat ولا ملفات .sql على الاستضافة.
- شيت واحد = كل طلب بيتسجل في صف. شاركه مع شريكك من زرار Share لو عايزه يشوفه.