---
id: b5-02
nom: Prompt — savolni to'g'ri berish
bolim: 5
bolimNomi: AI
tartib: 2
vaqt: 18
xulosa: Rol, vazifa, kontekst, format va cheklov bilan aniq natija oladigan prompt yozishni o'rganasiz.
---

Bir xil model bir odamga ajoyib javob, boshqasiga foydasiz javob beradi. Farq modelda emas — **savolda**.

Prompt — bu dasturlash tili bo'lmagan buyruq fayli. Unda uch narsa aniq bo'lishi kerak: kim, nima, qanday shaklda.

## Yomon va yaxshi

Yomon:

```
kod yozib ber
```

Model nima yozishni bilmaydi: qaysi til, nima uchun, qanday kirish? U taxmin qiladi — va taxmin odatda eng "o'rtacha" variant bo'ladi.

Yaxshi:

```
Rol: sen Python o'qituvchisisan, 13-16 yoshli o'quvchilarga tushuntirasan.

Vazifa: foydalanuvchidan son olib, uning juft yoki toq ekanini aytadigan funksiya yoz.

Shartlar:
- faqat standart kutubxona, tashqi paket yo'q
- funksiya nomi: juft_toq
- izohlar o'zbek tilida, qisqa
- xato kiritishni ham hisobga ol

Format: faqat kod, keyin 3 qatorli tushuntirish.
```

Solishtiring: birinchisi taxmin, ikkinchisi — topshiriq.

## Besh qism

1. **Rol.** "Sen ... san." Rol ohangni va bilim darajasini belgilaydi: "sen qattiqqo'l kod tekshiruvchisisan" va "sen sabrli o'qituvchisan" — ikki xil javob.
2. **Vazifa.** Bitta aniq fe'l: yoz, tushuntir, tuzat, qisqartir, tarjima qil.
3. **Kontekst.** Kod, xato matni, maqsad, kim uchun. Kontekstsiz model taxmin qiladi.
4. **Format.** Jadval, ro'yxat, JSON, faqat kod. Ko'rsatmasangiz, u o'zi tanlaydi.
5. **Cheklov.** "500 so'zdan oshmasin", "izoh yozma", "kutubxona ishlatma". Cheklov sifatsiz javobni kesadi.

## Misol: xatoni tushuntirish

```
Mana xato:

Traceback (most recent call last):
  File "bot.py", line 12, in <module>
    print(malumot["harorat"])
KeyError: 'harorat'

Mana kod:
malumot = javob.json()
print(malumot["harorat"])

Nima uchun xato bo'lyapti va uni qanday tuzataman? Javobni qisqa yoz,
to'liq kodni qayta yozma — faqat o'zgarishi kerak bo'lgan qatorni ko'rsat.
```

Bu promptda uchta narsa bor: to'liq xato, tegishli kod, aniq savol. Model "KeyError nima" degan umumiy ma'ruza o'qimaydi — muammoning o'zini hal qiladi.

## Misollar bilan o'rgatish

Model bir misoldan naqshni ushlaydi. Shuning uchun "formatga misol qilib ko'rsatish" juda samarali:

```
Mana format namunasi:

Kirish: 12
Chiqish: {"son": 12, "juft": true}

Endi shu formatda qaytar: 7
```

Buni **few-shot** deyishadi. Uzun tushuntirishdan ko'ra bitta misol ko'proq ishlaydi.

## Ketma-ket o'ylash

Murakkab masalada "javobni darhol ber" degan prompt yomon natija beradi. Buning o'rniga:

```
Avval qadamlarni sanab chiq, keyin xulosa yoz.
```

Bu **chain-of-thought** — model qadamlab fikrlaydi va xatosi kamayadi. Lekin kod yozdirishda bu har doim ham kerak emas: ba'zan uzoq "o'ylash" kodni yomonlashtiradi.

## Prompt — dasturlashdagi fayl

Katta loyihalarda prompt alohida faylga yoziladi, kodga yopishib ketmaydi:

```
prompts/tushuntir.txt
```

Sababi: uni o'zgartirish, sinash va versiyalash oson bo'ladi. Kod o'zgarmaydi, faqat matn. Bu "prompt engineering" ning amaliy tomoni.

## Tekshirish odati

Prompt yaxshilanganda natija **o'lchanishi** kerak. Beshta tipik savol tuzib oling, har prompt o'zgarishidan keyin shu beshtasida sinang. "Yaxshiroq tuyuldi" — o'lchov emas.

:::maslahat
Javob sifatsiz bo'lsa, birinchi navbatda promptni o'zgartiring, keyin modelni. Ko'p hollarda muammo modelda emas, cheklov yoki format yozilmaganida bo'ladi. Ikkinchi urinishda "avvalgisi juda uzun edi, qisqaroq va faqat kod" deb aniq aytsangiz, natija keskin yaxshilanadi.
:::

:::topshiriq
Bitta vazifani uch xil prompt bilan bajaring: (1) qisqa savol; (2) rol + format qo'shilgan; (3) rol + format + misol + cheklov. Uchala javobni yonma-yon qo'yib solishtiring. Qaysi biri ishlatishga tayyor? Farqni bir gapda yozib qo'ying.
:::

:::bilasizmi
"Prompt engineering" atamasi 2022-yilda ommalashdi, lekin g'oya eski: 2020-yilda GPT-3 chiqqanda tadqiqotchilar bir xil modelga turli savollar berib, natija keskin farq qilishini ko'rishgan. Eng mashhur topilma — "keling qadamlab o'ylaymiz" degan qisqa ibora mantiqiy masalalarda aniqlikni sezilarli oshirgan.
:::

:::test
1. Promptning eng muhim qismi nima?
+ Aniq vazifa va kontekst
- Uzunligi
- Chiroyli yozilishi
~ Model taxmin qilmasligi uchun vazifa, kontekst va format kerak.

2. "Rol" nima uchun yoziladi?
+ Ohang va bilim darajasini belgilash uchun
- Modelni tezlashtirish uchun
- Kodni qisqartirish uchun
~ "Sen qattiqqo'l tekshiruvchisan" va "sen sabrli o'qituvchisan" — ikki xil javob.

3. Few-shot nima?
+ Formatni misol bilan ko'rsatish
- Modelni qayta o'qitish
- Savolni takrorlash
~ Bitta misol uzun tushuntirishdan samaraliroq.

4. Xato haqida so'raganda nima yuborish kerak?
+ To'liq xato matni va tegishli kod
- Faqat "ishlamayapti" deb yozish
- Faqat fayl nomi
~ Xato matni muammoning joyini aniq ko'rsatadi.

5. Prompt yaxshilanganini qanday bilasiz?
+ Oldindan tuzilgan savollar to'plamida sinab
- Javob uzun bo'lganiga qarab
- Model maqtaganiga qarab
~ O'lchovsiz "yaxshiroq tuyuldi" — ishonchsiz xulosa.
:::

Keyingi bobda AI ni o'z kodingizga ulaymiz — API orqali.
