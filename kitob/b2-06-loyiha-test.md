---
id: b2-06
nom: Loyiha — 20 savolli haqiqiy test
bolim: 2
bolimNomi: MANTIQ
tartib: 6
vaqt: 30
xulosa: Sikl, ro'yxat, lug'at va funksiyalarni birlashtirib, haqiqiy test dasturini yozasiz.
---

1-bo'lim oxirida "Tanishuv testi"ni yozgandik — uchta savol, o'ttiz qator takrorlangan kod. Va savol qoldi: yigirmata bo'lsa-chi?

Endi javob beramiz. Bu bobda to'rt asbob birlashadi: **ro'yxat**, **lug'at**, **sikl**, **funksiya**.

## Reja

Dastur uch qismdan iborat bo'ladi:

1. Savollarni **lug'atlar ro'yxatida** saqlaymiz
2. **Funksiya** savollarni birma-bir beradi va ballni sanaydi
3. **Ikkinchi funksiya** ball asosida baho chiqaradi

Pastda esa faqat uch qator chaqiruv qoladi.

## 1-qadam: savollar

```python
savollar = [
    {"matn": "O'zbekiston poytaxti qaysi shahar?", "javob": "toshkent"},
    {"matn": "7 * 8 nechchi?", "javob": "56"},
    {"matn": "Bir yilda nechta oy bor?", "javob": "12"},
]
```

Uchta savol — namuna. Yigirmata bo'lishi uchun shunchaki yana o'n yetti qator qo'shasiz. **Kod o'zgarmaydi** — mana butun bobning ma'nosi.

## 2-qadam: test funksiyasi

```python
def test_yurit(savollar):
    ball = 0
    for savol in savollar:
        print()
        print(savol["matn"])
        javob = input("Javob: ")
        if javob.strip().lower() == savol["javob"]:
            ball += 1
            print("To'g'ri!")
        else:
            print("Xato. To'g'ri javob:", savol["javob"])
    return ball
```

Uch narsaga diqqat qiling:

- `ball = 0` — funksiya **ichida**, ya'ni har chaqiruvda noldan boshlanadi
- `javob.strip().lower()` — probel va katta harf muammosini bir yo'la hal qiladi
- `return ball` — natijani tashqariga qaytaradi; `print` qilsak, keyin u bilan hisoblay olmasdik

`if` ning `else` qismi muhim: foydalanuvchi to'g'ri javobni ham ko'radi. Bu o'rganish uchun testda majburiy narsa.

## 3-qadam: baho funksiyasi

```python
def baho(ball, jami):
    foiz = ball / jami * 100
    if foiz >= 90:
        return "A — zo'r"
    elif foiz >= 70:
        return "B — yaxshi"
    elif foiz >= 50:
        return "C — o'tdingiz"
    return "D — yana mashq qiling"
```

Diqqat: oxirgi `return` hech qanday shartsiz turadi — ya'ni yuqoridagi shartlarning hech biri bajarilmasa, u ishlaydi. Bu `else` yozishdan qisqaroq va o'qish oson.

## To'liq dastur

Uch qismni birlashtirsak:

```python
savollar = [
    {"matn": "O'zbekiston poytaxti qaysi shahar?", "javob": "toshkent"},
    {"matn": "7 * 8 nechchi?", "javob": "56"},
    {"matn": "Bir yilda nechta oy bor?", "javob": "12"},
]

def test_yurit(savollar):
    ball = 0
    for savol in savollar:
        print()
        print(savol["matn"])
        javob = input("Javob: ")
        if javob.strip().lower() == savol["javob"]:
            ball += 1
            print("To'g'ri!")
    return ball

def baho(ball, jami):
    foiz = ball / jami * 100
    if foiz >= 90:
        return "A — zo'r"
    elif foiz >= 70:
        return "B — yaxshi"
    elif foiz >= 50:
        return "C — o'tdingiz"
    return "D — yana mashq qiling"

ball = test_yurit(savollar)
print()
print(f"Natija: {ball}/{len(savollar)}")
print("Baho:", baho(ball, len(savollar)))
```

`test.py` nomi bilan saqlang va ishga tushiring.

## Sinash uchun variant

Javoblarni qo'lda kiritmasdan tekshirish uchun — o'sha mantiq, lekin javoblar ro'yxatda:

