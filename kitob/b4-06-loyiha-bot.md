---
id: b4-06
nom: Loyiha — ob-havo boti
bolim: 4
bolimNomi: XIZMAT
tartib: 6
vaqt: 30
xulosa: API, JSON, bot va Git ni bitta ishlaydigan xizmatga birlashtirasiz: shahar nomini yozgan odamga havo ma'lumotini qaytaradigan bot.
---

Bo'limning hamma qismi bitta loyihaga yig'iladi:

- **API** — havo ma'lumotini beradigan xizmat.
- **JSON** — javobni o'qish.
- **Bot** — foydalanuvchi bilan aloqa.
- **Git** — kodni saqlash va ko'rsatish.

Natija: shahar nomini yozasiz, bot javob qaytaradi.

## 1. API tanlash

Bepul va kalitsiz ishlaydigan xizmatdan boshlang, masalan `open-meteo`. Uning ikki endpoint'i kerak:

1. **Geokodlash** — shahar nomidan koordinata topadi.
2. **Prognoz** — koordinatadan haroratni oladi.

Hujjatni o'zingiz ochib, parametrlar nomini tekshiring: API lar vaqt o'tishi bilan o'zgaradi, shuning uchun kitobdagi misol emas, **hujjat** haqiqat.

## 2. Avval terminalsiz: cho'ntak sinov

Bot yozishdan oldin API ni alohida sinab ko'ring. Agar API ishlamasa, bot ham ishlamaydi — va xatoni qayerdan qidirishni bilmaysiz.

```python-namuna
import requests

def koordinata(shahar):
    javob = requests.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        params={"name": shahar, "count": 1, "language": "uz"},
        timeout=10
    )
    javob.raise_for_status()
    natijalar = javob.json().get("results") or []
    if not natijalar:
        return None
    birinchi = natijalar[0]
    return birinchi["latitude"], birinchi["longitude"], birinchi.get("name", shahar)

print(koordinata("Toshkent"))
```

`raise_for_status()` — status 200 bo'lmasa xato ko'taradi. Bu bilan "bo'sh javob" ni jimgina qabul qilib yubormaysiz.

## 3. Haroratni olish

```python-namuna
def harorat(lat, lon):
    javob = requests.get(
        "https://api.open-meteo.com/v1/forecast",
        params={"latitude": lat, "longitude": lon, "current": "temperature_2m"},
        timeout=10
    )
    javob.raise_for_status()
    return javob.json().get("current", {}).get("temperature_2m")

print(harorat(41.26, 69.21))
```

Diqqat: `.get("current", {})` — javob kutilmagan shaklda kelsa ham yiqilmaydi.

## 4. Botga ulash

```python-namuna
import os
from telegram import Update
from telegram.ext import ApplicationBuilder, MessageHandler, filters

async def havo(update, context):
    shahar = (update.message.text or "").strip()
    if len(shahar) < 2 or len(shahar) > 60:
        await update.message.reply_text("Shahar nomini yozing (2–60 belgi).")
        return

    joy = koordinata(shahar)
    if not joy:
        await update.message.reply_text("Bunday shahar topilmadi. Boshqacha yozib ko'ring.")
        return

    lat, lon, nom = joy
    daraja = harorat(lat, lon)
    if daraja is None:
        await update.message.reply_text("Haroratni olib bo'lmadi, keyinroq urinib ko'ring.")
        return

    await update.message.reply_text(nom + ": " + str(round(daraja)) + "°C")

app = ApplicationBuilder().token(os.environ["BOT_TOKEN"]).build()
app.add_handler(MessageHandler(filters.TEXT, havo))
app.run_polling()
```

Uchta `return` — uchta himoya. Har biri foydalanuvchiga aniq sabab aytadi. Bu "xato boshqaruvi" deb ataladi va uni keyin qo'shish o'rniga boshidan yozish osonroq.

## 5. Yaxshilash g'oyalari

Loyiha ishlagach, o'zingiz tanlang — hammasini birdan qilmang:

- **Keshlash**: bir shahar uchun 10 daqiqa ichida qayta so'ramaslik.
- **Xotira**: oxirgi qidirilgan shaharlar ro'yxati.
- **Tugmalar**: shahar nomini yozish o'rniga tugma bilan tanlash.
- **Eslatma**: har kuni ertalab 8:00 da ob-havoni yuborish.
- **Guruh rejimi**: faqat `/havo Toshkent` ga javob berish.

## 6. Topshirish

Loyiha tayyor bo'lganda uch narsa bo'lsin: ishlaydigan kod, README va havola. README da: nima qiladi, qanday ishga tushiriladi, qaysi API ishlatilgan, qaysi kalitlar kerak (nomlari).

:::ogoh
Bepul API larning **limiti** bor: daqiqada yoki oyda ma'lum so'rovdan keyin `429` qaytaradi. Botni do'stlaringizga tarqatishdan oldin limitni o'qing. Limit tugasa, bot "ishlamayapti" bo'lib qolmaydi — u chiroyli xabar yuborishi kerak.
:::

:::topshiriq
Loyihani uch bosqichda tugating: (1) API ni terminalda sinang va javobni chop eting; (2) botga ulang va uch xil shahar bilan sinab ko'ring — bittasi xato yozilgan bo'lsin; (3) Git'ga qo'yib, README yozing. Xato yozilgan shahar uchun bot nima dedi? Javob tushunarlimi?
:::

:::bilasizmi
Ko'p mashhur botlar ham shu uch qismdan iborat: API, mantiq, javob. Farq faqat miqyosda — bir kunda million so'rovga chidash uchun keshlash, navbat va bir nechta server qo'shiladi. Lekin poydevor bir xil, va siz uni endi bilasiz.
:::

:::test
1. Nega API ni avval terminalda sinash kerak?
+ Xatoni bot kodidan ajratish uchun
- Bot tezroq ishlashi uchun
- Token kerak bo'lmagani uchun
~ Ikki qatlamni birga sinash — xatoni topishni qiyinlashtiradi.

2. `raise_for_status()` nima qiladi?
+ Status 200 bo'lmasa xato ko'taradi
- Javobni saqlaydi
- So'rovni qayta yuboradi
~ Aks holda xato javob jimgina o'tib ketadi.

3. `.get("current", {})` nima uchun yozilgan?
+ Javobda kalit bo'lmasa ham yiqilmaslik uchun
- Tezroq ishlashi uchun
- JSON ni chiroyli qilish uchun
~ Zanjir xavfli: `None["temperature"]` xato beradi.

4. Botda uzunlikni tekshirish nima uchun kerak?
+ Juda uzun yoki bo'sh kiritishdan himoya qilish uchun
- Telegram talab qiladi
- Kod qisqarishi uchun
~ Foydalanuvchi matni har doim tekshiriladi.

5. `429` javobi nimani bildiradi?
+ So'rov limiti tugagan
- Shahar topilmadi
- Kalit xato
~ Limit tugaganda bot tushunarli xabar yuborishi kerak.
:::

4-bo'lim tugadi: endi siz API bilan gaplashasiz, bot yozasiz va loyihani internetga chiqarasiz. Keyingi bo'lim — sun'iy intellekt: uni o'z loyihangizga qanday ulash mumkin.
