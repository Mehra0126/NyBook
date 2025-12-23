# 🔧 راهنمای حل مشکل و اجرای پروژه

## ⚠️ مشکل NetworkError برطرف شد!

### مراحل برطرف کردن مشکل:

## 1️⃣ حذف پکیج‌های قدیمی و نصب مجدد

```bash
# حذف node_modules و package-lock
rmdir /s /q node_modules
del package-lock.json

# نصب پکیج‌های جدید
npm install

# اجرای پروژه
npm run dev
```

---

## 2️⃣ اگر خطای API Key دادید

فایل `.env.local` را باز کنید و API Key خود را بگذارید:

```
VITE_GEMINI_API_KEY=AIzaSy...
```

برای دریافت API Key:
- https://aistudio.google.com/apikey
- Create API key in new project
- کپی کردن کد

---

## 3️⃣ خطاهای احتمالی و راه حل:

### خطای "NetworkError when attempting to fetch"
**علت:** پکیج اشتباه یا مشکل اتصال
**راه حل:**
1. `npm install` را دوباره اجرا کنید
2. VPN خود را خاموش/روشن کنید
3. اینترنت خود را چک کنید

### خطای "API quota exceeded" (429)
**علت:** سهمیه تمام شده
**راه حل:**
1. 1 دقیقه صبر کنید
2. یا API Key جدید بسازید

### خطای "Invalid API Key" (403)
**علت:** API Key اشتباه است
**راه حل:**
1. API Key جدید از https://aistudio.google.com بسازید
2. در `.env.local` قرار دهید

---

## ✅ چک‌لیست نهایی:

- [ ] `node_modules` حذف شد؟
- [ ] `npm install` اجرا شد؟
- [ ] API Key در `.env.local` قرار گرفت؟
- [ ] API Key با `AIzaSy` شروع می‌شود؟
- [ ] سرور با `npm run dev` اجرا شد؟

---

## 🚀 دستورات سریع:

```bash
# پاک کردن و نصب مجدد
rmdir /s /q node_modules
del package-lock.json
npm install

# اجرای پروژه
npm run dev
```

پروژه روی http://localhost:3000 اجرا می‌شود.

---

## 📞 اگر باز مشکل داشتید:

1. Console مرورگر (F12) را باز کنید
2. پیام خطا را بخوانید
3. از لیست بالا راه حل را پیدا کنید
