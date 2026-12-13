---
id: b3-01
nom: HTML — sahifaning skeleti
bolim: 3
bolimNomi: VEB
tartib: 1
vaqt: 18
xulosa: Brauzer nimani ko'rsatishini teglar bilan tasvirlashni, sarlavha, matn, ro'yxat va havola yasashni o'rganasiz.
---

2-bo'limning oxirida 20 savolli test yozdingiz. U ishlaydi — lekin faqat qora oynada. Do'stingizga ko'rsatish uchun terminal ochish kerak, Python o'rnatilgan bo'lishi kerak, faylni topib berish kerak. Amalda hech kim bunday qilmaydi.

Veb buning teskarisi: bitta fayl, ikki marta bosish — va sahifa hammada, telefonda ham, planshetda ham ochiladi.

## HTML — dasturlash tili emas

HTML — HyperText Markup Language, ya'ni "belgilash tili". Unda sikl yo'q, hisob-kitob yo'q, o'zgaruvchi yo'q. U faqat bitta ish qiladi: aytadi **nima nima ekanini** — "bu sarlavha", "bu matn", "bu havola". Brauzer shu ko'rsatmalarga qarab chizadi.

Ko'rsatmalar **teg** deb ataladi. Teg — burchakli qavs ichidagi so'z: `p`, `h1`, `a`. Ko'p teglar juft bo'ladi: ochilish `<p>` va yopilish `</p>` — farqi bitta qiya chiziqda.

```html
<p>Salom, dunyo!</p>
```

Brauzer `<p>` ni ekranga chiqarmaydi. U shuni tushunadi: "buni alohida paragraf qilib chiz". Shuning uchun sahifada faqat "Salom, dunyo!" ko'rinadi.

## Eng kichik ishlaydigan sahifa

:::rasm assets/rasm/html-skelet.jpg | HTML — ko'rinadigan narsa emas, ko'rinishning chizmasi.

```html
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <title>Mening sahifam</title>
</head>
<body>
  <h1>Salom!</h1>
  <p>Men kod yozishni o'rganyapman.</p>
</body>
</html>
```

Qatorlar bo'yicha:

- `<!DOCTYPE html>` — brauzerga birinchi salom: "bu zamonaviy HTML". Usiz ham ishlaydi, lekin ba'zi narsalar eski rejimda chiziladi.
- `<html lang="uz">` — butun hujjat. `lang` — sahifa tili; uni ekran o'quvchilar va qidiruv tizimlari o'qiydi.
- `<head>` — **ko'rinmaydigan** qism: sozlamalar, tabdagi yozuv, keyin CSS.
- `<title>` — brauzer tabida chiqadigan matn. Bu sahifadagi eng katta "reklama": xatcho'plarda ham shu ko'rinadi.
- `<body>` — ko'rinadigan hamma narsa.

`charset="utf-8"` bitta qator, lekin butun kitobingizni qutqaradi. Usiz `o'`, `g'`, `—` kabi belgilar buzuq chiqadi: `O'zbekiston` o'rniga `OÄŸzbekiston`.

## Teglar daraxt bo'lib joylashadi

```html
<body>
  <h1>Mening kunim</h1>
  <p>Bugun <strong>uch</strong> narsa qildim:</p>
  <ul>
    <li>Kitob o'qidim</li>
    <li>Kod yozdim</li>
    <li>Do'stimga ko'rsatdim</li>
  </ul>
</body>
```

- `h1` — eng katta sarlavha. Sahifada bittadan ko'p `h1` bo'lmasin.
- `p` — paragraf.
- `strong` — muhim so'z, qalin chiqadi. Bu "ko'rinish" emas, "ma'no": ekran o'quvchi uni ovozini kuchaytirib o'qiydi.
- `ul` — tartibsiz ro'yxat (unordered list), `li` — uning elementi. Tartib kerak bo'lsa `ol` ishlatiladi.

Eng muhim qoida: teglar **noto'g'ri kesishmaydi**. Har teg o'z ichida yopiladi, xuddi qavslar kabi.

```html
<p><strong>to'g'ri</strong></p>
<p><strong>noto'g'ri</p></strong>
```

Ikkinchi misol brauzerda "ishlab ketadi" — brauzer kechirimli. Lekin keyin CSS qo'shganingizda sahifa kutilmaganda buziladi. Shu sababli tartibni boshidanoq saqlang.

## Atributlar — tegga sozlama

Tegga qo'shimcha ma'lumot berish uchun **atribut** yoziladi: teg nomidan keyin, `nom="qiymat"` ko'rinishida.

```html
<a href="https://example.com">Misol sayt</a>
<img src="rasm.jpg" alt="Tog' manzarasi">
```

