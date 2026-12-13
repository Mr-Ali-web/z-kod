---
id: b4-02
nom: JSON — ma'lumotning umumiy tili
bolim: 4
bolimNomi: XIZMAT
tartib: 2
vaqt: 18
xulosa: JSON ni Python lug'atiga aylantirish, kerakli maydonni xavfsiz olish va API javobini tekshirishni o'rganasiz.
---

2-bo'limda lug'at bilan ishlagansiz. JSON — o'sha lug'atning **matn** ko'rinishi. API lar deyarli har doim shu formatda javob beradi.

```json
{
  "shahar": "Toshkent",
  "harorat": 24.5,
  "osmon": "ochiq",
  "kunlar": [
    {"sana": "2026-12-14", "harorat": 22},
    {"sana": "2026-12-15", "harorat": 19}
  ]
}
```

E'tibor bering: kalitlar qo'shtirnoq ichida, oxirgi elementdan keyin vergul yo'q, izoh yo'q. JSON qat'iy — bitta ortiqcha vergul butun javobni buzadi.

## Matndan Pythonga

```python
import json

matn = '{"shahar": "Toshkent", "harorat": 24.5, "kunlar": [{"sana": "2026-12-14"}]}'
malumot = json.loads(matn)

print(malumot["shahar"])          # Toshkent
print(malumot["harorat"] + 1)     # 25.5 — bu son, matn emas
print(malumot["kunlar"][0]["sana"])
```

`json.loads` — "load string", ya'ni matnni obyektga aylantiradi. Teskari yo'l — `json.dumps`:

```python
import json

xabar = {"holat": "ok", "ball": 12}
print(json.dumps(xabar))
print(json.dumps(xabar, ensure_ascii=False, indent=2))
```

`ensure_ascii=False` — o'zbekcha harflar `\u...` ga aylanmasin. `indent=2` — odam o'qiydigan chiroyli format.

## Xavfli joy: yo'q kalit

API har doim ham kutganingizdek javob bermaydi. Kalit yo'q bo'lsa, `malumot["harorat"]` programmani yiqitadi.

```python
malumot = {"shahar": "Toshkent"}

print(malumot.get("harorat", "noma'lum"))
print("harorat" in malumot)
```

`get()` — kalit bo'lmasa xato bermaydi, o'rniga standart qiymat qaytaradi. API bilan ishlaganda deyarli doim `get()` ishlatiladi.

Chuqur joydagi maydon uchun zanjir xavfli: `malumot["kunlar"][0]["harorat"]` — `kunlar` bo'sh bo'lsa yiqiladi. Xavfsiz variant:

```python
malumot = {"kunlar": [{"sana": "2026-12-14", "harorat": 22}]}

kunlar = malumot.get("kunlar") or []
birinchi = kunlar[0] if kunlar else {}
print(birinchi.get("harorat"))
```

## So'rov yuborish

JSON ni o'qishni bildik. Endi uni olish. Python'da eng oddiy yo'l — `urllib`, lekin amalda hamma `requests` ishlatadi. Bu kod **internet va o'rnatilgan kutubxona** talab qiladi:

```python-namuna
import requests

javob = requests.get(
    "https://api.example.com/v1/ob-havo",
    params={"shahar": "toshkent"},
    headers={"Authorization": "Bearer " + kalit},
    timeout=10
)

if javob.status_code == 200:
    malumot = javob.json()
    print(malumot.get("harorat"))
else:
    print("Xato:", javob.status_code, javob.text[:200])
```

Uch narsani ajratib oling:

- `params` — `?shahar=toshkent` qismini o'zi yasaydi, qo'lda yozib xato qilmaysiz.
- `timeout=10` — 10 sekund kutadi, keyin to'xtaydi. Usiz dastur "osilib" qolishi mumkin.
- `status_code == 200` — avval holatni tekshirish, keyin ma'lumotni o'qish.

`javob.json()` — `json.loads(javob.text)` bilan bir xil ish qiladi.

## Kalitni qayerdan olish

```python-namuna
import os

kalit = os.environ.get("OBHAVO_KALIT")
if not kalit:
    raise SystemExit("OBHAVO_KALIT topilmadi — .env faylini tekshiring")
```

`os.environ` — muhit o'zgaruvchilari. Kalit kodda emas, tizimda turadi. Buni keyingi bobda amalda qo'llaymiz.

:::maslahat
API javobini birinchi marta ko'rganingizda uni to'liq chop eting: `print(json.dumps(malumot, indent=2, ensure_ascii=False))`. Hujjatda yozilgan nom bilan haqiqiy javobdagi nom ko'pincha farq qiladi — `temp` yoki `temperature`, `city` yoki `name`.
:::

:::topshiriq
Quyidagi JSON ni faylga saqlang va undan uchta ma'lumotni chiqaring: eng issiq kun sanasi, o'rtacha harorat va nechta kun borligi.

```json
{"kunlar": [{"sana": "2026-12-14", "harorat": 22}, {"sana": "2026-12-15", "harorat": 19}, {"sana": "2026-12-16", "harorat": 25}]}
```

Keyin kodni ataylab buzib ko'ring: `kunlar` kalitini `kun` ga o'zgartiring va `get()` bilan dastur yiqilmasligiga erishing.
:::

:::bilasizmi
JSON ni Douglas Crockford 2001-yilda "topgan" — u aslida JavaScript'ning obyekt yozuvidan olingan, lekin tildan mustaqil qilib qisqartirilgan. Crockford uni hech qanday patent va litsenziyasiz qoldirdi: "buni ishlatsangiz bo'ldi". Shu sabab JSON bir necha yilda XML ni siqib chiqardi.
:::

:::test
1. `json.loads` nima qiladi?
+ JSON matnini Python obyektiga aylantiradi
- Obyektni faylga yozadi
- Matnni katta harflarga o'giradi
~ `loads` — load string; teskari yo'l `dumps`.

2. Kalit yo'q bo'lganda yiqilmaydigan usul qaysi?
+ `malumot.get("harorat")`
- `malumot["harorat"]`
- `malumot.harorat`
~ `get()` yo'q kalitda `None` yoki berilgan standart qiymat qaytaradi.

3. `params` argumenti nima uchun kerak?
+ So'rov parametrlarini xavfsiz qo'shish uchun
- Javobni tekshirish uchun
- Kalitni yashirish uchun
~ U `?shahar=toshkent` qismini o'zi to'g'ri yasaydi.

4. `timeout=10` nima qiladi?
+ 10 sekunddan keyin so'rovni to'xtatadi
- 10 marta qayta urinadi
- Javobni 10 sekundga keshlaydi
~ Usiz dastur javob kelmasa cheksiz kutishi mumkin.

5. `ensure_ascii=False` nima uchun ishlatiladi?
+ O'zbekcha harflar `\u` kodiga aylanmasin
- JSON ni tezlashtirish uchun
- Vergullarni olib tashlash uchun
~ Usiz chiqish o'qib bo'lmaydigan kodga aylanadi.
:::

Endi shu bilimni bitta amaliy narsaga aylantiramiz: Telegram bot.
