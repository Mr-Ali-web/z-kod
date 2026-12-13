---
id: b2-02
nom: Shart bilan takrorlash — while
bolim: 2
bolimNomi: MANTIQ
tartib: 2
vaqt: 15
xulosa: while, break va continue bilan ishlashni, hamda cheksiz sikl xatosidan qutulishni o'rganasiz.
---

`for` sikl "shuncha marta takrorla" deydi. Lekin ba'zan oldindan bilmaysiz — **qachon tugashini shart hal qilsa** yaxshi.

Masalan: "foydalanuvchi to'g'ri parol kiritmaguncha so'ra". Necha marta urinishini kim biladi?

Buning uchun `while` bor.

## while — "shu shart bajarilguncha"

```python
urinish = 0
while urinish < 3:
    urinish += 1
    print("Urinish:", urinish)
```

O'qilishi: "`urinish < 3` bo'lguncha — ya'ni shart `True` bo'lguncha — sikl ichidagi kodni bajar".

Farqi shu: `for` — ma'lum sonda, `while` — shartga qarab.

## Cheksiz sikl — va undan qutulish

Eng ko'p uchraydigan xato: shart hech qachon `False` bo'lmaydi.

```python-xato
urinish = 0
while urinish < 3:
    print("Urinish:", urinish)
```

Bu yerda `urinish` o'zgarmaydi, shart doim `True` — dastur abadiy ishlaydi va terminal "osilib qoladi". Yechim ikki xil: sikl ichida shartni o'zgartiruvchi qator yozish (`urinish += 1`) yoki `break` ishlatish.

Agar allaqachon cheksiz siklga tushib qolgan bo'lsangiz — terminalda `Ctrl + C` bosing.

## break — siklni darhol to'xtat

```python
for i in range(1, 100):
    if i == 4:
        break
    print(i)
```

Natija: `1 2 3`. To'rtinchi qadamda `break` ishlaydi va sikl butunlay tugaydi — 100 gacha bormaydi.

`break` `while True` bilan juda ko'p ishlatiladi:

```python
son = 0
while True:
    son += 1
    if son == 3:
        break
print("To'xtadi:", son)
```

`while True:` — "abadiy aylan". Sikl ichida `break` bo'lgani uchun u uchinchi aylanishda to'xtaydi. Bu usul "avval bajar, keyin shartni tekshir" degan mantiq uchun qulay — masalan, foydalanuvchi javobini kutishda.

## continue — bu qadamni o'tkazib yubor

```python
for i in range(1, 6):
    if i % 2 == 0:
        continue
    print(i)
```

Natija: `1 3 5`. `continue` "shu aylanishni tashlab, keyingisiga o't" degani. Juft sonlar o'tkazib yuboriladi, lekin sikl to'xtamaydi.

`break` va `continue` orasidagi farq:

- `break` — sikl **tugaydi**
- `continue` — faqat **shu qadam** tugaydi, sikl davom etadi

## Amaliy misol: parol

```python
parol = ""
urinish = 0
javoblar = ["1111", "2222", "1234"]

while parol != "1234" and urinish < 3:
    parol = javoblar[urinish]
    urinish += 1

print(f"{urinish} urinishda topildi")
```

Natija: `3 urinishda topildi`. Shart ikki qismdan iborat va ikkisi ham `and` bilan bog'langan — sikl **ikkalasi ham** bajarilganda davom etadi. Bu "yoki parol topildi, yoki urinish tugadi" degan mantiqni beradi.

:::ogoh
Shartni teskari yozish eng ko'p uchraydigan mantiqiy xato. `while parol != "1234"` — "parol hali to'g'ri emas". Agar `==` yozsangiz, sikl darhol to'xtaydi va hech narsa bo'lmaydi.
:::

:::maslahat
`while` bilan ehtiyot bo'ling: sikl ichida **nimadir o'zgarishi** shart, aks holda cheksiz aylanish xavfi bor. Har safar "bu sikl qanday shartda to'xtaydi?" deb so'rang.
:::

:::topshiriq
1. `1` dan boshlab, sonni har qadamda ikkiga ko'paytirib chiqaring — `1000` dan oshganda to'xtasin (`break` bilan yoki shart bilan).
2. `for` sikl bilan `1` dan `20` gacha sonlardan faqat `3` ga bo'linadiganlarini chiqaring (`continue` bilan).
:::

## Bob yakuni

`while` — shartga bog'liq takrorlash. `break` — to'xtatish, `continue` — qadamni o'tkazib yuborish. Uchtasi birgalikda deyarli har qanday takrorlanish mantiqini yozishga yetadi.

:::bilasizmi
Siz ishlatadigan deyarli har bir server — pochtangiz, ijtimoiy tarmoq, bank ilovasi — ichida `while True` sikli bor. U to'xtamaydi, chunki to'xtasa, xizmat ham to'xtaydi.
:::

:::test
1. `while` va `for` orasidagi asosiy farq?
   + for ma'lum sonda, while shartga qarab takrorlaydi
   - while tezroq ishlaydi
   - for faqat sonlar bilan ishlaydi
   ~ while tugashini shart hal qiladi.
2. Cheksiz siklning eng ko'p sababi?
   + sikl ichida shartni o'zgartiruvchi qator yo'qligi
   - break yozilmagan
   - range noto'g'ri berilgan
   ~ Shart doim True bo'lib qoladi.
3. `break` nima qiladi?
   + siklni butunlay to'xtatadi
   - bitta qadamni o'tkazadi
   - dasturni qayta boshlaydi
   ~ continue esa faqat shu qadamni tashlaydi.
4. `while parol != "1234"` shartining ma'nosi?
   + parol hali to'g'ri bo'lmaguncha davom et
   - parol to'g'ri bo'lguncha davom et
   - parolni tekshirma
   ~ `!=` — "teng emas".
5. `continue` bajarilganda nima bo'ladi?
   + siklning qolgan qismi tashlanadi, keyingi aylanish boshlanadi
   - sikl tugaydi
   - dastur to'xtaydi
   ~ Faqat shu qadam o'tkazib yuboriladi.
:::
