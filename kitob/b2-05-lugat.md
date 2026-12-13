---
id: b2-05
nom: Lug'at — nom bilan saqlangan ma'lumot
bolim: 2
bolimNomi: MANTIQ
tartib: 5
vaqt: 17
xulosa: Lug'at yaratishni, savol va javobni birga saqlashni va lug'atlar ro'yxati bilan ishlashni o'rganasiz.
---

Ro'yxatda tartib raqami bilan murojaat qilasiz: `savollar[0]`. Bu qulay, lekin ba'zan mazmunliroq nom kerak bo'ladi.

Tasavvur qiling, test savolini saqlayapsiz. Unda ikki narsa bor: savolning matni va to'g'ri javob. Ikkita ro'yxat yuritish (biri savollar, biri javoblar) — chalkash. Buning uchun **lug'at** bor.

## Lug'at nima

Lug'at (inglizcha `dict`) — `kalit: qiymat` juftliklari. Jigarrang qavslar ichida:

```python
savol = {"matn": "O'zbekiston poytaxti qaysi shahar?", "javob": "toshkent"}
print(savol["matn"])
print(savol["javob"])
```

`"matn"` va `"javob"` — kalitlar (matn), qiymatlari esa o'ng tomonda. Murojaat kvadrat qavs bilan, ro'yxatdagidek, lekin indeks o'rniga kalit nomi:

```python
savol = {"matn": "7 * 8?", "javob": "56"}
print(savol["javob"])
```

:::ogoh
Mavjud bo'lmagan kalitga murojaat qilsangiz `KeyError: 'javob'` xatosi chiqadi. Kalit nomi aniq yozilishi shart — `"Javob"` va `"javob"` ikki xil kalit.
:::

## Lug'atni o'zgartirish

```python
savol = {"matn": "7 * 8?", "javob": "56"}
savol["ball"] = 2
savol["javob"] = "ellik olti"
print(savol)
```

Yangi kalit qo'shish ham, mavjudini o'zgartirish ham bir xil yoziladi: `lugat[kalit] = qiymat`.

O'chirish:

```python
savol = {"matn": "7 * 8?", "javob": "56", "ball": 2}
del savol["ball"]
print(savol)
```

## Lug'atlar ro'yxati

Bitta savol uchun lug'at yaxshi. Test esa ko'p savol — demak, **lug'atlar ro'yxati** kerak:

```python
savollar = [
    {"matn": "O'zbekiston poytaxti?", "javob": "toshkent"},
    {"matn": "7 * 8 nechchi?", "javob": "56"},
    {"matn": "Bir yilda nechta oy bor?", "javob": "12"},
]

for savol in savollar:
    print(savol["matn"], "→", savol["javob"])
```

Bu — butun testning asosi. Uchta savol ham, yigirmata ham shu shaklda saqlanadi. Kod o'zgarmaydi.

## Ichma-ich lug'atlar

Lug'at ichida lug'at bo'lishi mumkin:

```python
talaba = {
    "ism": "Aziza",
    "baholar": {"matematika": 5, "fizika": 4},
}
print(talaba["ism"])
print(talaba["baholar"]["fizika"])
```

Ikki kvadrat qavat — ikkinchi darajaga tushish.

## Kalitlar va qiymatlar

```python
savol = {"matn": "7 * 8?", "javob": "56"}
print(list(savol.keys()))
print(list(savol.values()))
```

`.keys()` — barcha kalitlar, `.values()` — barcha qiymatlar. Ular ro'yxatga o'xshash narsa qaytaradi.

Bor-yo'qligini tekshirish (bu yerda `in` **kalitlar** bo'yicha ishlaydi):

```python
savol = {"matn": "7 * 8?", "javob": "56"}
if "javob" in savol:
    print("Kalit bor")
```

`.get()` esa xavfsiz o'qish usuli:

```python
savol = {"matn": "7 * 8?"}
print(savol.get("javob", "topilmadi"))
```

Agar kalit bo'lmasa, `KeyError` o'rniga siz bergan zaxira qiymat chiqadi.

## Ro'yxatmi yoki lug'atmi?

Tanlash qoidasi oddiy:

- Faqat **tartib** muhim bo'lsa — ro'yxat: `mevalar[2]`
- **Nom** muhim bo'lsa — lug'at: `talaba["ism"]`

Amalda ikkisi ko'pincha birga ishlaydi: lug'atlar ro'yxati, ro'yxat ichida lug'at.

:::maslahat
Kalit nomlarini qisqa va mazmunli tanlang: `"matn"`, `"javob"`, `"ball"`. Bir marta o'ylab tanlasangiz, keyin o'nlab joyda ishlatasiz.
:::

:::topshiriq
1. O'zingiz haqingizda lug'at yarating: ism, yosh, shahar, sevimli fan.
2. `savollar` ro'yxatiga to'rtinchi savolni qo'shing (`append` bilan, lug'at sifatida).
3. Har bir savolga `"ball": 1` kalitini qo'shib chiqing — sikl ichida.
:::

## Bob yakuni

Lug'at — nomlangan qiymatlar to'plami. `lugat["kalit"]` o'qiydi va yozadi, `del` o'chiradi, `in` tekshiradi, `.get()` xavfsiz o'qiydi.

Endi sizda 1-bo'limdagi barcha asboblar bor. Keyingi bob — ularni birlashtirib, yigirma savolli haqiqiy test.

:::bilasizmi
Instagram, Telegram va YouTube ma'lumotlarini JSON deb ataladigan formatda yuboradi. JSON — deyarli lug'at: kalit va qiymat. Ya'ni siz bugun o'rgangan narsa dunyodagi eng katta ilovalarda ishlatiladi.
:::

:::test
1. Lug'atda murojaat qanday amalga oshiriladi?
   + kvadrat qavs ichida kalit nomi bilan
   - tartib raqami bilan
   - nuqta bilan
   ~ `savol["javob"]`.
2. `KeyError` qachon chiqadi?
   + mavjud bo'lmagan kalitga murojaat qilinganda
   - lug'at bo'sh bo'lganda
   - qiymat son bo'lganda
   ~ Kalit nomi aniq mos kelishi kerak.
3. Lug'atlar ro'yxati nima uchun kerak?
   + ko'p savolni bitta tuzilmada saqlash uchun
   - lug'atni saralash uchun
   - xotirani tejash uchun
   ~ Har element — bitta savol haqidagi to'liq ma'lumot.
4. `savol.get("javob", "-")` ning farqi nimada?
   + kalit bo'lmasa xato bermay, `"-"` qaytaradi
   - kalitni o'chiradi
   - qiymatni almashtiradi
   ~ Xatodan qochishning sodda usuli.
5. `"javob" in savol` nimani tekshiradi?
   + `savol` lug'atida `"javob"` kaliti bor-yo'qligini
   - qiymatlar orasida bor-yo'qligini
   - lug'at bo'shligini
   ~ `in` lug'atda kalitlar bo'yicha ishlaydi.
:::
