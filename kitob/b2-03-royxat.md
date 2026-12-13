---
id: b2-03
nom: Ro'yxat — ko'p narsani bir joyda saqlash
bolim: 2
bolimNomi: MANTIQ
tartib: 3
vaqt: 17
xulosa: Ro'yxat yaratishni, unga qo'shishni, indeks bilan murojaat qilishni va sikl bilan aylanib chiqishni o'rganasiz.
---

Bir o'zgaruvchida bitta qiymat saqlanadi. Lekin 20 savolni 20 ta o'zgaruvchiga yozasizmi? `savol1`, `savol2`, ... `savol20`?

Yo'q. Buning uchun **ro'yxat** bor.

## Ro'yxat yaratish

Ro'yxat — kvadrat qavs ichida, vergul bilan ajratilgan qiymatlar:

```python
savollar = ["Poytaxt?", "7 * 8?", "Yilda nechta oy?"]
print(savollar)
```

Har xil turdagi qiymatlar bo'lishi mumkin:

```python
aralash = ["Aziza", 16, 1.62, True]
print(aralash)
```

Lekin amalda bir turdagi qiymatlar ko'proq ishlatiladi.

## Indeks — tartib raqami

Har bir element o'z raqamiga ega. Raqamlash **noldan** boshlanadi:

```python
savollar = ["Poytaxt?", "7 * 8?", "Yilda nechta oy?"]
print(savollar[0])
print(savollar[1])
```

Natija: `Poytaxt?` va `7 * 8?`. `savollar[0]` — birinchi element. Bu ham sikl bilan bir xil mantiq: noldan boshlanadi.

Manfiy indeks oxiridan sanaydi:

```python
savollar = ["Poytaxt?", "7 * 8?", "Yilda nechta oy?"]
print(savollar[-1])
```

Natija: `Yilda nechta oy?` — oxirgi element.

:::ogoh
Mavjud bo'lmagan indeksga murojaat qilsangiz `IndexError: list index out of range` chiqadi. Uch elementli ro'yxatda `savollar[3]` yo'q — indekslar `0`, `1`, `2`.
:::

## Uzunlik va qo'shish

```python
savollar = ["Poytaxt?", "7 * 8?"]
print(len(savollar))
savollar.append("Yilda nechta oy?")
print(len(savollar))
print(savollar)
```

`len()` — elementlar soni. `append()` — oxiriga qo'shadi.

Mavjud elementni o'zgartirish ham mumkin:

```python
savollar = ["Poytaxt?", "7 * 8?"]
savollar[1] = "8 * 7 nechchi?"
print(savollar)
```

Elementni o'chirish:

```python
savollar = ["Poytaxt?", "7 * 8?", "Ortiqcha"]
savollar.remove("Ortiqcha")
print(savollar)
```

## Sikl bilan aylanib chiqish

Ro'yxatning eng katta foydasi — sikl bilan birga ishlashi:

```python
savollar = ["Poytaxt?", "7 * 8?", "Yilda nechta oy?"]
for savol in savollar:
    print("Savol:", savol)
```

Uch qator. Yigirma savol ham shu uch qator bilan chiqadi — bu 1-bobdagi asosiy g'oyaning amaliy ko'rinishi.

## Element bor-yo'qligini tekshirish

```python
savollar = ["Poytaxt?", "7 * 8?"]
if "Poytaxt?" in savollar:
    print("Bu savol ro'yxatda bor")
```

`in` — "ichida bormi". Javob `True` yoki `False`.

## Bo'lak (slice)

Ro'yxatning bir qismini olish mumkin:

```python
sonlar = [10, 20, 30, 40, 50]
print(sonlar[1:3])
print(sonlar[:2])
print(sonlar[2:])
```

Natija: `[20, 30]`, keyin `[10, 20]`, keyin `[30, 40, 50]`. `[bosh:oxir]` — boshlanish kiradi, oxiri kirmaydi (xuddi `range` kabi).

## Satr va ro'yxat

`input` har doim matn qaytaradi, lekin ro'yxat kerak bo'lsa, `split()` yordam beradi:

```python
matn = "olma, nok, uzum"
mevalar = matn.split(", ")
print(mevalar)
```

Natija: `['olma', 'nok', 'uzum']`. `split` matnni bo'laklarga ajratadi.

## Ro'yxat bilan ishlashning olti buyrug'i

| Buyruq | Vazifasi |
|---|---|
| `len(r)` | elementlar soni |
| `r.append(x)` | oxiriga qo'shish |
| `r.remove(x)` | qiymat bo'yicha o'chirish |
| `r[0]` | birinchi element |
| `r[-1]` | oxirgi element |
| `x in r` | bor-yo'qligini tekshirish |

Shu oltitasi kundalik ishning aksariyatini qoplaydi.

:::topshiriq
1. O'zingizning sevimli 5 ta filimingiz ro'yxatini yarating va sikl bilan raqamlangan holda chiqaring.
2. `append` bilan ro'yxatga 6-chisini qo'shing.
3. `len` bilan nechta element borligini tekshiring.
4. `sonlar = [5, 12, 3, 8]` ro'yxatidagi eng katta sonni **sikl bilan** toping (maslahat: `eng_katta` nomli o'zgaruvchi olib, har element bilan solishtiring).
:::

## Bob yakuni

Ro'yxat — bitta nom ostida ko'p qiymat. Indeks noldan boshlanadi, `append` qo'shadi, `len` sanaydi, sikl aylanib chiqadi. Shu to'rttasi bilan keyingi boblarda haqiqiy ma'lumot bilan ishlaysiz.

:::bilasizmi
Ro'yxat nima uchun noldan boshlanadi? Sabab tarixiy: C tilida indeks "manzildan siljish" hisoblanadi, birinchi element esa manzilning o'zida turadi — siljish nolga teng.
:::

:::test
1. Uch elementli ro'yxatning oxirgi elementi qaysi indeksda?
   + 2
   - 3
   - 1
   ~ Indekslash noldan boshlanadi: 0, 1, 2.
2. `savollar[-1]` nima qaytaradi?
   + oxirgi elementni
   - birinchi elementni
   - xato beradi
   ~ Manfiy indeks oxirdan sanaydi.
3. `append` nima qiladi?
   + ro'yxat oxiriga yangi element qo'shadi
   - ro'yxatni bo'shatadi
   - elementni o'chiradi
   ~ Qo'shish uchun `append`, o'chirish uchun `remove`.
4. `len([1, 2, 3, 4])` natijasi?
   + 4
   - 3
   - 5
   ~ Elementlar soni.
5. `"olma" in ["nok", "olma"]` natijasi?
   + True
   - False
   - xato
   ~ `in` bor-yo'qligini tekshiradi.
:::
