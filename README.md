# Dinara Bakery 🥐

Qo'lda tayyorlangan pishiriqlar uchun React + Tailwind CSS da yasalgan premium e-commerce landing page.

## Texnologiyalar

- ⚛️ **React 18** (Vite)
- 🎨 **Tailwind CSS 3** — maxsus ranglar palitrasi (krem, shokolad, oltin)
- 🎬 Framer-motion'siz sof CSS animatsiyalar (fade-up, float, shimmer)
- 🛒 To'liq ishlaydigan `useState` Savatcha tizimi
- 📱 To'liq responsive dizayn

## O'rnatish

```bash
npm install
npm run dev
```

Brauzerda oching: <http://localhost:5173>

## Build qilish

```bash
npm run build
npm run preview
```

## Loyiha strukturasi

```
src/
├── App.jsx                 # Asosiy komponent (state va savatcha mantig'i)
├── main.jsx                # Entry point
├── index.css               # Tailwind + maxsus stillar
├── data/
│   └── products.js         # Mahsulotlar ro'yxati + narx formatlash
└── components/
    ├── Navbar.jsx          # Yuqori navigatsiya + savatcha ikonkasi
    ├── Hero.jsx            # Bosh sahifa katta qismi
    ├── ProductList.jsx     # Kategoriyalar filtri bilan
    ├── ProductCard.jsx     # Alohida mahsulot kartasi
    ├── Cart.jsx            # Yon panel savatcha
    ├── CheckoutForm.jsx    # Buyurtma berish formasi
    ├── About.jsx           # Biz haqimizda bo'limi
    └── Footer.jsx          # Pastki qism
```

## Funksionallik

- ✅ Mahsulotni "Savatchaga qo'shish" → badge'da son ko'payadi
- ✅ Savatchada miqdor +/- va o'chirish
- ✅ Avtomatik jami summa hisoblash
- ✅ Buyurtma formasi validatsiyasi bilan
- ✅ `console.log` + `alert` orqali buyurtma ma'lumotlari
- ✅ Toast bildirishnomalar
- ✅ Kategoriyalar bo'yicha filtrlash (Tortlar / Pishiriqlar / Ichimliklar)
