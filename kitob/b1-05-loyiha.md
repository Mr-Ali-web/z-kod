---
id: b1-05
nom: Loyiha — "Tanishuv testi"
bolim: 1
bolimNomi: START
tartib: 5
vaqt: 25
xulosa: Birinchi to'liq dasturingizni yozasiz: savol beradigan, ball sanaydigan va baho chiqaradigan test.
---

Bu bob nazariya emas. Bu — loyiha. Oxirida ishlaydigan, do'stlaringizga ko'rsatish mumkin bo'lgan dastur bo'ladi.

Vazifa: **"Tanishuv testi"** — uchta savol beradi, javoblarni tekshiradi va oxirida ball chiqaradi.

Buning uchun bitta yangi narsa kerak: `if`.

## if — qaror qabul qilish

Dasturning butun "aqli" shu so'zda. Tuzilishi:

```python
yosh = 20

if yosh >= 18:
    print("Ruxsat berildi")
else:
    print("Ruxsat berilmadi")
```

O'qilishi: "agar yosh 18 dan katta yoki teng bo'lsa — birinchi qatorni bajar, aks holda — ikkinchisini".

Uchta muhim detal:

- **Ikki nuqta** (`:`) shart qatorining oxirida albatta bo'ladi
- **Chekinish** (4 probel) — `if` ichidagi kod
- **`>=`** — "katta yoki teng". Shunchaki `>` emas, diqqat qiling

Taqqoslash belgilari: `>` katta, `<` kichik, `>=` katta yoki teng, `<=` kichik yoki teng, `==` teng, `!=` teng emas.

`=` va `==` ni aralashtirmang. `=` — qiymat solish. `==` — solishtirish va javob `True`/`False`.

Bir nechta variant kerak bo'lsa:

```python
ball = 2

if ball == 3:
    print("Ajoyib")
elif ball == 2:
    print("Yaxshi")
else:
    print("Yana urinib ko'ring")
```

`elif` — "aks holda, agar". Ular ketma-ket tekshiriladi va **birinchi** mos kelgani bajariladi, qolganlari o'tkazib yuboriladi.

## Loyihaning rejasi

Katta dastur birdan yozilmaydi. Avval qog'ozda reja:

1. Foydalanuvchidan ism so'ra
2. `ball` nomli hisoblagichni 0 ga tengla
3. Birinchi savolni ber, javobni tekshir, to'g'ri bo'lsa ballga 1 qo'sh
4. Ikkinchi va uchinchi savol uchun ham shunday
5. Ball asosida baho chiqar

Bu — dasturlashning asl ishi. Kod yozish oxirgi qadam.

## Kod

`test.py` faylini yarating:

```python
ism = input("Ismingiz: ")
ball = 0

print("\n1-savol. O'zbekiston poytaxti qaysi shahar?")
j = input("Javob: ")
if j.lower() == "toshkent":
    ball = ball + 1
    print("To'g'ri!")

print("\n2-savol. 7 * 8 nechchi?")
j = input("Javob: ")
if j == "56":
    ball = ball + 1
    print("To'g'ri!")

print("\n3-savol. Bir yilda nechta oy bor?")
j = input("Javob: ")
if j == "12":
    ball = ball + 1
    print("To'g'ri!")

print(f"\n{ism}, siz {ball}/3 ball to'pladingiz.")

if ball == 3:
    print("Zo'r! Sizda mantiq kuchli.")
elif ball == 2:
    print("Yaxshi! Yana bir urinish.")
else:
    print("Hechqisi yo'q — hammasi shu yerdan boshlanadi.")
```

Uchta yangi narsa bor:

- `\n` — yangi qator. Chiqishni bo'sh joy bilan ajratadi.
- `j.lower()` — javobni kichik harflarga aylantiradi. Shunda `Toshkent` ham, `TOSHKENT` ham to'g'ri hisoblanadi.
- `ball = ball + 1` — "hozirgi ballga bittasini qo'shib, yana ballga sol". Bu shunchalik ko'p ishlatiladiki, uning qisqa shakli bor: `ball += 1`. Ikkisi bir xil.

Ishga tushiring:

```matn
python test.py
```

## Sinab ko'rish uchun variant

Agar hozir `input` bilan ovora bo'lishni xohlamasangiz, quyidagi variantni ishga tushiring — u xuddi shu mantiq, lekin javoblar oldindan berilgan:

