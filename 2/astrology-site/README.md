# 🔮 Celestial Insight — اختربینی هوشمند

سایت اختربینی با ۱۰ نوع چارت و تفسیر هوش مصنوعی

## چارت‌های موجود
- ☉ **نواتال** — چارت تولد اصلی
- ☿ **ترنزیت** — سیاره‌های امروز روی چارت تولد
- ☀ **سولار ریترن** — چارت سال جاری
- ☽ **لونار ریترن** — چارت ماه جاری
- ⚷ **پروگرسیون** — پیشروی ثانویه
- ♥ **سینستری** — مقایسه دو نفر
- ⊕ **کامپوزیت** — چارت رابطه
- 🐉 **دراکونیک** — چارت روح و کارما
- 🌞 **هلیوسنتریک** — چارت خورشید‌محور
- ◈ **نوامسا D9** — چارت ودیک تقسیمی

## Deploy روی Vercel (رایگان)

### روش ۱ — از GitHub (پیشنهاد)
1. یه repo جدید در [github.com](https://github.com) بساز
2. این فایل‌ها رو آپلود کن
3. برو [vercel.com](https://vercel.com) و با GitHub وصل شو
4. پروژه رو import کن — Vercel خودکار deploy می‌کنه!

### روش ۲ — Vercel CLI
```bash
npm install -g vercel
cd astrology-site
vercel
```

### روش ۳ — Drag & Drop
1. برو [vercel.com/new](https://vercel.com/new)
2. پوشه `astrology-site` رو drag کن

## نصب محلی
```bash
npm install
npm run dev
# برو http://localhost:3000
```

## ساختار فایل‌ها
```
astrology-site/
├── app/
│   ├── page.js        # صفحه اصلی
│   └── layout.js      # لایوت
├── components/
│   ├── ChartWheel.js  # رسم چارت
│   ├── BirthForm.js   # فرم تولد
│   ├── CitySearch.js  # جستجوی شهر
│   ├── PlanetTable.js # جدول سیاره‌ها
│   ├── AspectsPanel.js# پنل اسپکت‌ها
│   └── AIPanel.js     # تفسیر AI
├── lib/
│   └── astro.js       # موتور محاسبات
├── package.json
└── next.config.js
```
