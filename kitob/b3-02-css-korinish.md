---
id: b3-02
nom: CSS — sahifaning ko'rinishi
bolim: 3
bolimNomi: VEB
tartib: 2
vaqt: 20
xulosa: Selektor, klass va quti modeli bilan sahifaga rang, shrift va joylashuv berishni, tokenlar bilan bir xil uslubni saqlashni o'rganasiz.
---

O'tgan bobdagi `men.html` ni telefonda ochgan bo'lsangiz, hammasi bir ustunga tushib ketgan, shrift brauzerning standart shrifti, hech qanday rang yo'q. HTML "nima" ekanini aytadi; **qanday ko'rinishini** aytmaydi.

Aynan shu ikkinchi ish uchun CSS bor — Cascading Style Sheets, "kaskadli uslublar jadvali".

## Bitta qoida — uch qism

```css
p {
  color: #1a1a1a;
  font-size: 18px;
}
```

- `p` — **selektor**: qaysi elementga tegishli.
- `color` — **xususiyat**: nima o'zgaradi.
- `#1a1a1a` — **qiymat**.

Format doim bir xil: `xususiyat: qiymat;` — oxirida nuqta-vergul, ichida ikki nuqta.

CSS ni uch joyda yozish mumkin, lekin amalda faqat bittasi ishlatiladi:

```html
<head>
  <link rel="stylesheet" href="uslub.css">
</head>
```

Alohida fayl. Sababi oddiy: bitta `uslub.css` o'nlab sahifaga xizmat qiladi, brauzer uni keshlaydi va rangni bir joydan o'zgartirsangiz hamma sahifa yangilanadi.

## Klass — eng ko'p ishlatiladigan qurol

Teg bo'yicha tanlash kamdan-kam kerak. Ko'pincha "shu **tur**dagi" element kerak bo'ladi:

```html
<p class="eslatma">Dars ertaga boshlanadi.</p>
```

```css
.eslatma {
  background: #fff7d6;
  border-left: 4px solid #f0b400;
  padding: 12px 16px;
}
```

Nuqta — "klass" degani. Bitta klassni o'nlab elementga berish mumkin, bitta elementga esa bir nechta klass: `class="eslatma katta"`.

`#id` ham bor, lekin id **sahifada faqat bitta** bo'lishi kerak. Uslub uchun deyarli har doim klass ishlatiladi — keyin JavaScript `id` ni "top" deb ishlatadi.

## Quti modeli

Har bir element — to'rtburchak quti, va uning ichida to'rt qatlam bor:

```css
.karta {
  padding: 16px;              /* ichki bo'sh joy */
  border: 1px solid #ddd;     /* chegara */
  margin: 24px 0;             /* tashqi bo'sh joy */
}
```

- `padding` — matn bilan chegara orasidagi bo'shliq. Qutini "nafas oladigan" qiladi.
- `border` — chegara chizig'i.
- `margin` — qo'shni elementlardan uzoqlik.

Eng ko'p uchraydigan muammo: "nega bu quti kengroq chiqdi?". Chunki standart holda `width` faqat **ichki** qismni hisoblaydi, `padding` va `border` ustiga qo'shiladi. Yechim — bitta qator, uni har loyihada birinchi bo'lib yozish odat tusiga kiradi:

```css
* { box-sizing: border-box; }
```

Endi `width: 320px` — rostdan 320 piksel, hammasi ichida.

## Joylashuv: flexbox

Elementlarni yonma-yon qo'yish uchun eng oddiy yo'l:

```css
.qator {
  display: flex;
  gap: 16px;
}
```

Ichidagi har bir element yonma-yon turadi, `gap` esa orasidagi masofani beradi. Markazga tekislash:

```css
.qahramon {
  display: flex;
  flex-direction: column;   /* ustun bo'ylab */
  align-items: center;      /* gorizontal markaz */
  justify-content: center;  /* vertikal markaz */
  min-height: 60vh;
  text-align: center;
}
```

