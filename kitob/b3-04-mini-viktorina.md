---
id: b3-04
nom: Mini-loyiha — brauzerda ishlaydigan viktorina
bolim: 3
bolimNomi: VEB
tartib: 4
vaqt: 25
xulosa: Uch savolli viktorinani noldan yig'ib, HTML, CSS va JavaScript qanday birlashishini ko'rasiz; ballarni saqlashni qo'shasiz.
---

Endi uch qismni bitta faylga yig'amiz. Natija: do'stingizga yuborsangiz, telefonda ochilib, savollarga javob beradigan sahifa.

Loyiha kichik, lekin ichida hamma narsa bor: ma'lumot, ko'rinish, mantiq va saqlash.

## 1. Ma'lumot qayerda turadi

Savollarni HTML ichiga qo'lda yozish mumkin, lekin ularni **massiv** qilib saqlash osonroq: keyin savol qo'shish bir qator ish bo'lib qoladi.

```js
var savollar = [
  { matn: "HTML nima uchun kerak?", javoblar: ["Sahifa skeleti", "Rang berish", "Baza"], togri: 0 },
  { matn: "CSS nima qiladi?", javoblar: ["Ma'lumot saqlaydi", "Ko'rinishni beradi", "Server yaratadi"], togri: 1 },
  { matn: "JavaScript qayerda ishlaydi?", javoblar: ["Faqat serverda", "Brauzerda", "Faqat bazada"], togri: 1 }
];
```

Har bir savol — obyekt: `matn`, `javoblar` ro'yxati va `togri` — to'g'ri javobning **tartib raqami**. Diqqat: sanash noldan boshlanadi, shuning uchun `togri: 0` — birinchi javob.

Bu kitobning o'z testi ham xuddi shunday saqlanadi; ilovani ochib, "Tekshirish" bilan manbani ko'rsangiz, shu tuzilishni ko'rasiz.

## 2. To'liq fayl

`viktorina.html` yarating va quyidagini qo'ying.

```html
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mini viktorina</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 40px auto; padding: 0 16px; }
    h1 { font-size: 24px; }
    button { display: block; width: 100%; margin: 8px 0; padding: 12px; font: inherit; cursor: pointer; }
    #natija { font-weight: 600; min-height: 24px; }
  </style>
</head>
<body>
  <h1>Mini viktorina</h1>
  <p id="savol"></p>
  <div id="javoblar"></div>
  <p id="natija"></p>

  <script>
    var savollar = [
      { matn: "HTML nima uchun kerak?", javoblar: ["Sahifa skeleti", "Rang berish", "Baza"], togri: 0 },
      { matn: "CSS nima qiladi?", javoblar: ["Ma'lumot saqlaydi", "Ko'rinishni beradi", "Server yaratadi"], togri: 1 },
      { matn: "JavaScript qayerga jon bag'ishlaydi?", javoblar: ["Faqat serverga", "Sahifaga", "Faqat bazaga"], togri: 1 }
    ];

    var qadam = 0;
    var ball = 0;
    var savolEl = document.getElementById('savol');
    var javoblarEl = document.getElementById('javoblar');
    var natijaEl = document.getElementById('natija');

    function korsat() {
      var s = savollar[qadam];
      natijaEl.textContent = '';
      savolEl.textContent = (qadam + 1) + ' / ' + savollar.length + ' — ' + s.matn;
      javoblarEl.innerHTML = '';

      s.javoblar.forEach(function (matn, i) {
        var tugma = document.createElement('button');
        tugma.textContent = matn;
        tugma.addEventListener('click', function () {
          if (i === s.togri) {
            ball = ball + 1;
            natijaEl.textContent = "To'g'ri!";
          } else {
            natijaEl.textContent = "Xato. To'g'ri javob: " + s.javoblar[s.togri];
          }
          qadam = qadam + 1;
          if (qadam < savollar.length) {
            setTimeout(korsat, 900);
          } else {
            oxir();
          }
        });
        javoblarEl.appendChild(tugma);
      });
    }

    function oxir() {
      savolEl.textContent = 'Tugadi!';
      javoblarEl.innerHTML = '';
      natijaEl.textContent = 'Ball: ' + ball + ' / ' + savollar.length;
    }

    korsat();
  </script>
</body>
</html>
```

Saqlang, brauzerda oching. Uch savol, uchta tugma, oxirida ball.

## 3. Nima bo'layapti

