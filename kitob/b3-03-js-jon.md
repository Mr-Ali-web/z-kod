---
id: b3-03
nom: JavaScript — sahifaga jon
bolim: 3
bolimNomi: VEB
tartib: 3
vaqt: 22
xulosa: Elementni topish, hodisani ushlash va sahifa matnini o'zgartirish orqali sahifani interaktiv qilishni o'rganasiz.
---

Skelet tayyor, kiyim tayyor. Lekin tugma bosilganda hech narsa bo'lmayapti: sahifa — plakat, plakat esa javob bermaydi.

JavaScript aynan shu bo'shliqni to'ldiradi. U brauzer ichida ishlaydi va sahifadagi hamma narsaga — matnga, rangga, tugmaga — tega oladi.

## Uch qadam

Har qanday interaktivlik uch xil qadamdan iborat: **top → eshit → o'zgartir**.

```html
<p id="natija">Hali bosilmadi</p>
<button id="tugma">Bos meni</button>

<script>
  var tugma = document.getElementById('tugma');
  var natija = document.getElementById('natija');

  tugma.addEventListener('click', function () {
    natija.textContent = 'Bosildi!';
  });
</script>
```

Qatorlar bo'yicha:

- `document` — butun sahifa, JavaScript uchun "hujjat".
- `getElementById('tugma')` — shu `id` li elementni topib beradi. Topilmasa `null` qaytaradi — shuning uchun keyingi qatorlar "null" xatosini berishi mumkin.
- `addEventListener('click', ...)` — "shu elementga `click` bo'lsa, bu funksiyani ishlat".
- `textContent` — elementning **matn** qismi. Uni o'zgartirsangiz, ekrandagi matn darhol o'zgaradi.

`<script>` ni `</body>` dan oldin qo'yish odat: sahifa yuklanib bo'lgach kod ishga tushadi va elementlar allaqachon joyida bo'ladi.

## textContent va innerHTML

```js
natija.textContent = 'Salom';
natija.innerHTML = '<strong>Salom</strong>';
```

`textContent` matnni **so'zma-so'z** qo'yadi: `<strong>` yozsangiz, foydalanuvchi qavslarni ham ko'radi. `innerHTML` esa teg sifatida o'qiydi — qalin so'z chiqadi.

Qoida: foydalanuvchidan kelgan matnni **faqat** `textContent` bilan qo'ying. Aks holda kimdir izohga `<script>` yozib, sahifangizni boshqarib oladi. Bu — eng keng tarqalgan veb-xavfsizlik xatosi, XSS deb ataladi.

## O'zgaruvchi va funksiya

```js
var sanoq = 0;

function oshir() {
  sanoq = sanoq + 1;
  natija.textContent = sanoq + ' marta';
}

tugma.addEventListener('click', oshir);
```

Bu yerda `oshir` funksiya alohida yozilgan va `addEventListener` ga **nom bilan** berilgan (qavssiz — chaqirmaymiz, "eslab qol" deymiz).

`var`, `let`, `const` — uchalasi o'zgaruvchi yaratadi. Amaliy qoida: o'zgarmaydigan qiymatga `const`, o'zgaradiganga `let`. `var` eski uslub, lekin kitobning o'z kodida uchraydi — u bilan ham hammasi ishlaydi.

## Sahifadagi hodisalar

`click` — yagona hodisa emas:

```js
input.addEventListener('input', function () {
  natija.textContent = input.value;
});
```

- `click` — bosildi.
- `input` — maydonga yozilmoqda (har harfda).
- `submit` — forma yuborildi.
- `keydown` — klaviatura bosildi.

`input.value` — maydon ichidagi matn. `textContent` dan farqi: `value` — maydonning qiymati, `textContent` — oddiy elementning matni.

## Sinab ko'rish

Brauzerda `F12` (yoki o'ng tugma → "Tekshirish") — **DevTools**. U yerda:

- **Console** — JavaScript buyruqlarini to'g'ridan-to'g'ri yozib sinash mumkin: `document.title` deb yozib ko'ring.
- **Elements** — sahifaning tirik HTML daraxti.
- Xatolar shu panelda qizil chiqadi; JavaScript ishlamasa, birinchi qarash shu yerga.

`console.log('salom')` — o'zingizga xabar yozish usuli. Kod "ishlamayapti" deganda birinchi qadam: kerakli joyga `console.log` qo'yib, u yerga yetib kelayotganini tekshirish.

:::maslahat
`document.querySelector('.karta')` — klass, teg yoki murakkab selektor bo'yicha topadi: `querySelector('#royxat li:first-child')`. `getElementById` dan sekinroq, lekin ancha moslashuvchan. Ikkalasi ham bitta element qaytaradi; hammasini kerak bo'lsa `querySelectorAll` ishlatiladi va u ro'yxat qaytaradi.
:::

:::topshiriq
`men.html` ga bitta tugma qo'shing: har bosilganda sahifadagi hisoblagich bittaga oshsin. Keyin ikkinchi tugma qo'shib, hisobni nolga qaytarishni qiling. Uchinchi qadam: hisobni `localStorage.setItem` bilan saqlang va sahifa yangilanganda `localStorage.getItem` bilan tiklang — shunda o'zingiz ishlatayotgan saytning daraja tizimi qanday ishlashini ko'rasiz.
:::

:::bilasizmi
JavaScript ni 1995-yilda Brendan Eich 10 kunda yozgan — kompaniya rahbariyati "brauzerga qandaydir kichik til kerak" degandi. Nomi ham marketing hiylasi: o'sha paytda Java mashhur edi, shuning uchun "JavaScript" deb ataldi, holbuki ikkala tilning aloqasi yo'q. Bugun u dunyodagi eng ko'p ishlatiladigan dasturlash tili.
:::

:::test
1. Elementni `id` bo'yicha topish uchun qaysi usul ishlatiladi?
+ `document.getElementById('nom')`
- `document.getElement('nom')`
- `document.findId('nom')`
~ Aynan `getElementById` — bosh harflar bilan, chunki bu "Element" va "Id" so'zlari.

2. Tugma bosilishini qanday ushlaymiz?
+ `addEventListener('click', funksiya)`
- `addEvent('click')`
- `onClick(funksiya)`
~ `addEventListener` hodisa nomi va funksiya oladi.

3. Foydalanuvchi kiritgan matnni xavfsiz chiqarish uchun nima ishlatiladi?
+ `textContent`
- `innerHTML`
- `document.write`
~ `innerHTML` teglarni bajaradi, ya'ni XSS xavfi tug'diradi.

4. `input.value` nima beradi?
+ Maydon ichidagi matnni
- Elementning rangini
- Sahifa sarlavhasini
~ `value` — forma maydonining qiymati; oddiy elementlarda `textContent` ishlatiladi.

5. JavaScript xatolarini qayerda ko'rish mumkin?
+ Brauzer DevTools ichidagi Console panelida
- CSS faylida
- `head` tegida
~ F12 → Console: xatolar qizil, `console.log` xabarlari shu yerda.
:::

Endi uch qismni — HTML, CSS, JavaScript — bitta ishlaydigan narsaga birlashtiramiz.
