---
id: b2-04
nom: Funksiya — kodni nom bilan chaqirish
bolim: 2
bolimNomi: MANTIQ
tartib: 4
vaqt: 18
xulosa: def bilan o'z funksiyangizni yaratishni, parametr va return bilan ishlashni o'rganasiz.
---

Hozirgacha siz tayyor funksiyalarni ishlatdingiz: `print`, `input`, `len`, `range`, `int`. Endi o'zingiznikini yaratasiz.

**Funksiya** — kod bo'lagi, unga nom berilgan va kerak bo'lganda chaqiriladi.

Nega kerak? Uchta sabab:

- Takrorlanishni yo'q qiladi: bir marta yozasiz, ko'p marta chaqirasiz
- Kodni o'qish osonlashadi: `ball_hisobla(javoblar)` nomi o'zi nima bo'layotganini aytadi
- Xatoni tuzatish bir joyda bo'ladi

## Eng oddiy funksiya

```python
def salom():
    print("Salom, dunyo!")
```

`def` — "define", ya'ni "ta'rifla". Keyin nom, qavslar, ikki nuqta, chekinish. Funksiya faqat **ta'riflanadi** — bu qator hali hech narsa chiqarmaydi.

Chaqirish uchun nomini yozasiz:

```python
def salom():
    print("Salom, dunyo!")

salom()
salom()
```

Natija: ikki marta `Salom, dunyo!`. Bir marta yozdik, ikki marta ishlatdik.

## Parametr — funksiyaga ma'lumot berish

```python
def salomlash(ism):
    print(f"Salom, {ism}!")

salomlash("Aziza")
salomlash("Sardor")
```

`ism` — parametr, ya'ni funksiya ichida ishlatiladigan o'zgaruvchi. Uning qiymatini chaqiruvchi beradi.

Bir nechta parametr:

```python
def tanishtir(ism, yosh):
    print(f"{ism}, {yosh} yoshda")

tanishtir("Aziza", 16)
```

Muhim: parametrlar **tartib bilan** beriladi. `tanishtir(16, "Aziza")` xato emas, lekin natija kulgili bo'ladi.

## return — natijani qaytarish

Ko'p funksiyalar shunchaki chiqarmaydi, **hisoblab qaytaradi**:

```python
def qosh(a, b):
    return a + b

natija = qosh(2, 3)
print(natija)
```

`return` — "qaytar". U funksiyani tugatadi va qiymatni chaqiradigan joyga uzatadi.

`return` va `print` farqi juda muhim:

- `print` — ekranga chiqaradi, natija bilan keyin ishlash mumkin emas
- `return` — qiymatni qaytaradi, uni o'zgaruvchiga solib, keyingi hisobda ishlatish mumkin

```python
def qosh(a, b):
    return a + b

print(qosh(2, 3) * 10)
```

Bu yerda `5` qaytadi va `10` ga ko'paytiriladi — natija `50`. `print` bilan bunday qilib bo'lmaydi.

## Amaliy misol: test bahosi

```python
def foiz(togri, jami):
    return round(togri / jami * 100)

print(foiz(3, 4))
print(foiz(5, 20))
```

Natija: `75`, keyin `25`.

## Standart qiymat

Parametrga oldindan qiymat berish mumkin:

```python
def salomlash(ism, belgi="!"):
    return f"Salom, {ism}{belgi}"

print(salomlash("Aziza"))
print(salomlash("Aziza", "?"))
```

Agar chaqiruvchi ikkinchi qiymatni bermasa, `belgi` o'zi `"!"` bo'ladi.

:::ogoh
Funksiya ta'rifida `return` yo'q bo'lsa, u `None` qaytaradi. `print(qosh(...))` o'rniga `natija = qosh(...)` yozib, keyin `print(natija)` qilsangiz va `None` chiqsa — `return` yozishni unutgansiz.
:::

## Funksiyalar bir-birini chaqiradi

```python
def qosh(a, b):
    return a + b

def ikkilantir(son):
    return qosh(son, son)

print(ikkilantir(7))
```

Natija: `14`. Funksiya ichida boshqa funksiyani chaqirish odatiy hol.

## Kod qanday joylashadi

Funksiyalar odatda faylning boshida, chaqiruvlar esa pastda bo'ladi. Python buni talab qilmaydi, lekin o'qish uchun qulay:

```python
def salomlash(ism):
    return f"Salom, {ism}!"

print(salomlash("Aziza"))
```

:::maslahat
Funksiya nomi **fe'l** bo'lsin: `hisobla`, `tekshir`, `chiqar`, `yukla`. `narsa1`, `funksiya` kabi nomlar hech narsa aytmaydi.
:::

:::topshiriq
1. `yosh_hisobla(tugilgan_yil)` funksiyasini yozing — hozirgi yildan tug'ilgan yilni ayirib, yoshni qaytarsin.
2. `ortacha(sonlar)` funksiyasini yozing — ro'yxatdagi sonlarning o'rtachasini qaytarsin (`len` va sikl kerak).
3. `salomlash` funksiyasini o'zgartiring: agar ism bo'sh bo'lsa, `"Salom, notanish!"` qaytarsin.
:::

## Bob yakuni

`def` funksiya yaratadi, parametr ma'lumot beradi, `return` natijani qaytaradi. Shu uchtasi bilan kodingiz bo'laklarga bo'linadi va o'qish osonlashadi.

:::bilasizmi
Python'da funksiya ham oddiy qiymat: uni o'zgaruvchiga solish, boshqa funksiyaga berish va qaytarish mumkin. Shuning uchun "Python'da hamma narsa obyekt" deyishadi.
:::

:::test
1. `def` nima qiladi?
   + funksiya ta'riflaydi, lekin hali ishlatmaydi
   - funksiyani darhol ishga tushiradi
   - o'zgaruvchi yaratadi
   ~ Chaqirilganda ishlaydi.
2. `return` va `print` orasidagi farq?
   + return qiymatni qaytaradi, print faqat chiqaradi
   - ikkisi bir xil
   - print qiymat qaytaradi
   ~ Qaytarilgan qiymat bilan keyingi hisobni davom ettirsa bo'ladi.
3. `return` yozilmasa funksiya nima qaytaradi?
   + None
   - 0
   - xato beradi
   ~ Shuning uchun "nega None chiqdi" degan savol tug'iladi.
4. `def tanishtir(ism, yosh)` da `yosh` nima?
   + parametr
   - indeks
   - o'zgaruvchining turi
   ~ Parametrlar tartib bilan beriladi.
5. Funksiyalar nega kerak?
   + takrorlanishni yo'q qiladi va kodni o'qish osonlashadi
   - Python tezroq ishlaydi
   - xotira kamayadi
   ~ Bir marta yozib, ko'p marta chaqirasiz.
:::