```python
savollar = [
    {"matn": "O'zbekiston poytaxti?", "javob": "toshkent"},
    {"matn": "7 * 8 nechchi?", "javob": "56"},
    {"matn": "Bir yilda nechta oy bor?", "javob": "12"},
]

javoblar = ["toshkent", "48", "12"]

def tekshir(savollar, javoblar):
    ball = 0
    for i in range(len(savollar)):
        if javoblar[i].strip().lower() == savollar[i]["javob"]:
            ball += 1
    return ball

def baho(ball, jami):
    foiz = ball / jami * 100
    if foiz >= 90:
        return "A — zo'r"
    elif foiz >= 70:
        return "B — yaxshi"
    elif foiz >= 50:
        return "C — o'tdingiz"
    return "D — yana mashq qiling"

ball = tekshir(savollar, javoblar)
print(f"Natija: {ball}/{len(savollar)}")
print("Baho:", baho(ball, len(savollar)))
```

Natija: `Natija: 2/3` va `Baho: C — o'tdingiz`. Ikkinchi javob ataylab xato (`48`) — shuning uchun 2 ball.

Bu variant muhim g'oya ko'rsatadi: **mantiqni ma'lumotdan ajratish**. Bir xil funksiya `input` bilan ham, ro'yxat bilan ham ishlaydi, chunki savol-javoblar tashqarida turadi.

## Nega bu kod 1-bo'limdagidan yaxshi

Solishtiring:

- 1-bo'limda: 3 savol → 30 qator. 20 savol → 200 qator.
- Hozir: 3 savol → 3 qator ma'lumot. 20 savol → 20 qator ma'lumot, kod o'zgarmaydi.

Bu farqni his qilish muhim. **Yaxshi kod — ma'lumot o'zgarganda o'zgarmaydigan kod.**

## Chegaralari

Halol bo'laylik, bu dastur hali sodda:

- Savollar faylda emas, kod ichida — o'zgartirish uchun kodga kirish kerak
- Savollar har safar bir xil tartibda chiqadi
- Foydalanuvchi xato javobni qayta urinishi mumkin emas

Uchtasining ham yechimi bor va keyingi bo'limlarda ko'ramiz: fayllar, tasodifiy tanlash va yaxshiroq oqim.

:::topshiriq
1. Savollarni yigirmataga yetkazing — bu kitobning mazmunidan, maktab fanlaridan yoki o'zingiz qiziqqan mavzudan.
2. `baho` funksiyasiga beshinchi daraja qo'shing: `foiz >= 95` bo'lsa `"A+"`.
3. `test_yurit` ga qayta urinish qo'shing: xato javob berilganda foydalanuvchi yana bir marta javob beradi.
4. Ikkita turli test yarating (masalan, "matematika" va "tarix") — bir xil funksiyalar bilan ikkalasini ham ishga tushiring. Bu — funksiyaning haqiqiy foydasi.
:::

## Bob yakuni

Siz siklni, ro'yxatni, lug'atni va funksiyani bitta dasturda birlashtirdingiz. Bu — 2-bo'limning maqsadi.

Orqaga qarang: 1-bo'limda siz `print` bilan tanishdingiz. Hozir yigirma savolli testni yozasiz. Keyingi bo'lim — veb: brauzerda ishlaydigan sahifalar.

:::bilasizmi
"Salom, dunyo!" dasturi 1972 yilga qaytadi — shundan beri deyarli har bir dasturlash kitobi shu bilan boshlanadi. Siz ham 1-bo'limda shu an'anaga qo'shildingiz.
:::

:::test
1. Savollar nega lug'atlar ro'yxatida saqlanadi?
   + har savol uchun matn va javobni birga, mazmunli nom bilan saqlash uchun
   - xotira tejash uchun
   - sikl ishlamasligi uchun
   ~ `savol["matn"]` va `savol["javob"]` — o'qish oson.
2. `ball = 0` nega funksiya ichida yoziladi?
   + har chaqiruvda hisob noldan boshlanishi uchun
   - Python shuni talab qiladi
   - tashqarida xato bo'ladi
   ~ Aks holda ball oldingi urinishdan qolib ketadi.
3. `baho` funksiyasidagi oxirgi shartsiz `return` nima uchun?
   + yuqoridagi shartlarning hech biri bajarilmasa, shu ishlaydi
   - funksiyani to'xtatadi
   - birinchi shartga qaytadi
   ~ Bu `else` yozishdan qisqa usul.
4. Nega mantiqni ma'lumotdan ajratish foydali?
   + savollarni o'zgartirganda kod o'zgarmaydi
   - dastur tezroq ishlaydi
   - xatolar kamayadi
   ~ Bir xil funksiya har qanday savollar to'plami bilan ishlaydi.
5. Loyihaning hozirgi eng katta chegarasi?
   + savollar kod ichida, ularni fayldan o'qish hali yo'q
   - ball noto'g'ri sanaladi
   - funksiyalar juda ko'p
   ~ Fayllar bilan ishlash keyingi bo'limda.
:::
