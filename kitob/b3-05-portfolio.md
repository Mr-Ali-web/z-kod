---
id: b3-05
nom: Loyiha — shaxsiy portfolio sahifasi
bolim: 3
bolimNomi: VEB
tartib: 5
vaqt: 30
xulosa: HTML, CSS va JavaScript ni bitta haqiqiy sahifada birlashtirib, o'zingizni ko'rsatadigan portfolio yasaysiz.
---

Hozirgacha hamma narsa mashq edi. Endi shunday sahifa yasaymizki, uni havola qilib yuborish mumkin bo'lsin: "mana, men shu ishlarni qildim".

Portfolio — rezyume emas. Rezyume — qog'oz, portfolio — ish. Ish beruvchi sizning kodingizni **ko'radi**.

## Nimadan iborat

Yaxshi portfolio to'rtta savolga javob beradi:

1. **Kim siz** — ism, bir-ikki qator, nima bilan shug'ullanishingiz.
2. **Nima qildingiz** — 3–6 loyiha, har biriga bir jumla izoh.
3. **Qanday bog'lanish** — Telegram, email, GitHub.
4. **Ishlayaptimi** — sahifa telefonda ham ochiladi, havolalar bosiladi.

Hammasi shu. Uzun "Men haqimda" matni, motivatsion iqtibos va aylanadigan karusel kerak emas.

## Skelet

```html
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aziza Karimova — frontend dasturchi</title>
  <meta name="description" content="HTML, CSS va JavaScript bilan sahifalar yasayman. Toshkent.">
  <link rel="stylesheet" href="uslub.css">
</head>
<body>
  <header class="qahramon">
    <h1>Aziza Karimova</h1>
    <p class="kasb">Frontend dasturchi · Toshkent</p>
    <p>16 yoshdaman. HTML, CSS va JavaScript o'rganyapman. Quyida yasagan ishlarim.</p>
  </header>

  <main>
    <section id="loyihalar">
      <h2>Loyihalar</h2>
      <div class="qator">
        <article class="karta">
          <h3>Mini viktorina</h3>
          <p>Uch savolli o'yin. Ballarni brauzerda saqlaydi.</p>
          <a href="viktorina.html">Ochish</a>
        </article>
        <article class="karta">
          <h3>Tanishuv testi</h3>
          <p>Python'da yozilgan 5 savolli test.</p>
          <a href="https://github.com/">Kod</a>
        </article>
      </div>
    </section>

    <section id="aloqa">
      <h2>Aloqa</h2>
      <p>
        <a href="https://t.me/username">Telegram</a> ·
        <a href="mailto:men@example.com">Email</a> ·
        <a href="https://github.com/username">GitHub</a>
      </p>
    </section>
  </main>

  <footer>
    <p>© 2026 Aziza Karimova</p>
  </footer>
</body>
</html>
```

Misol ataylab "bo'sh": ranglar, shrift va joylashuv sizniki. Ism va havolalarni o'zingiznikiga almashtiring — nusxa ko'chirilgan portfolio darhol ko'rinadi.

## Uslub: uchta qoida yetadi

```css
:root {
  --fon: #0f1115;
  --matn: #e9edf2;
  --asosiy: #7dd3fc;
  --radius: 14px;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.6;
  background: var(--fon);
  color: var(--matn);
}

.qobiq, .qahramon, main, footer {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 20px;
}

.qahramon { padding-top: 80px; padding-bottom: 40px; }

.qator { display: flex; gap: 16px; flex-wrap: wrap; }

.karta {
  flex: 1 1 240px;
  border: 1px solid #2a2f38;
  border-radius: var(--radius);
  padding: 20px;
}

a { color: var(--asosiy); }

@media (max-width: 700px) {
  .qahramon { padding-top: 48px; }
  .qator { flex-direction: column; }
}
```

`flex: 1 1 240px` — "kamida 240 piksel bo'l, qolgan joyni bo'lish". `flex-wrap: wrap` esa sig'masa keyingi qatorga tushishni aytadi. Shu ikki qator kartochkalarni telefonda ham, kompyuterda ham to'g'ri qiladi.

`system-ui` — foydalanuvchining o'z tizim shrifti. Sayt tez ochiladi, chunki shrift yuklanmaydi, va o'z tizimida "o'ziniki" ko'rinadi.