`flex-direction` o'qni almashtiradi: `row` — yonma-yon (standart), `column` — ustma-ust. `align-items` va `justify-content` shu o'qqa qarab ishlaydi — shuning uchun ularni yodlash o'rniga "o'q qaysi tomonga?" deb so'rash foydaliroq.

## Tokenlar — bir xil uslubning siri

Sahifada o'nta turli kulrang paydo bo'lsa, u "dizayn" emas, "tartibsizlik" bo'ladi. Yechim — qiymatlarni bir joyda nomlash:

```css
:root {
  --fon: #0b0e0c;
  --matn: #e8efe9;
  --asosiy: #b7f24a;
  --radius: 14px;
}

.tugma {
  background: var(--asosiy);
  border-radius: var(--radius);
  color: var(--fon);
}
```

Endi brendni o'zgartirmoqchi bo'lsangiz — bitta qatorni o'zgartirasiz. Bu kitobning o'zi ham shunday yozilgan: ranglar `:root` da turadi.

## Telefon uchun

Katta ekranda chiroyli bo'lgan narsa telefonda tor bo'lib qoladi. Media query shu lahzada ishlaydi:

```css
.qator { display: flex; gap: 16px; }

@media (max-width: 700px) {
  .qator { flex-direction: column; }
}
```

O'qilishi: "ekran 700 pikseldan tor bo'lsa, quyidagilarni qo'lla". Bir qoida — telefonda ustma-ust, kompyuterda yonma-yon.

:::ogoh
`width: 100vw` va `height: 100vh` ni ehtiyotkorlik bilan ishlating: mobil brauzerlarda manzil satri yig'ilganda `vh` o'zgaradi va sahifa sakraydi. Balandlik uchun `min-height: 100dvh` ishonchliroq.
:::

:::topshiriq
`men.html` ga `uslub.css` ulang va uch narsa qiling: sahifa fonini o'zgartiring, `h1` ga boshqa shrift va o'lcham bering, qiziqishlar ro'yxatini `display: flex` bilan yonma-yon kartochkalarga aylantiring. Keyin brauzer oynasini toraytirib ko'ring — kartochkalar qachon buziladi? Media query bilan tuzating.
:::

:::bilasizmi
CSS 1996-yilda taklif qilingan va dastlab dizaynerlar uni yomon ko'rgan: "biz jadval bilan ham chiroyli qila olamiz" deganlar. O'sha yili "CSS Zen Garden" degan sayt chiqdi — u bitta HTML faylni o'nlab butunlay boshqa ko'rinishda ko'rsatdi va "HTML o'zgarmasa ham, sahifa butunlay boshqacha bo'lishi mumkin" degan g'oyani isbotladi.
:::

:::test
1. CSS da qaysi qism "nima o'zgaradi" ni bildiradi?
+ `color` kabi xususiyat nomi
- `p` kabi selektor
- `#1a1a1a` kabi qiymat
~ Selektor — kimga, xususiyat — nima, qiymat — qanday.

2. Klass selektori CSS da qanday yoziladi?
+ `.eslatma`
- `#eslatma`
- `eslatma`
~ Nuqta — klass, panjara — id. Teg nomi nuqtasiz yoziladi.

3. `box-sizing: border-box` nima qiladi?
+ `width` ichiga padding va borderni ham qo'shadi
- Elementni markazga tekislaydi
- Chegarani o'chiradi
~ Usiz `width: 320px` + `padding: 16px` — jami 352 piksel bo'lib chiqadi.

4. `display: flex` berilgan qutining ichidagi elementlar qanday turadi?
+ Standart holda yonma-yon
- Doim ustma-ust
- Faqat markazda
~ `row` — standart yo'nalish; ustma-ust kerak bo'lsa `flex-direction: column`.

5. Media query nima uchun ishlatiladi?
+ Ekran o'lchamiga qarab boshqa uslub qo'llash uchun
- Ranglarni saqlash uchun
- HTML ni tekshirish uchun
~ `@media (max-width: 700px)` — tor ekranda qo'shimcha qoidalar.
:::

Keyingi bobda sahifa **harakatlanadi**: tugma bosilganda nima bo'lishini JavaScript aytadi.
