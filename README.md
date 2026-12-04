# FIRST Café — فيرست كافيه

موقع وتطبيق ويب تفاعلي وعصري لمقهى "FIRST café" المختص، مبني بـ React.js (Vite) + TypeScript + TailwindCSS + shadcn/ui + Framer Motion + Zustand + Lucide React مع Supabase كقاعدة بيانات.

## الهوية البصرية
- **أصفر فيرست:** `#FFD100`
- **أسود فحمي عميق:** `#0A0A0A`
- **أبيض نقي:** `#FFFFFF`
- **أصفر كريمي ناعم:** `#FFFDF0`
- **رمادي فاتح ناعم:** `#F4F4F5`
- **رمادي حدود:** `#E4E4E7`

## الخطوط
- عربي: Cairo / Tajawal
- إنجليزي: Playfair Display / Cinzel (العناوين) + Inter (النصوص)

## الأقسام المضمنة
1. شريط التنقل العلوي المنحني (Curved Sticky Header) مع حافة سفلية منحنية.
2. الواجهة الرئيسية الترحيبية (Interactive Split Hero) مع منتجات عائمة وحركة انسيابية.
3. قسم المنيو التفاعلي (New Menu Grid) مع بطاقات منتجات، تأثير بروز الصور، وزر إضافة سريع (+).
4. قسم "مختارات خاصة لك" (Arc Selector) بتصميم قوس دائري مع عداد كمية وزر "أضف إلى الطلب".
5. نافذة تخصيص المنتج (Product Quick View Modal) لاختيار الحجم، نوع الحليب، ودرجة الحلاوة مع تحديث السعر لحظياً.
6. سلة التسوق الجانبية (Slide-Over Cart Drawer) مع تعديل الكميات، كود خصم، اختيار استلام/توصيل، وعرض النقاط.
7. صفحات النظام: نادي الولاء والنقاط، طلباتي، المفضلة، عن المقهى.
8. تذييل الموقع (Footer) مع الشعار، أوقات العمل، الموقع، وروابط التواصل.

## التقنيات
- React.js + Vite + TypeScript
- TailwindCSS (الإصدار 4)
- Framer Motion (للحركات والانتقالات)
- Zustand (إدارة الحالة: السلة، المفضلة، المستخدم)
- Lucide React (الأيقونات)
- Supabase (قاعدة البيانات مع RLS)

## التشغيل محلياً

```bash
# تثبيت التبعيات
npm install

# تشغيل خادم التطوير
npm run dev

# البناء للإنتاج
npm run build

# معاينة البناء
npm run preview

# فحص الأنواع (typecheck)
npx tsc -b --noEmit
```

## قاعدة بيانات Supabase

ملف SQL كامل موجود في `supabase/schema.sql` ويحتوي على الجداول التالية:
- `profiles` (ملفات المستخدمين)
- `categories` (أقسام المنيو)
- `products` (المنتجات مع أبعاد وأسعار متعددة)
- `orders` (الطلبات)
- `order_items` (بنود الطلب)
- `favorites` (المفضلة)
- `points_transactions` (معاملات النقاط)
- `rewards` (المكافآت القابلة للاستبدال)
- `reward_redemptions` (استبدال المكافآت)

تم تفعيل أمان مستوى الصفوف (RLS) على جميع الجداول مع سياسات وصول عامة للقراءة (المنتجات، الأقسام، المكافآت) وسياسات خاصة للمستخدمين المسجلين.

### خطوات النشر على Supabase
1. أنشئ مشروعاً جديداً في [Supabase](https://supabase.com).
2. انتقل إلى **SQL Editor** في لوحة التحكم.
3. الصق محتوى ملف `supabase/schema.sql`نفذه.
4. انسخ قيم `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY` من إعدادات المشروع إلى ملف `.env` في الجذر.

## النشر على Vercel

### الخطوات
1. ارفع الكود إلى مستودع GitHub.
2. سجّل دخولك إلى [Vercel](https://vercel.com).
3. اضغط "Add New Project" واختر مستودع `first-cafe`.
4. حدد إعدادات البناء:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. أضف متغيرات البيئة (إن لزم):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. اضغط "Deploy".

سيتم النشر تلقائياً عند كل دفع (push) إلى الفرع الرئيسي، مع دعم إعادة كتابة المسارات (SPA) عبر ملف `vercel.json` المضمن.

## ملاحظات design
- يدعم كامل RTL (العربية أساسية) مع إمكانية التبديل للإنجليزية.
- لا يحتوي على أي إيموجي؛ الأيقونات من Lucide React فقط.
- صور عالية الجودة من Unsplash مع إزالة الخلفيات لتناسب البطاقات.
- زوايا دائرية بارزة (28px-32px) وحواف كبسولية للأزرار.
