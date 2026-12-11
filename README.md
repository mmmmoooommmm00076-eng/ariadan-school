# اریادان | سامانه آموزش آنلاین

پروژه آغازین واقعی و قابل توسعه برای سامانه آموزشی فارسی RTL، با ورود کاربران، نقش مدیر/مدرس/دانش‌آموز، مدیریت کلاس‌ها و اتصال کلاس تصویری LiveKit.

## فناوری‌ها
- React + Vite + TypeScript
- Firebase Authentication و Firestore
- Firebase Cloud Functions برای کارهای امن سمت سرور
- LiveKit برای کلاس تصویری گروهی
- Firebase Hosting

## راه‌اندازی
1. Node.js نسخه 20 یا جدیدتر نصب کنید.
2. در پوشه پروژه اجرا کنید:
   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```
3. در Firebase Console یک پروژه بسازید، Authentication با Email/Password و Firestore را فعال کنید.
4. مقادیر Firebase را در `.env` قرار دهید.
5. برای اجرای توابع:
   ```bash
   cd functions
   npm install
   ```
6. در LiveKit Cloud یک پروژه بسازید و `LIVEKIT_URL`، `LIVEKIT_API_KEY` و `LIVEKIT_API_SECRET` را در تنظیمات امن Functions قرار دهید؛ Secret را هرگز در مرورگر قرار ندهید.
7. برای انتشار:
   ```bash
   npm run build
   firebase init hosting
   firebase deploy
   ```

## ساخت اولین مدیر
برای امنیت، نقش مدیر از سمت مرورگر قابل تعیین نیست. یک حساب در Firebase Authentication بسازید و سپس با Firebase Admin SDK در محیط امن، سند `users/{uid}` را با `role: "admin"` ایجاد کنید. نمونه اسکریپت راهنما در `functions/README.md` است.

## نکته درباره کد ملی
این پروژه کد ملی را به‌عنوان نام کاربری خام ذخیره نمی‌کند. برای حفظ حریم خصوصی، مدیر می‌تواند شناسه ورود دلخواه بسازد و حساب را به ایمیل/رمز عبور موقت متصل کند. اگر استفاده از کد ملی ضروری است، قبل از پیاده‌سازی باید الزامات حفاظت داده و دسترسی محدود آن بررسی شود.

## وضعیت
این پروژه کد واقعی پایه است، اما برای آنلاین شدن باید Firebase و LiveKit در حساب مالک پیکربندی و Deploy شوند. بدون این تنظیمات، سرویس عمومی فعال نمی‌شود.
