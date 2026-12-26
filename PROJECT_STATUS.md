# وضعیت پروژه
| بخش | وضعیت |
|---|---|
| فهرست ۸۵ فایل طراحی | بررسی‌شده |
| عمومی، دوره‌ها، احراز هویت، دانشجو، کلاس، پیام‌ها | در حال پیاده‌سازی (ظاهر تبدیل شده) |
| Build و تست مرورگر | بررسی‌نشده |
| مدرس، مدیریت | نیازمند تأیید کارفرما |

## مراحل بعد
1. اجرای `npm install` و `npm run build`
2. استخراج کامپوننت‌های مشترک هدر، فوتر، سایدبار و `ui/`
3. ادغام واقعی نسخه‌های موبایل و دسکتاپ (فعلاً با CSS جابه‌جا می‌شوند)
4. React Hook Form و Zod، Repository و داده آزمایشی مرتبط
5. تعاملات دوره، آزمون، تکلیف، پیام و منوی موبایل
# Project Status

## Completed in this pass

- Next.js App Router is the production architecture.
- Legacy Vite/React Router files are preserved under `src/legacy-pages` and excluded from the Next build.
- Added reusable `Button`, `Input`, and `EmptyState` UI primitives.
- Added shared demo data in `src/data/demo.ts`.
- Added `react-router-dom` only to keep preserved legacy reference files installable.
- Fixed the nullable pathname type error in public navigation.
- Documented route and design coverage, including the missing P5 reference.

## Verification

`npm install` and `npm run build` succeed. The build prerenders 44 App Router routes.

## Remaining work

Teacher, admin, parent, payments, certificates, and support areas do not have supplied production designs/routes in this archive. They remain explicitly unimplemented instead of being replaced with invented screens. API-backed auth, persistence, uploads, payments, and video require backend contracts.

## پنل دانشجو (آخرین تغییرات، بدون Build و تست مرورگر)
- Layout مشترک در components/student/layout
- تکالیف: یک صفحه Responsive با داده آزمایشی و ارسال واقعی در مرورگر
- ناقص: ادغام موبایل و دسکتاپ و داده آزمایشی برای بقیه صفحات؛ تنظیمات طرح ندارد