1. `korsat()` birinchi savolni oladi va savol matnini `textContent` bilan qo'yadi.
2. `forEach` har bir javob uchun **yangi tugma yaratadi** (`createElement`), matnini beradi va `click` eshituvchisini ulaydi.
3. `appendChild` tugmani sahifaga qo'shadi. Shuning uchun HTML da javoblar yo'q — ular JavaScript tomonidan yasaladi.
4. Javob bosilganda ball hisoblanadi, `qadam` oshadi va `setTimeout` bilan 0,9 sekunddan keyin keyingi savol chiqadi. To'g'ri javobni darhol ko'rsatish uchun shu kechikish kerak — aks holda foydalanuvchi nima bo'lganini ko'rmaydi.
5. Savollar tugagach `oxir()` ishlaydi.

## 4. Qo'shimcha: eng yaxshi natijani saqlash

```js
var eng = Number(localStorage.getItem('viktorina.eng')) || 0;

function oxir() {
  savolEl.textContent = 'Tugadi!';
  javoblarEl.innerHTML = '';
  if (ball > eng) {
    eng = ball;
    localStorage.setItem('viktorina.eng', String(eng));
    natijaEl.textContent = 'Yangi rekord: ' + ball + ' / ' + savollar.length;
  } else {
    natijaEl.textContent = 'Ball: ' + ball + ' / ' + savollar.length + ' (rekord: ' + eng + ')';
  }
}
```

Diqqat: `localStorage` faqat **matn** saqlaydi. Shuning uchun yozishda `String()`, o'qishda `Number()`. Bu "rekord" faqat shu brauzerda saqlanadi — birinchi bobda aytganimizdek, qurilmalar orasida sinxronlash uchun baza kerak.

:::ogoh
`localStorage` da maxfiy ma'lumot saqlamang — parol, token, karta raqami. Uni sahifadagi har qanday JavaScript o'qiy oladi. Foydalanuvchi nomi yoki o'yin natijasi — mayli; maxfiy narsa — yo'q.
:::

:::topshiriq
Viktorinani uch yo'l bilan yaxshilang, har birini alohida sinab ko'ring: (1) savollarni `sort()` va `Math.random()` bilan aralashtiring; (2) har javobdan keyin to'g'ri tugmani yashil, xato tugmani qizil qiling (klass qo'shib); (3) oxirida "Yana o'ynash" tugmasi chiqaring — u `qadam` va `ball` ni nolga qaytarib, `korsat()` ni chaqirsin.
:::

:::bilasizmi
Brauzerda ishlaydigan birinchi o'yinlar shunday yozilgan: bitta HTML fayl, ichida JavaScript. 2010-yillarda shu usulda yasalgan o'nlab o'yin butun dunyoga tarqaldi — ular server ham, o'rnatish ham talab qilmasdi. Hozir ham "single-file game" degan butun janr bor.
:::

:::test
1. HTML da javoblar tugmalari nega yo'q?
+ Ular JavaScript tomonidan yaratiladi
- Ular CSS ichida turadi
- Brauzer ularni o'zi qo'shadi
~ `createElement` va `appendChild` bilan sahifaga qo'shiladi.

2. `savollar[1].togri` nimani bildiradi?
+ Ikkinchi savolning to'g'ri javob raqamini
- Birinchi savolning matnini
- Savollar sonini
~ Massiv indeksi noldan boshlanadi: `[1]` — ikkinchi element.

3. `localStorage.setItem` ga son berilsa nima bo'ladi?
+ U matnga aylanib saqlanadi
- Xatolik beradi
- Son o'chib ketadi
~ Shuning uchun o'qishda `Number()` bilan qaytarish kerak.

4. `setTimeout(korsat, 900)` nima qiladi?
+ 0,9 sekunddan keyin `korsat` ni chaqiradi
- `korsat` ni 900 marta chaqiradi
- Kodni to'xtatib qo'yadi
~ Vaqt millisekundda beriladi; kod to'xtamaydi, navbatga qo'yiladi.

5. Nega javobdan keyin kechikish kerak?
+ Foydalanuvchi natijani ko'rib ulgurishi uchun
- Kod sekinroq ishlashi uchun
- Brauzer talab qiladi
~ Darhol o'tsa, to'g'ri yoki xato bo'lganini sezish qiyin.
:::

Uch bo'lim tugadi. Keyingisi — shu bilimlarni birlashtirib, o'zingizni ko'rsatadigan sahifa: portfolio.
