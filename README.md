# PC USTA — Kompyuter Diagnostikasi Platformasi

**Creator:** Tohir  
**Shiori:** Kompyuteringizda muammo bormi? PC USTA yordam beradi!

Premium, zamonaviy, to‘liq funksional frontend platforma — HTML5, CSS3, Vanilla JavaScript.

## Xususiyatlar

- **Smart Diagnostika** — qurilma turi + muammo tanlash, savol-javob, ehtimoliy sabablar va bosqichma-bosqich yechim
- **AI USTA** — offline bilim bazasi bilan ishlaydigan chat (Gemini API ulashga tayyor)
- **PC Tools** — ekran o‘lchami, IP, klaviatura/sichqoncha test, CPU/RAM info, storage converter, pixel test, health checklist
- **Xatoliklar katalogi** — BSOD, Windows, Driver, Network xatoliklari + qidiruv/filter
- **3 til** — O‘zbek / Русский / English
- **Dark / Light** rejim
- **Responsive** — mobil, planshet, desktop
- **LocalStorage** — diagnostika tarixi, foydalanuvchi, til, tema
- **Auth** — Register / Login (LocalStorage demo; Firebase ulashga tayyor struktura)

## Papka tuzilmasi

```
pc-usta/
├── index.html
├── diagnose.html
├── ai-usta.html
├── pc-tools.html
├── error-library.html
├── tutorials.html
├── login.html
├── register.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── language.js
│   ├── diagnose.js
│   ├── ai.js
│   ├── tools.js
│   └── auth.js
└── README.md
```

## Lokal ishga tushirish

1. Loyihani yuklab oling yoki klon qiling.
2. Oddiy HTTP server ishga tushiring (Live Server, `npx serve`, yoki Python):

```bash
# Node
npx serve .

# yoki Python
python -m http.server 8080
```

3. Brauzerda `http://localhost:8080` (yoki ko‘rsatilgan port) ni oching.

> To‘g‘ridan-to‘g‘ri `index.html` ni ochish ham ishlaydi, lekin ba’zi API (IP) CORS tufayli cheklanishi mumkin.

## Firebase ulash (ixtiyoriy)

1. [Firebase Console](https://console.firebase.google.com) da loyiha yarating.
2. Authentication (Email/Password) va Firestore yoqing.
3. `js/firebase.js` yarating va konfiguratsiyani qo‘ying.
4. `auth.js` dagi LocalStorage logikasini Firebase Auth bilan almashtiring.
5. Security Rules ni sozlang — admin rolini faqat server-side (Custom Claims yoki Firestore rules) orqali tekshiring.

## AI API (Gemini) ulash

1. Google AI Studio dan API kalit oling.
2. **Frontendda kalitni ochiq saqlamang.**
3. Serverless funksiya (Firebase Functions / Cloud Run / Netlify Functions) orqali so‘rov yuboring.
4. `js/ai.js` dagi `getResponse` ni real API chaqiruviga almashtiring.
5. API ishlamasa, offline bilim bazasi avtomatik ishlaydi.

## Admin yaratish

Demo rejimda LocalStorage dagi foydalanuvchi `role: 'admin'` qilib o‘zgartiriladi. Production da:

- Firebase Custom Claims ishlating.
- Birinchi adminni server-side script orqali tayinlang.
- Frontendda faqat UI yashiring — haqiqiy huquqlar Security Rules da bo‘lsin.

## Hosting

### Netlify
1. GitHub ga push qiling.
2. Netlify da “New site from Git”.
3. Build command: bo‘sh, Publish directory: `pc-usta` (yoki root).

### Vercel / GitHub Pages
Static sayt sifatida joylashtirish mumkin. SPA emas — har bir sahifa alohida HTML.

## Xavfsizlik eslatmalari

- Xavfli PowerShell/CMD buyruqlari, disk formatlash, Registry o‘zgartirish va antivirusni o‘chirish avtomatik tavsiya qilinmaydi.
- Barcha amallar foydalanuvchi nazoratida.
- Input validation va XSS himoyasi qo‘llanilgan (textContent / escape).
- Demo auth parollari `btoa` bilan kodlangan — **production uchun ishlatmang**.

## Keyingi qadamlar (kengaytirish)

- [ ] Firebase Auth + Firestore
- [ ] Gemini / boshqa AI backend
- [ ] Admin dashboard sahifalari
- [ ] My PC profili va Diagnostics History sahifalari
- [ ] PDF eksport
- [ ] Usta topish moduli
- [ ] Screenshot analyzer

---

**PC USTA** © 2026 — Creator: Tohir
