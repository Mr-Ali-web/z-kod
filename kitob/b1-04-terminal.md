---
id: b1-04
nom: Qora oyna — terminal qo'rqinchli emas
bolim: 1
bolimNomi: START
tartib: 4
vaqt: 14
xulosa: Papkalar orasida yurishni, faylni ishga tushirishni va "command not found" xatosini yechishni o'rganasiz.
---

Dasturchilarning ekranida doim qora oyna ko'rinadi — ichida yashil harflar, sirli buyruqlar. Bu **terminal** (yoki "konsol", "buyruq qatori").

Ko'pchilik undan qo'rqadi. Aslida u shunchaki boshqa interfeys: sichqoncha bilan bosadigan ishlarni klaviatura bilan bajarish usuli. Va u tezroq.

Nega kerak? Uchta sabab:

- Dasturni ishga tushirish uchun
- Paket o'rnatish uchun (keyingi bo'limlarda)
- Xatoni ko'rish uchun — dasturlar xatolarni aynan shu yerga yozadi

## Uchta asosiy buyruq

Terminalni oching va quyidagilarni birma-bir yozib, har safar Enter bosing.

**Qayerdaman?** Kompyuterda papkalar daraxti bor va siz doim bitta papka ichida turibsiz. Qayerdaligingizni bilish uchun:

```matn
pwd
```

Javob: `/Users/ali/hujjatlar` kabi yo'l. `pwd` — "print working directory", ya'ni "hozirgi papkani ko'rsat".

**Nima bor?** Hozirgi papkadagi fayllarni ko'rish:

```matn
ls
```

Windows'da bu buyruq `dir` deb ataladi. macOS va Linux'da `ls`.

**Boshqa papkaga o'tish.** `cd` — "change directory":

```matn
cd hujjatlar
```

Bir qadam orqaga qaytish uchun:

```matn
cd ..
```

`..` — "yuqoridagi papka" degani. Bu ikki nuqta eng ko'p ishlatiladigan narsa.

Yangi papka yaratish:

```matn
mkdir mening_loyiham
```

`mkdir` — "make directory".

## Dasturni ishga tushirish

Endi eng muhimi. `salom.py` fayli `mening_loyiham` papkasida turgan bo'lsin:

```matn
cd mening_loyiham
python salom.py
```

Bu ikki qator butun ish jarayonining asosi: papkaga kir, faylni ishga tushir.

:::ogoh
`python: command not found` yoki `'python' is not recognized` xatosi chiqsa — bu Python o'rnatilmagan yoki tizim uni topa olmayapti. Windows'da o'rnatishda "Add Python to PATH" katagini belgilamagan bo'lishingiz mumkin. macOS va Linux'da `python3 salom.py` deb ko'ring.
:::

## Yo'l nima?

Terminalda har bir faylning manzili — **yo'l**. U ikki xil bo'ladi.

**Absolyut yo'l** — to'liq manzil, ildizdan boshlanadi: `/Users/ali/mening_loyiham/salom.py`. Qayerda turganingizdan qat'i nazar ishlaydi.

**Nisbiy yo'l** — hozirgi papkaga nisbatan: `salom.py` yoki `../boshqa/salom.py`. Qisqa, lekin hozirgi joyga bog'liq.

Buni Python ham tushunadi:

```python
import os
print(os.getcwd())
```

Bu dastur hozirgi papkaning to'liq yo'lini chiqaradi. `import` — boshqa birov yozgan tayyor kodni olish usuli; bu haqda keyin batafsil gaplashamiz.

## Klaviatura hiylalari

Terminalda vaqtni tejaydigan to'rt narsa:

- **`↑` (yuqori strelka)** — oldingi buyruqni qaytaradi. Qayta yozish shart emas.
- **`Tab`** — fayl nomini to'liq yozib tugatadi. `salo` deb `Tab` bosangiz, `salom.py` bo'ladi.
- **`Ctrl + C`** — ishlab turgan dasturni to'xtatadi. Dastur "osilib qolsa" shu ishlatiladi.
- **`clear`** — ekranni tozalaydi (chiqishni o'chirmaydi, faqat ko'rinishni).

Bu to'rttasi bilan terminal sizga "begona" bo'lib qolmaydi.

:::maslahat
Terminalda xato qilishdan qo'rqmang. `ls`, `cd`, `pwd` — bularning hech biri faylni o'chirmaydi yoki buzmaydi. Ular faqat qaraydi va yuradi. O'chirish uchun alohida buyruq bor va siz uni tasodifan bosmaysiz.
:::

:::topshiriq
Terminalda o'zingizning "ish papkangizni" yarating: `mkdir kod`, keyin `cd kod`, keyin `pwd` bilan tekshiring, keyin `ls` bilan bo'shligini ko'ring. Keyin `cd ..` bilan orqaga qaytib, yana `pwd` bosing. Farqni his qildingizmi?
:::

## Bob yakuni

Terminal — bu qo'rqinchli qora oyna emas, shunchaki tezroq yo'l. Uchta buyruq (`pwd`, `ls`, `cd`) kundalik ishning 80 foizini qoplaydi.

Keyingi bobda hammasini birlashtirib, birinchi haqiqiy loyihani yozamiz.

:::bilasizmi
Kompyuter sichqonchasi keng tarqalguncha (1960-yillar oxiri) dasturchilar faqat terminal bilan ishlashgan. Ya'ni siz hozir ishlatayotgan qora oyna — sichqonchadan ham qadimiy.
:::

:::test
1. `pwd` buyrug'i nima qiladi?
   + hozirgi papkaning to'liq yo'lini ko'rsatadi
   - papkadagi fayllarni sanaydi
   - yangi papka yaratadi
   ~ pwd = print working directory.
2. Bir qadam yuqoridagi papkaga qanday o'tiladi?
   + `cd ..`
   - `cd .`
   - `cd /`
   ~ Ikki nuqta — "yuqoridagi papka".
3. `python salom.py` buyrug'i nima qiladi?
   + joriy papkadagi salom.py faylini ishga tushiradi
   - salom.py faylini yaratadi
   - Python'ni o'rnatadi
   ~ Avval `cd` bilan to'g'ri papkaga kirish kerak.
4. `command not found` xatosining eng ko'p sababi?
   + Python o'rnatilmagan yoki PATH'ga qo'shilmagan
   - fayl nomi xato
   - internet yo'q
   ~ Windows'da o'rnatishda "Add Python to PATH" katagi shu uchun kerak.
5. `Tab` tugmasi terminalda nima qiladi?
   + fayl yoki papka nomini to'liq yozib beradi
   - buyruqni bekor qiladi
   - yangi qator ochadi
   ~ Bu nom xatolarini kamaytiradi va vaqtni tejaydi.
:::