```python
ism = "Sardor"
ball = 0

j1 = "toshkent"
if j1.lower() == "toshkent":
    ball += 1

j2 = "48"
if j2 == "56":
    ball += 1

j3 = "12"
if j3 == "12":
    ball += 1

print(f"{ism}, siz {ball}/3 ball to'pladingiz.")

if ball == 3:
    print("Zo'r! Sizda mantiq kuchli.")
elif ball == 2:
    print("Yaxshi! Yana bir urinish.")
else:
    print("Hechqisi yo'q — hammasi shu yerdan boshlanadi.")
```

Natija: `Sardor, siz 2/3 ball to'pladingiz.` va `Yaxshi! Yana bir urinish.`

## Nima ishlamaydi va nega

**Birinchi muammo.** Foydalanuvchi `Toshkent ` deb yozsa (oxirida probel bilan) — javob noto'g'ri hisoblanadi. Yechim: `j.strip().lower()`. `strip()` bosh va oxirdagi bo'sh joylarni olib tashlaydi. Buni keyingi bo'limda to'g'ri hal qilamiz.

**Ikkinchi muammo.** Agar foydalanuvchi `56` o'rniga `besh ming` deb yozsa? Dastur barbod bo'lmaydi, shunchaki noto'g'ri javob deb hisoblaydi. Bu ham yechim — hozircha.

**Uchinchi muammo.** Kod juda ko'p takrorlanadi. Uch savol uchun deyarli bir xil sakkiz qator. Savol 20 ta bo'lsa? 160 qator. Ikkinchi bo'limda biz buni sikllar bilan **3 qatorga** qisqartiramiz. Shunda siz "nega sikl kerak" degan savolga o'zingiz javob topasiz.

:::topshiriq
Uchta ish qiling, tartib bilan:

1. To'rtinchi savol qo'shing (o'zingiz tanlang).
2. Javob tekshiruviga `.strip()` qo'shib, probel muammosini yeching.
3. `ball == 3` chegarasini `ball >= 3` ga o'zgartiring — endi to'rt savolda ham to'g'ri ishlaydimi?

Uchinchisi muhim: bu kichik o'zgarish butun dasturning mantiqini o'zgartiradi. Aynan shu narsa dasturlash deb ataladi.
:::

## Bob yakuni

Siz `if` bilan qaror qabul qildingiz, ball sandingiz va ishlaydigan dastur yozdingiz. Bu — 1-bo'limning yakuni.

Orqaga qarab hisoblang: besh bob oldin kod nima ekanini bilmasdingiz. Hozir sizda ishlaydigan dastur bor va siz xato xabarini o'qiy olasiz.

**2-bo'limda** biz mantiqni chuqurlashtiramiz: sikllar, funksiyalar, ro'yxatlar — va "Tanishuv testi"ni 20 savolli haqiqiy testga aylantiramiz.

:::bilasizmi
1947 yilda Garvard universitetida kompyuter nosozligining sababi topildi: rele ichiga kapalak qisilib qolgan edi. Uni ishlamayotgan dastur jurnaliga yopishtirib, "birinchi haqiqiy bug topildi" deb yozishgan. Shundan beri dastur xatosi "bug" (hasharot) deb ataladi.
:::

:::test
1. `if` blokidagi kod nima bilan boshlanadi?
   + chekinish (4 probel) bilan
   - qavs bilan
   - `then` so'zi bilan
   ~ Python'da chekinish — sintaksisning bir qismi.
2. `=` va `==` orasidagi farq?
   + `=` qiymat soladi, `==` solishtiradi
   - ikkisi bir xil
   - `==` faqat sonlar uchun
   ~ Solishtirish natijasi `True` yoki `False`.
3. `ball += 1` nimani bildiradi?
   + `ball = ball + 1` bilan bir xil
   - ballni 1 ga tenglaydi
   - ballni 1 ga kamaytiradi
   ~ Bu qisqa yozuv, ma'nosi o'zgarmaydi.
4. `j.lower()` nima qiladi?
   + matnni kichik harflarga aylantiradi
   - matnni o'chiradi
   - matn uzunligini qaytaradi
   ~ Shuning uchun "Toshkent" va "toshkent" bir xil hisoblanadi.
5. Nega 3 savolli kod 20 savolga yaroqsiz?
   + kod juda ko'p takrorlanadi, uni boshqarish qiyinlashadi
   - Python 20 savolni qo'llab-quvvatlamaydi
   - ball hisoblanmaydi
   ~ Takrorlanishni yo'q qilish uchun sikl kerak — bu 2-bo'limning mavzusi.
:::
