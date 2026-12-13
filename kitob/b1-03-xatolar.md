---
id: b1-03
nom: Xato — sizning eng yaxshi do'stingiz
bolim: 1
bolimNomi: START
tartib: 3
vaqt: 15
xulosa: Xato xabarini o'qishni, to'rtta eng ko'p uchraydigan xatoni tanishni va kodni tekshirish usulini o'rganasiz.
---

Birinchi dasturingizni ishga tushirdingiz va ekranda qizil matn chiqdi. Ko'pchilik shu yerda to'xtaydi va "men dasturlashga qobiliyatsizman" deb o'ylaydi.

Bu noto'g'ri. Dunyodagi eng tajribali dasturchilar ham kuniga o'nlab marta xato ko'radi. Farq shunda: ular xatodan qo'rqmaydi, **o'qiydi**.

Darhaqiqat, xato xabari — bu kompyuterning sizga qilgan eng foydali ishi. U aytadi: "shu yerda nimadir noto'g'ri". Xatosiz kod yozadigan odam yo'q, lekin xatoni 10 soniyada topadigan odamlar ko'p.

## Xato xabarini qanday o'qish kerak

Xato chiqqanda, ekranda bir necha qator bo'ladi. Ko'pchilik eng birinchi qatorga qaraydi — bu xato. Eng **oxirgi** qatorga qarash kerak.

```matn
Traceback (most recent call last):
  File "salom.py", line 3, in <module>
    print(ism)
NameError: name 'ism' is not defined
```

Bu yerda uchta muhim ma'lumot bor:

- **Oxirgi qator** — xatoning nomi: `NameError` va sodda izohi: "ism degan nom aniqlanmagan".
- **`line 3`** — xato qaysi qatorda. Shunga o'ting.
- **Ko'rsatilgan qator** — muammoli kodning o'zi.

Ya'ni xato xabari sizni to'g'ridan-to'g'ri joyiga olib boradi. Buni o'rganish uchun bir hafta yetadi, foydasi esa butun umr qoladi.

:::ogoh
`Traceback` so'zini ko'rganingizda vahimaga tushmang. Bu "hech narsa ishlamayapti" degani emas — bu "mana shu aniq qatorda mana shu narsa noto'g'ri" degani.
:::

## To'rtta eng ko'p uchraydigan xato

### 1. SyntaxError — yozuv qoidasi buzilgan

```python-xato
print("Salom"
```

```matn
SyntaxError: '(' was never closed
```

Sabab: yopiluvchi qavs yo'q. `SyntaxError` doim "kodni o'qib bo'lmadi" degani — Python hatto ishga tushirishdan oldin to'xtaydi. Eng ko'p sabablar: qavs, qo'shtirnoq yoki ikki nuqta unutilgan.

### 2. NameError — nom topilmadi

```python-xato
print(ismlar)
```

```matn
NameError: name 'ismlar' is not defined
```

Sabab: bunday o'zgaruvchi hali yaratilmagan, yoki nomi xato yozilgan. `Ism` va `ism` — Python uchun ikki xil narsa. Katta-kichik harf muhim.

### 3. IndentationError — bo'sh joy noto'g'ri

```python-xato
if True:
print("salom")
```

```matn
IndentationError: expected an indented block
```

Python'da chekinish (bo'sh joy) — shunchaki chiroyli ko'rinish uchun emas, u **ma'no**. `if` ichidagi kod albatta chekinadi. Odatda 4 ta probel.

### 4. TypeError — turlar to'qnashdi

```python-xato
yosh = "16"
print(yosh + 1)
```

```matn
TypeError: can only concatenate str (not "int") to str
```

Sabab: `"16"` matn, `1` son. Matnga son qo'shib bo'lmaydi. Yechim: `int(yosh) + 1`.

## Kodni tekshirish: print — eng oddiy qurol

Dastur kutilgan natijani bermasa, savol bitta: **qaysi joyda narsa boshqacha bo'lib qoldi?** Javobni topishning eng tez yo'li — o'rtasiga `print` qo'yish.