## Bir oz jon

Portfolio uchun JavaScript kam kerak. Bitta foydali narsa — silliq o'tish:

```js
document.querySelectorAll('a[href^="#"]').forEach(function (havola) {
  havola.addEventListener('click', function (h) {
    var nishon = document.querySelector(havola.getAttribute('href'));
    if (!nishon) return;
    h.preventDefault();
    nishon.scrollIntoView({ behavior: 'smooth' });
  });
});
```

Bu "pastga silliq tushish". `preventDefault()` brauzerning sakrab o'tishini to'xtatadi.

Ikkinchi foydali narsa — har bir loyihaga **ishlaydigan havola**. Havola `#` ga olib borsa, ish yo'q degani.

:::maslahat
Havolalarni yuborishdan oldin telefonda ochib ko'ring. Telegram yoki WhatsApp orqali o'zingizga yuboring. Uchta narsani tekshiring: sahifa yon tomonga siljimaydimi, matn tugma ustiga chiqib ketmaganmi, havolalar bosiladimi. Bu uch tekshiruv portfolio'larning 90 foizidagi muammoni topadi.
:::

## Rasmiylashtirish

Sayt nafaqat ko'z uchun. Uchta kichik ish katta farq qiladi:

- **`lang="uz"`** — ekran o'quvchi to'g'ri talaffuz qiladi.
- **`alt`** — har bir rasmga matnli tavsif.
- **`h1` bittadan** — sahifada bitta asosiy sarlavha, keyin `h2`, `h3`. Tartib buzilsa, navigatsiya buziladi.

Rang kontrasti ham muhim: qora fon ustida to'q kulrang matn "chiroyli" tuyuladi, lekin quyoshli ko'chada o'qib bo'lmaydi. Eng oddiy tekshiruv — telefonda, ko'chada ochib ko'rish.

:::topshiriq
Portfolio'ni to'liq tugating: o'z ismingiz, 3 ta loyiha (kamida bittasi havola bilan ochiladigan), aloqa uchun 2 ta haqiqiy manzil. Keyin do'stingizga yuborib, "nima tushunmading?" deb so'rang — bu eng samarali test. Javobga qarab matnni qisqartirasiz.
:::

:::bilasizmi
Ko'pchilik ish beruvchilar rezyumeni 8 sekundgacha ko'radi, portfolio'ni esa 2–3 daqiqa. Shuning uchun sahifada birinchi ekranda "kim" va "nima qiladi" ko'rinishi kerak — aks holda varaqlashning o'zi ham bo'lmaydi.
:::

:::test
1. Portfolio'ning asosiy vazifasi nima?
+ Qilgan ishlaringizni ko'rsatish
- Rezyumeni so'zma-so'z takrorlash
- Motivatsion matn yozish
~ Portfolio — ish ko'rgazmasi, unda kod va havolalar muhim.

2. `flex: 1 1 240px` nimani anglatadi?
+ Kamida 240 piksel bo'lib, qolgan joyni bo'lishish
- Har doim rostdan 240 piksel
- Elementni yashirish
~ Birinchi `1` — o'sish, ikkinchi `1` — qisqarish, `240px` — boshlang'ich o'lcham.

3. Har bir rasmga `alt` nima uchun yoziladi?
+ Rasm ko'rinmasa yoki ekran o'quvchi uchun tavsif
- Rasmni tezroq yuklash uchun
- Rangni saqlash uchun
~ `alt` — rasmning matnli muqobili.

4. Sahifada nechta `h1` bo'lishi kerak?
+ Bitta
- Har bo'limda bittadan
- Cheklov yo'q
~ Bitta asosiy sarlavha; keyingilari `h2`, `h3` bo'lib ketadi.

5. Havolani yuborishdan oldin eng muhim tekshiruv nima?
+ Telefonda ochib ko'rish
- Fayl hajmini o'lchash
- Kodni qisqartirish
~ Telefon ekrani eng tor sharoit; u yerda ishlasa, boshqa joyda ham ishlaydi.
:::

3-bo'lim tugadi: endi siz sahifa yasay olasiz. Keyingi bo'limda sahifa **boshqalarga** yetib boradi — API, bot va internetga chiqarish.
