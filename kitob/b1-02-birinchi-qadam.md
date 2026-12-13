---
id: b1-02
nom: Birinchi 10 qator
bolim: 1
bolimNomi: START
tartib: 2
vaqt: 18
xulosa: Pythonni o'rnatasiz, ekranga yozasiz, o'zgaruvchi yaratasiz va foydalanuvchidan javob olasiz.
---

Bu bob amaliy. Oxirida sizning kompyuteringizda ishlaydigan dastur bo'ladi.

## Python nima va nega aynan u?

Dasturlash tillari — bu kompyuter bilan gaplashish usullari. Ular orasida Python eng "odamzod tiliga yaqin" til. Solishtiring:

```python-xato
agar yosh 18 dan katta bo'lsa:
    "katta" deb yoz
```

```python
yosh = 20
if yosh > 18:
    print("katta")
```

Ikkinchisi — haqiqiy Python kodi. Birinchi qatorga qarab ham ma'no tushuniladi, shuning uchun boshlash uchun Python eng yaxshi tanlov. Keyinchalik JavaScript, Go yoki Rust'ga o'tsangiz, asosiy fikrlash usuli o'zgarmaydi — faqat yozuv qoidalari o'zgaradi.

## O'rnatish

Uchta yo'l bor. Birinchisini tanlang.

**1-yo'l — kompyuterga o'rnatish (eng yaxshi).** python.org saytidan Python'ning oxirgi versiyasini yuklab oling. O'rnatishda Windows'da **"Add Python to PATH"** katagini albatta belgilang — bu eng ko'p uchraydigan muammoning oldini oladi. Keyin kod yozish uchun muharrir kerak: **VS Code** bepul va eng ko'p ishlatiladigan muharrir.

**2-yo'l — brauzerda, o'rnatmasdan.** Internetda "python online compiler" deb qidirsangiz, brauzerning o'zida kod yozib ishga tushirish mumkin. Noutbuk yo'q bo'lsa, bu yaxshi boshlanish, lekin fayllar bilan ishlashga o'tganda o'rnatishga to'g'ri keladi.

**3-yo'l — telefonda.** Android uchun **Pydroid 3** — bepul va to'liq Python ishlaydi. iPhone uchun variantlar cheklangan va ko'pincha pullik. Telefon — boshlash uchun yetarli, lekin haqiqiy loyihalar uchun kompyuter kerak bo'ladi.

O'rnatgandan keyin tekshiramiz. Terminalni oching (macOS'da "Terminal", Windows'da "Command Prompt") va yozing:

```matn
python --version
```

Javob `Python 3.12.1` kabi bo'lishi kerak. Agar `python` topilmasa, `python3 --version` deb ko'ring — macOS va Linux'da shunday nomlanadi.

## Birinchi qator

Endi eng muhim lahza. Muharrirda `salom.py` nomli fayl yarating — nomi muhim emas, lekin oxiri albatta `.py` bo'lsin. Ichiga bitta qator yozing:

```python
print("Salom, dunyo!")
```

Saqlang. Terminalda fayl turgan papkaga o'tib, ishga tushiring:

```matn
python salom.py
```

Ekranda `Salom, dunyo!` chiqdi. Tabriklaymiz — siz dasturchisiz. Kichik, lekin haqiqiy.

`print` — inglizchada "chop etmoq" degani, lekin dasturlashda ma'nosi "ekranga chiqar". Qavs ichidagi narsa ekranga chiqadi. Qo'shtirnoq esa "bu matn, buyruq emas" deb aytadi.

Matn dasturlashda **satr** (string) deb ataladi.

:::ogoh
Qo'shtirnoqni unutib qoldirsangiz — `print(Salom)` — Python xato beradi. Chunki qo'shtirnoqsiz `Salom` bu matn emas, o'zgaruvchi nomi bo'lib qoladi. Bu xato juda ko'p uchraydi va keyingi bobda aynan shuni o'rganamiz.
:::

## O'zgaruvchi — xotira qutisi

Dastur ishlayotganda ma'lumotni saqlash kerak bo'ladi. Buning uchun **o'zgaruvchi** ishlatiladi. Bu shunchaki nomlangan quti.

```python
ism = "Aziza"
yosh = 16
print(ism)
print(yosh)
```

`=` belgisi bu yerda "teng" degani emas — bu "o'ng tomondagi qiymatni chap tomondagi nomga sol" degani. Matematikadagi tenglikdan butunlay boshqa ma'no.

Nom tanlashda ikkita qoida: lotin harflari, raqamlar va pastki chiziq (`_`) ishlatiladi; raqam bilan boshlanmaydi. Va nom mazmunli bo'lsin — `a`, `b` emas, `ism`, `ball`, `narx`.

O'zgaruvchining **turi** bor. Python buni o'zi aniqlaydi:

```python
ism = "Aziza"
yosh = 16
balandlik = 1.62
turmushga_chiqqan = False
print(type(ism))
print(type(yosh))
print(type(balandlik))
print(type(turmushga_chiqqan))
```

To'rt asosiy tur: `str` (matn), `int` (butun son), `float` (kasr son), `bool` (`True` yoki `False`).

## Raqamlar bilan ishlash

