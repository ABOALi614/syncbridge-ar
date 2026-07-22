# سينك بريدج (SyncBridge)

**تسليم سلس. بدون أي احتكاك.**

منصة وساطة مُدارة للعمل الحر في تطوير الويب والبرمجيات.
يرسل العميل مشروعه، نقوم بتحديد نطاقه، نطابقه مع مطوّر تم فحصه،
نحتفظ بالميزانية في حساب ضمان، وندير المراحل حتى تسليم الكود النهائي.

هذا المستودع هو النسخة الأولية (MVP) من الواجهة الأمامية: Next.js
(App Router) + Tailwind CSS + Framer Motion + أيقونات Lucide، باستخدام
بيانات وهمية فقط — بدون الحاجة لأي خادم خلفي.

هذه النسخة معرّبة بالكامل: اتجاه الصفحة RTL، خط عربي (Cairo) عبر
`next/font/google`، وجميع عناصر التصميم (الأسهم، الخطوط الزمنية،
محاذاة الجداول، تباعد الحروف) مُعدّلة لتناسب القراءة من اليمين لليسار.

## الصفحات

- `/` — الصفحة الرئيسية (المقدمة، القيمة المضافة، كيف يعمل، الأسعار، دعوة لإجراء)
- `/start-project` — نموذج استقبال طلبات العملاء (إرسال وهمي)
- `/join-us` — نموذج تسجيل المطورين (إرسال وهمي)
- `/admin` — لوحة تحكم المدير (بيانات وهمية: مشاريع + طلبات مطورين)

## التشغيل

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

## النشر

ادفع الكود إلى GitHub واستورد المستودع في [Vercel](https://vercel.com/new) —
لا حاجة لأي متغيرات بيئة أو إعدادات خادم خلفي.

## الهيكل

```
app/
  layout.tsx          التخطيط الجذري، خط Cairo، البيانات الوصفية، dir="rtl"
  globals.css          أنماط Tailwind الأساسية
  page.tsx              الصفحة الرئيسية
  start-project/page.tsx
  join-us/page.tsx
  admin/page.tsx
components/
  Button.tsx, Card.tsx, Badge.tsx
  Navbar.tsx, Footer.tsx
  Hero.tsx, BridgeVisual.tsx, ValueProps.tsx, HowItWorks.tsx, Pricing.tsx, CtaBand.tsx
  admin/Sidebar.tsx, admin/ProjectsTable.tsx, admin/DevAppsTable.tsx
lib/
  mockData.ts          بيانات وهمية للمشاريع وطلبات المطورين
```

## متغيرات التصميم

| المتغير | القيمة | الاستخدام |
|---|---|---|
| `ink` | `#0F172A` | اللون الأساسي |
| `signal` | `#10B981` | لون التمييز (أخضر زمردي) |
| `canvas` | `#F8FAFC` | لون الخلفية |

الخط: Cairo (عبر `next/font/google`).