- `<a>` — havola. `href` qayerga olib borishini aytadi. `a` — anchor, "langar".
- `<img>` — rasm. `src` fayl manzili, `alt` esa rasm chiqmasa (yoki ko'zi ko'rmaydigan odam uchun) o'qiladigan matn.
- `<img>` yopilmaydi — bu **bo'sh teg**: ichiga boshqa narsa solinmaydi.

`alt` ni bo'sh qoldirmang. Ekran o'quvchi dastur uchun rasm haqidagi yagona ma'lumot — shu. "rasm.jpg" emas, "Tog'da quyosh chiqishi" deb yozing.

## Birinchi faylingiz

1. `salom.html` nomli fayl yarat. Oddiy matn muharririda (VS Code, Notepad, hatto TextEdit — "Oddiy matn" rejimida).
2. Yuqoridagi kodni ichiga yoz va saqla.
3. Faylni brauzerga sudrab tashla yoki ikki marta bos.

Manzil satrida `file:///...` ko'rasiz. Bu internet emas — bu o'z kompyuteringiz. Sahifa internetga chiqmasdan ham ishlaydi, chunki brauzer — HTML ni o'qiy oladigan dastur, xolos.

Keyingi ish jarayoni doim shunday bo'ladi: **yoz → saqla → brauzerda yangila (Cmd+R yoki F5)**. Bir kunda yuzlab marta takrorlanadi. Bu zerikarli emas — bu "jonli" his: kichik o'zgarish, darhol natija.

:::maslahat
Fayl nomida bo'sh joy va o'zbekcha harf ishlatmang. `mening-sahifam.html` — yaxshi; `Mening sahifam.html` — muammo. Katta-kichik harf ham muhim: `Rasm.jpg` va `rasm.jpg` — ikki xil fayl, va ba'zi tizimlar buni sezmaydi.
:::

## Nega aynan HTML

Chunki har bir sayt — shu skelet. Instagram ham, YouTube ham, davlat xizmatlari portali ham brauzerga oxir-oqibat HTML yuboradi. JavaScript keyin uni o'zgartiradi, CSS keyin uni chiroyli qiladi — lekin poydevor shu.

Skeletni bilmasangiz, "nega bu tugma bu yerda turibdi?" degan savolga javob yo'q. Bilganingizda esa siz saytni **o'qiysiz**, taxmin qilmaysiz.

:::topshiriq
`men.html` fayl yaratib, o'zingiz haqingizda sahifa yasang: ismingiz `h1` da, ikki-uch paragraf `p` da, qiziqishlaringiz `ul` ro'yxatida, sevimli saytingiz esa `a` havolasida. Keyin telefoningizda ham ochib ko'ring — faylni o'zingizga Telegram orqali yuborib, brauzerda ochsangiz bo'ladi. Telefonda hammasi bir ustunga tushib ketganini ko'rasiz; bu normal, keyingi bobda tuzatamiz.
:::

:::bilasizmi
HTML ni 1991-yilda Tim Berners-Lee o'ylab topgan. Sabab juda amaliy edi: CERN dagi turli kompyuterlar bir-birining hujjatini o'qiy olmasdi. U bitta umumiy format taklif qildi — va dunyodagi birinchi veb-sahifa shunday paydo bo'ldi. O'sha sahifa bugun ham internetda turadi.
:::

:::test
1. `<h1>` tegi nima uchun kerak?
+ Eng katta sarlavhani belgilash uchun
- Rasm qo'shish uchun
- Havola yasash uchun
~ `h1` — heading 1, ya'ni sarlavha. Rasm uchun `img`, havola uchun `a`.

2. Brauzerda ko'rinadigan qism qaysi teg ichida turadi?
+ `body`
- `head`
- `title`
~ `head` — ko'rinmaydigan sozlamalar; `title` esa tabdagi yozuv.

3. `<img>` tegida ko'zi ko'rmaydigan odam uchun muhim atribut qaysi?
+ `alt`
- `href`
- `lang`
~ `alt` — rasmning matnli tavsifi. `href` havolada, `lang` esa `html` tegida ishlatiladi.

4. Tekshiruvchi xato deb hisoblaydigan yozuv qaysi?
+ `<p><strong>matn</p></strong>`
- `<p><strong>matn</strong></p>`
- `<ul><li>matn</li></ul>`
~ Teglar bir-birining ustiga noto'g'ri kesishmaydi: ichkaridagi avval yopiladi.

5. `meta charset="utf-8"` nima uchun kerak?
+ O'zbekcha harflar buzilib chiqmasligi uchun
- Sahifa internetga ulanishi uchun
- Rasm yuklanishi uchun
~ Kodlashni ko'rsatmasangiz `o'` va `g'` kabi belgilar buzuq chiqadi.
:::

Keyingi bobda sahifaga rang, shrift va joylashuv beramiz — HTML skelet ustiga kiyim kiydiramiz.