```python
x = 7
y = 3
print(x + y)
print(x - y)
print(x * y)
print(x / y)
print(x // y)
print(x % y)
```

Bu yerda ikkita belgi yangi:

- `//` — bo'lish, lekin faqat butun qismini oladi. `7 // 3` → `2`
- `%` — bo'lishdan qolgan qoldiq. `7 % 3` → `1`

`%` birinchi qarashda keraksiz tuyuladi, lekin juda ko'p ishlatiladi. Masalan, son juftmi yoki toqmi — shuni aniqlash uchun: `x % 2 == 0` bo'lsa, son juft.

## Foydalanuvchidan javob olish

Dastur bir tomonlama bo'lsa zerikarli. `input` funksiyasi foydalanuvchidan javob oladi:

```python
ism = input("Ismingiz nima? ")
print("Salom,", ism)
```

Dastur to'xtaydi, javobingizni kutadi, keyin davom etadi.

Muhim noziklik: `input` **har doim matn** qaytaradi. Agar foydalanuvchidan yosh so'rasangiz, u `"16"` bo'ladi, `16` emas. Raqam kerak bo'lsa, aylantirish zarur:

```python
yosh = int(input("Yoshingiz nechada? "))
print(yosh + 1)
```

`int(...)` matnni butun songa aylantiradi. Buni qilmasangiz `"16" + 1` xato beradi.

## f-satr — eng qulay usul

Matn va o'zgaruvchini birga chiqarishning eng zamonaviy yo'li:

```python
ism = "Aziza"
yosh = 16
print(f"{ism} {yosh} yoshda.")
```

Satr oldidagi `f` harfi "bu yerda figurali qavs ichidagilarni hisobla" degani. `{}` ichiga o'zgaruvchi ham, hisob-kitob ham yozsa bo'ladi:

```python
narx = 12000
soni = 3
print(f"Jami: {narx * soni} so'm")
```

## Kichik loyiha: tanishuv kartasi

Endi hammasini birlashtiramiz. `karta.py` faylini yarating:

```python
ism = input("Ismingiz: ")
yosh = int(input("Yoshingiz: "))
shahar = input("Qaysi shahardan: ")

qolgan_yil = 100 - yosh

print()
print("=" * 30)
print(f"  {ism.upper()}")
print("=" * 30)
print(f"  Yoshi   : {yosh}")
print(f"  Shahar  : {shahar}")
print(f"  100 yoshga: {qolgan_yil} yil")
print("=" * 30)
```

`"*" * 30` — satrni songa ko'paytirsangiz, u shuncha marta takrorlanadi. Bu kichik hiyla, lekin chiqishni chiroyli qiladi.

Ishga tushiring va o'z ismingizni kiriting. Ekranda sizning kartangiz paydo bo'ldi — va buni **siz** yozdingiz.

:::maslahat
Kodni bittadan qo'shib, har safar ishga tushirib ko'ring. Hammasini birdan yozib, keyin "nega ishlamayapti" deb qidirish — eng ko'p vaqt yo'qotadigan usul.
:::

:::topshiriq
Kartaga yana ikkita qator qo'shing: sevimli faningiz va orzuingizdagi kasb. Keyin `qolgan_yil` o'rniga boshqa hisob yozing — masalan, hozirgi yildan tug'ilgan yilingizni ayirib, yoshingizni tekshiring.
:::

## Bob yakuni

Siz `print` bilan yozasiz, o'zgaruvchi bilan saqlaysiz, `input` bilan javob olasiz, `f`-satr bilan chiroyli chiqarasiz. Bu to'rttasi bilan allaqachon foydali kichik dasturlar yozish mumkin.

Keyingi bob eng muhimi: xato chiqqanda nima qilish kerak.

:::bilasizmi
Python nomi ilondan emas — "Monty Python" deb nomlangan britaniyalik hazil guruhidan olingan. Uni 1991 yilda Guido van Rossum yaratgan.
:::

:::test
1. `print("Salom")` nima qiladi?
   + ekranga Salom so'zini chiqaradi
   - fayl yaratadi
   - o'zgaruvchi saqlaydi
   ~ print — ekranga chiqarish buyrug'i.
2. `yosh = 16` qatorida `=` nimani bildiradi?
   + o'ng tomondagi qiymatni chap tomondagi nomga soladi
   - matematik tenglikni tekshiradi
   - ikkita sonni qo'shadi
   ~ Python'da `=` — topshirish belgisi. Tenglikni tekshirish uchun `==` ishlatiladi.
3. `input()` qanday turdagi qiymat qaytaradi?
   + har doim matn (str)
   - kiritilgan narsaga qarab
   - har doim son (int)
   ~ Shuning uchun raqam kerak bo'lsa `int()` bilan aylantiriladi.
4. `7 // 3` natijasi nechchi?
   + 2
   - 2.33
   - 1
   ~ `//` butun bo'lish. Qoldiq uchun `%` ishlatiladi va u 1 beradi.
5. `f"{ism} {yosh}"` dagi `f` nima uchun kerak?
   + figurali qavs ichidagi qiymatlarni hisoblash uchun
   - fayl ochish uchun
   - float turini bildirish uchun
   ~ `f` bo'lmasa, `{ism}` shunchaki matn bo'lib chiqadi.
:::