```python
narx = 12000
soni = 3
jami = narx * soni
print(jami)
```

Natija `36000`. Endi tasavvur qiling, natija noto'g'ri chiqdi. `print` bilan har bir qadamni ko'rish mumkin:

```python
narx = 12000
soni = 3
print("narx =", narx)
print("soni =", soni)
jami = narx * soni
print("jami =", jami)
```

Bu "ko'z bilan kuzatish" usuli deb ataladi. U sodda, lekin professional dasturchilar ham buni ishlatadi — ayniqsa murakkab joylarda.

:::maslahat
Xatoni tuzatgach, **kodni qaytadan ishga tushiring**. "Tuzatdim, endi ishlaydi deb o'ylayman" — eng ko'p uchraydigan o'zini aldash.
:::

## Rezina o'rdak usuli

Bitta hiyla bor, u juda ahmoq tuyuladi, lekin ishlaydi. Kod ishlamayotganda, ovoz chiqarib (yoki ichingizda) kodni **boshqaga tushuntiring**: "Bu yerda men foydalanuvchidan yosh so'rayapman, keyin uni songa aylantiraman, keyin..."

Ko'p hollarda gapirishning o'rtasida o'zingiz xatoni eshitasiz. Sababi — miya kodni yozayotganda "ko'r" bo'lib qoladi, uni tushuntirish esa yangi ko'z bilan qarashga majbur qiladi. Bu usulning nomi "rezina o'rdak" — chunki dasturchilar buni o'yinchoq o'rdakka tushuntirishgan.

:::topshiriq
Quyidagi kodda **uchta** xato bor. Ularni topib tuzating va ishga tushiring.

```python-xato
ism = "Sardor
yosh = int(input("Yoshingiz: "))
print(f"Salom {ism}, siz {yosh} yoshdasiz")
print(100 - yosh)
```

Maslahat: birinchisi `SyntaxError`, ikkinchisi `IndentationError` emas — diqqat bilan qarang.
:::

## Bob yakuni

Xato — dushman emas, ko'rsatma. Uchta odat shakllantiring: oxirgi qatorni o'qi, `line` raqamiga bor, tuzat, qayta ishga tushir.

Bu bobdagi eng muhim gap: **xato qilishdan to'xtagan dasturchi — o'sishdan to'xtagan dasturchi.**

:::bilasizmi
Xato xabarlari inglizcha bo'lishining sababi bor: dasturlash tili va xabarlari dunyo bo'ylab bir xil bo'lishi kerak. Ya'ni `NameError` ni bilish — allaqachon ingliz tilini o'rganishning bir qismi.
:::

:::test
1. Xato xabarida eng foydali qismi qaysi?
   + oxirgi qator — xato turi va izohi
   - birinchi qator `Traceback`
   - fayl nomi
   ~ Oxirgi qator xatoni nomlaydi va sodda tilda tushuntiradi.
2. `NameError` nimani bildiradi?
   + kodda ishlatilgan nom (o'zgaruvchi) yaratilmagan
   - fayl topilmadi
   - qavs yopilmagan
   ~ Yoki o'zgaruvchi yaratilmagan, yoki nomi xato yozilgan.
3. `TypeError: can only concatenate str` xatosining sababi?
   + matnga son qo'shilgan
   - fayl ochilmagan
   - qavs yopilmagan
   ~ Matn va sonni qo'shishdan oldin `int()` yoki `str()` bilan bir turga keltirish kerak.
4. Dastur noto'g'ri natija bersa, birinchi qadam nima?
   + oraliq qiymatlarni `print` bilan ko'rish
   - kodni o'chirib qaytadan yozish
   - Pythonni qayta o'rnatish
   ~ Avval qayerda buzilganini ko'rish kerak.
5. `line 7` xabari nima uchun kerak?
   + xato qaysi qatorda ekanini ko'rsatadi
   - faylning 7-versiyasi
   - 7 ta xato bor
   ~ Bu sizni to'g'ridan-to'g'ri muammoli joyga olib boradi.
:::
