---
id: b2-01
nom: Takrorlash — for sikl
bolim: 2
bolimNomi: MANTIQ
tartib: 1
vaqt: 16
xulosa: Bir xil ishni ko'p marta takrorlashni, range bilan sanashni va sikl yordamida yig'indi hisoblashni o'rganasiz.
---

1-bo'limning oxirida bitta muammo qoldi. Uch savolli test sakkiz qator takrorlangan kod edi; yigirmata savol bo'lsa — yuz oltmish qator.

Kompyuterlar aynan takrorlash uchun yaratilgan. Ular bir xil ishni millionlab marta, zerikmasdan bajaradi. Buning uchun bitta buyruq bor: **sikl**.

## for — "har biri uchun"

Eng oddiy sikl shunday ko'rinadi:

```python
for i in range(3):
    print("Salom")
```

Uch marta `Salom` chiqadi. O'qilishi: "`range(3)` ichidagi har bir qiymat uchun `i` ni olib, pastdagi qatorni bajar".

`i` — sikl o'zgaruvchisi. U har aylanishda o'zgaradi:

```python
for i in range(3):
    print(i)
```

Natija: `0`, `1`, `2`. Uchtagacha sanadi, lekin **noldan** boshlanadi va **uchtani o'z ichiga olmaydi**. Bu eng ko'p chalkashtiradigan narsa, lekin sababi bor: `range(3)` "uchta qadam" degani, 0, 1, 2 — tamom.

## Chegarani tanlash

`range` ga ikkita son berish mumkin: bosh va oxir.

```python
for i in range(1, 6):
    print(i)
```

Natija: `1 2 3 4 5`. Oxirgi son (`6`) kirmaydi — bu ham ataylab shunday: `range(1, 6)` "1 dan boshlab, 6 gacha bormasdan" degani.

Uchinchi son — qadam:

```python
for i in range(1, 11, 2):
    print(i)
```

Natija: `1 3 5 7 9`. Ya'ni birdan boshlab, ikkitadan sakrab, o'ngacha.

Qadam manfiy ham bo'ladi:

```python
for i in range(3, 0, -1):
    print(i)
```

Natija: `3 2 1` — sanoq teskari.

## Siklni nima uchun ishlatamiz

Birinchi haqiqiy foydasi — yig'indi. 1 dan 10 gacha sonlarni qo'shamiz:

```python
jami = 0
for i in range(1, 11):
    jami += i
print(jami)
```

Natija: `55`.

Diqqat qiling: `jami = 0` siklning **tashqarisida**. Agar uni sikl ichiga yozsangiz, har aylanishda nolga qaytadi va natija doim oxirgi songa teng bo'ladi. Bu xato juda ko'p uchraydi.

## Sikl satr bo'ylab ham yuradi

```python
for harf in "kod":
    print(harf)
```

Natija: `k`, `o`, `d` — har biri alohida qatorda. Sababi: satr ham aslida ketma-ketlik.

## Sikl nomi mazmunli bo'lsin

`i` qisqa, lekin ma'nosi yo'q. Kod o'qiladigan bo'lishi uchun nomni mazmunli tanlang:

```python
savollar = 3
for savol in range(savollar):
    print("Savol raqami:", savol + 1)
```

Bu yerda `savol` — sikl ichida nima bilan ishlayotganingizni darhol ko'rsatadi. Olti oydan keyin o'z kodingizni o'qiganingizda buning qadriga yetasiz.

## Ichma-ich sikl

Sikl ichida sikl bo'lishi mumkin. Ko'paytirish jadvalining bir qismi:

```python
for qator in range(1, 4):
    for ustun in range(1, 4):
        print(qator * ustun, end=" ")
    print()
```

`end=" "` — `print` ga "qatorni tugatma, probel qo'y" deydi. Natijada uchta qator, har birida uchta son chiqadi.

:::ogoh
Sikl **hech qachon** tugamasligi mumkin. Misol uchun `for i in range(0):` — nol marta ishlaydi, bu xato emas, shunchaki bo'sh. Lekin noto'g'ri yozilgan shart bilan sikl abadiy aylanishi mumkin. Bunday holatda dastur "osilib qoladi" — terminalda `Ctrl + C` bilan to'xtatasiz.
:::

## Sikl va takrorlanishni yo'q qilish

1-bo'limdagi muammoga qaytamiz. Uch savol uchun sakkiz qator yozgandik. Endi savollar ro'yxat bo'lsa, sikl bilan bu qisqaradi:

```python
savollar = ["Poytaxt?", "7 * 8?", "Yilda nechta oy?"]
for savol in savollar:
    print("Savol:", savol)
```

Uch savol, o'ttiz savol — kod bir xil qoladi. **Mana shu — siklning butun kuchi: kod hajmi ma'lumot hajmiga bog'liq bo'lmaydi.**

Bu g'oyani keyingi boblarda yana uchratasiz, u dasturlashning eng asosiy fikrlaridan biri.

:::topshiriq
Uchta ish:

1. `range` bilan 1 dan 100 gacha bo'lgan juft sonlarni chiqaring (maslahat: qadamdan foydalaning).
2. 5 dan 1 gacha teskari sanang.
3. `jami` misolini o'zgartirib, 1 dan 100 gacha sonlar yig'indisini toping. Javob: `5050`.
:::

## Bob yakuni

`for` sikl — "har biri uchun" degani. `range` bilan sanaysiz, sikl ichida hisob yuritasiz, kodni ma'lumot hajmiga bog'liq qilmaysiz.

:::bilasizmi
1996 yilda Ariane 5 raketasi uchirilishidan 37 soniya o'tib portladi. Sabab — bitta son juda katta bo'lib, dastur uni saqlay olmadi. Zarar: taxminan 370 million dollar.
:::

:::test
1. `range(4)` qanday sonlarni beradi?
   + 0, 1, 2, 3
   - 1, 2, 3, 4
   - 0, 1, 2, 3, 4
   ~ range(n) noldan boshlanadi va n ni o'z ichiga olmaydi.
2. `range(1, 4)` qaysi sonlarni beradi?
   + 1, 2, 3
   - 1, 2, 3, 4
   - 0, 1, 2, 3
   ~ Boshlanish kiradi, oxiri kirmaydi.
3. `for i in range(1, 11): jami += i` da `jami = 0` qayerda yozilishi kerak?
   + siklning tashqarisida, undan oldin
   - sikl ichida, birinchi qatorda
   - umuman kerak emas
   ~ Ichida yozilsa, har aylanishda nolga qaytadi va yig'indi yo'qoladi.
4. `range(10, 0, -2)` birinchi uchta soni?
   + 10, 8, 6
   - 10, 9, 8
   - 8, 6, 4
   ~ Manfiy qadam teskari sanaydi.
5. Nega sikl kodni qisqartiradi?
   + kod ma'lumot soniga bog'liq bo'lmaydi
   - Python tezroq ishlaydi
   - xatolar kamayadi
   ~ Uch savol ham, uch yuz savol ham — bir xil kod.
:::
