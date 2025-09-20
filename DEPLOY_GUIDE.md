
# راهنمای گام‌به‌گام دیپلوی روی GitHub و Vercel (به زبان فارسی)

پیش‌نیازها:
- Node.js >= 18 و npm
- Git
- حساب GitHub
- حساب Vercel

## ۱) نصب و اجرای محلی
1. استخراج فایل ZIP و ورود به پوشه:
   ```bash
   unzip finance-manager-vercel.zip
   cd finance-manager-vercel
   ```
2. نصب بسته‌ها:
   ```bash
   npm install
   ```
3. اجرای محلی:
   ```bash
   npm run dev
   ```
   آدرس: http://localhost:3000

4. ساخت نسخه تولیدی:
   ```bash
   npm run build
   ```
   خروجی در `dist/` قرار می‌گیرد.
   پیش‌نمایش تولیدی:
   ```bash
   npm run preview
   ```

## ۲) ارسال به GitHub
1. ریپو جدید بسازید و سپس:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<username>/finance-manager-pwa.git
   git push -u origin main
   ```

## ۳) اتصال به Vercel
1. در Vercel وارد شوید و **New Project** → Import from GitHub → repo انتخاب کنید.
2. تنظیمات:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Dir: `dist`
3. Deploy را بزنید — تمام می‌شود!

## ۴) نکات PWA
- در مرورگر DevTools -> Application -> Manifest و Service Workers بررسی کنید.
- برای تغییر آیکون‌ها، داخل `public/icons/` را تغییر دهید.

