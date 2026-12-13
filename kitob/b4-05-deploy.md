---
id: b4-05
nom: Deploy — loyihani dunyoga chiqarish
bolim: 4
bolimNomi: XIZMAT
tartib: 5
vaqt: 20
xulosa: Statik saytni GitHub Pages'ga, botni serverga chiqarishni va ularning farqini tushunasiz.
---

`localhost:3000` — bu sizning kompyuteringiz, boshqa hech kim ko'rmaydi. Deploy — loyihani internetga qo'yish: havola bosiladi va dunyoning istalgan joyidan ochiladi.

Ikki turdagi loyiha, ikki xil yo'l.

## Statik sayt — GitHub Pages

Portfolio, viktorina, kitob — bularning hammasi brauzerda ishlaydigan **fayllar**. Ularga server kerak emas: kimdir faylni so'rasa, o'sha fayl qaytariladi.

1. Kod GitHub repozitoriyasida bo'lsin, `index.html` ildizda.
2. Repozitoriy → **Settings** → **Pages**.
3. Branch: `main`, papka: `/ (root)` → **Save**.
4. Bir-ikki daqiqadan keyin manzil tayyor: `https://username.github.io/loyiha/`.

Bepul, HTTPS o'zi qo'shiladi, domen ham bepul. Kamchiligi: faqat statik. Python kodi ishlamaydi, chunki GitHub Pages faqat fayllarni beradi.

## Ilova yoki bot — server kerak

Agar loyiha kod **ishga tushirishi** kerak bo'lsa (Flask/Django, Telegram bot, baza bilan ishlash), server kerak:

- **Vercel / Netlify** — Node.js va statik uchun juda qulay, bepul tarif bor.
- **Render / Railway / Fly.io** — Python bot va kichik API lar uchun qulay, bepul tariflar cheklangan.
- **VPS** — o'z serveringiz, to'liq nazorat va to'liq mas'uliyat.

Umumiy ish tartibi deyarli bir xil: repozitoriyani ulaysiz, start buyrug'ini yozasiz, muhit o'zgaruvchilarini (`.env` dagi nomlar) panelga kiritasiz.

```bash
# Botni serverda ishga tushirish uchun odatiy buyruq
python bot.py
```

## Muhit o'zgaruvchilari

Serverda `.env` fayl yubormaysiz — siz **nom va qiymat** kiritasiz (panelda "Environment variables" bo'limi). Kod o'zgarmaydi: `os.environ.get("BOT_TOKEN")` serverda ham, kompyuterda ham ishlaydi.

Bu yagona to'g'ri usul. Kalitni repozitoriyga qo'yib deploy qilish — eng ko'p uchraydigan xato.

## Deploy'dan keyin nima bo'ladi

Bir marta "chiqardim" degan bilan ish tugamaydi:

- **Loglar** — server nima bo'layotganini shu yerda ko'rsatadi. Xato bo'lsa, birinchi qaraladigan joy.
- **Uyg'onish** — bepul tariflarda xizmat harakatsizlikdan keyin "uxlab qoladi"; birinchi so'rov 20–30 sekund kutishi mumkin.
- **Yangilash** — `git push` qilsangiz, ko'p hostinglar o'zi qayta deploy qiladi.

## Domen va HTTPS

Bepul manzil (`username.github.io`, `loyiha.vercel.app`) boshlash uchun yetarli. Keyinchalik o'z domeningizni (`ismim.uz`) ulashingiz mumkin — hosting panelida "Custom domain" bo'limi bor.

HTTPS zamonaviy platformalarda avtomatik. Buni tekshirish oson: manzil `https://` bilan boshlanishi kerak, brauzerda qulf belgisi turishi kerak. `http://` bo'lsa, forma maydonlariga hech narsa yozmang.

:::maslahat
Birinchi deploy'da eng ko'p uchraydigan uch xato: (1) `requirements.txt` yozilmagan — server kutubxonalarni bilmaydi; (2) kalitlar panelga kiritilmagan — kod "BOT_TOKEN yo'q" deb to'xtaydi; (3) `python` o'rniga boshqa versiya ishlatilgan. Uchtasi ham loglarda aniq ko'rinadi — birinchi navbatda loglarni o'qing.
:::

:::topshiriq
Portfolio sahifangizni GitHub Pages'ga chiqaring va havolani telefonda boshqa tarmoqda (mobil internet bilan) ochib ko'ring. Keyin botni bepul hostingga qo'yishga urinib ko'ring: repozitoriyani ulang, `BOT_TOKEN` ni muhit o'zgaruvchisi sifatida kiriting. Ishlamasa — loglarni o'qing va xatoni yozib qo'ying; bu ham o'rganish.
:::

:::bilasizmi
"Deploy" so'zi harbiy atamadan kelgan — qo'shinni joylashtirish. Dasturlashda u "kodni ishlaydigan muhitga qo'yish" ma'nosini oldi. 2000-yillarda bu ish kunlar olardi; bugun `git push` va ikki daqiqa yetadi — lekin faqat loyiha boshidan to'g'ri tuzilgan bo'lsa.
:::

:::test
1. GitHub Pages nimani joylashtiradi?
+ Faqat statik fayllarni
- Har qanday Python kodini
- Faqat ma'lumotlar bazasini
~ Server kodi kerak bo'lsa, boshqa hosting kerak.

2. Serverda `.env` o'rniga nima ishlatiladi?
+ Muhit o'zgaruvchilari paneli
- `.env` faylning nusxasi
- Kod ichidagi kalit
~ Kod `os.environ` orqali o'qiydi, qiymat panelda turadi.

3. Deploy'dan keyin muammo bo'lsa birinchi navbatda nima qilasiz?
+ Loglarni o'qiysiz
- Kodni qayta yozasiz
- Domenni o'zgartirasiz
~ Log xatoning aniq joyini ko'rsatadi.

4. `requirements.txt` nima uchun kerak?
+ Server qaysi kutubxonalarni o'rnatishini bilishi uchun
- Fayllarni siqish uchun
- Domenni ulash uchun
~ Usiz serverda `ModuleNotFoundError` chiqadi.

5. HTTPS borligini qanday bilasiz?
+ Manzil `https://` bilan boshlanadi va qulf belgisi turadi
- Sahifa tez ochiladi
- Sahifada rasm bor
~ HTTPS — ma'lumot shifrlangan kanal orqali ketadi.
:::

Oxirgi bob: shu bo'limning hamma qismini bitta loyihaga yig'amiz.
