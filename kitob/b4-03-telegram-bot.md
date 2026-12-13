---
id: b4-03
nom: Telegram bot — birinchi haqiqiy xizmat
bolim: 4
bolimNomi: XIZMAT
tartib: 3
vaqt: 22
xulosa: BotFather orqali bot yaratib, xabarlarga javob beradigan, holatni eslab qoladigan oddiy botni ishga tushirasiz.
---

Sayt — passiv: odam kelishi kerak. Bot — aktiv: odam Telegram'da, siz unga xabar yetkazasiz. Bot yozish veb-saytdan osonroq, chunki hosting, domen va brauzer bilan ishlash shart emas.

Birinchi loyiha sifatida u ideal: kod qisqa, natija darhol ko'rinadi.

## 1. Botni ro'yxatdan o'tkazish

1. Telegram'da **@BotFather** ni toping.
2. `/newbot` yuboring.
3. Nom bering (`Mening Birinchi Botim`), keyin username (`mening_birinchi_bot`) — oxiri `bot` bilan tugashi shart.
4. BotFather sizga uzun **token** beradi: raqamlar, ikki nuqta va harflar.

Token — botning paroli. U bilan har kim botingiz nomidan yozishi mumkin. Uni hech kimga ko'rsatmang, ekranga chiqarmang, GitHub'ga yubormang.

## 2. O'rnatish

```bash
python3 -m venv venv
source venv/bin/activate
pip install python-telegram-bot
```

`venv` — loyiha uchun alohida muhit: kutubxonalar tizimga aralashmaydi. Windows'da faollashtirish: `venv\Scripts\activate`.

## 3. Token va birinchi xabar

Loyiha papkasida `.env` fayl yarating. Ichiga bitta qator yozing: `BOT_TOKEN=` va teng belgisidan keyin BotFather bergan tokenni qo'ying. Bu faylni hech qayerga yubormang.

Keyin `bot.py`:

```python-namuna
import os
from telegram import Update
from telegram.ext import ApplicationBuilder, MessageHandler, CommandHandler, filters

TOKEN = os.environ.get("BOT_TOKEN")
if not TOKEN:
    raise SystemExit("BOT_TOKEN yo'q — .env faylini yuklang")

async def start(update, context):
    await update.message.reply_text("Salom! Menga biror narsa yozing.")

async def javob(update, context):
    matn = update.message.text
    await update.message.reply_text("Siz yozdingiz: " + matn)

app = ApplicationBuilder().token(TOKEN).build()
app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.TEXT, javob))
app.run_polling()
```

Ishga tushirish:

```bash
set -a; source .env; set +a
python bot.py
```

Telegram'da botga `/start` yozing. Javob keladi. Terminalda to'xtatish — `Ctrl+C`.

## 4. Nima bo'layapti

- `CommandHandler("start", start)` — `/start` buyrug'i kelganda `start` funksiyasi ishlaydi.
- `MessageHandler(filters.TEXT, javob)` — oddiy matnli xabar kelganda `javob` ishlaydi.
- `update` — kelgan xabar haqidagi hamma ma'lumot: kim yozdi, qaysi chatda, nima dedi.
- `context` — botning qo'shimcha asboblari.
- `async` / `await` — Telegram kutubxonasi asinxron: javob kelguncha bot boshqa xabarlarni ham qabul qiladi.

Tartib muhim: handlerlar **yuqoridan pastga** tekshiriladi. `CommandHandler` ni `MessageHandler` dan oldin qo'yish kerak, aks holda `/start` ham oddiy matn sifatida ushlanadi.

## 5. Holatni eslab qolish

Bot "qaysi qadamda" ekanini bilishi kerak bo'ladi. Eng oddiy yechim — lug'at:

```python-namuna
foydalanuvchi = {}

async def savol(update, context):
    uid = update.effective_user.id
    foydalanuvchi[uid] = {"qadam": "ism"}
    await update.message.reply_text("Ismingiz nima?")

async def ism_ol(update, context):
    uid = update.effective_user.id
    holat = foydalanuvchi.get(uid)
    if not holat or holat.get("qadam") != "ism":
        return
    holat["ism"] = update.message.text
    holat["qadam"] = "tayyor"
    await update.message.reply_text("Tanishganimdan xursandman, " + holat["ism"] + "!")
```

`update.effective_user.id` — har bir odamning noyob raqami. Lug'at esa **xotirada**: bot qayta ishga tushsa, hamma holat yo'qoladi. Doimiy saqlash uchun baza kerak — buni keyinroq ko'ramiz.

## 6. Nima qilmaslik kerak

- **Tokenni kodga yozmang.** Faqat `.env`.
- **`while True:` bilan xabarlarni o'zingiz so'ramang** — kutubxona bor.
- **Foydalanuvchi matnini ishonmang.** Uzunligini tekshiring, kerak bo'lsa cheklang; aks holda kimdir 10 000 belgili xabar yuborib botni sekinlashtiradi.
- **Har xabarga javob bermang, agar bot guruhda bo'lsa.** Guruhda bot faqat unga murojaat qilinganda javob berishi kerak.

:::ogoh
Token ochilib qolsa, @BotFather da `/revoke` bilan uni bekor qiling va yangisini oling. GitHub'ga tasodifan tushgan tokenlar bot orqali o'g'irlanadi va sizning hisobingizdan spam yuboriladi — bunday holatda Telegram botni bloklaydi.
:::

:::topshiriq
Botga uchinchi buyruq qo'shing: `/yordam` — u qisqa yo'riqnoma chiqarsin. Keyin kubni tashlash funksiyasini yozing: foydalanuvchi `/kub` yozsa, bot 1 dan 6 gacha son yuborsin (`random.randint`). Uchinchi qadam: botga `/ism` buyrug'i bilan ismni saqlash va keyingi xabarda undan foydalanishni qo'shing.
:::

:::bilasizmi
Telegram botlari 2015-yilda ochildi va birinchi yilda 100 mingdan ortiq bot paydo bo'ldi. Ko'p maktablar, kafelar va yetkazib berish xizmatlari o'z ilovasini yozmasdan, bot bilan ishlaydi — sababi oddiy: ilova o'rnatish kerak, bot esa allaqachon hammaning telefonida.
:::

:::test
1. BotFather nima beradi?
+ Botning tokenini
- Botning kodini
- Botning serverini
~ Token — botning paroli, u maxfiy saqlanadi.

2. `/start` buyrug'ini qaysi handler ushlaydi?
+ `CommandHandler("start", ...)`
- `MessageHandler(filters.TEXT, ...)`
- `CommandHandler("help", ...)`
~ Handlerlar yuqoridan pastga tekshiriladi, shuning uchun tartib muhim.

3. `update` obyektida nima bor?
+ Kelgan xabar va uni yuborgan odam haqidagi ma'lumot
- Faqat botning nomi
- Faqat server manzili
~ `update.message`, `update.effective_user` — asosiy maydonlar.

4. Bot qayta ishga tushsa, lug'atdagi holat nima bo'ladi?
+ Yo'qoladi, chunki u xotirada
- Faylga yozilib qoladi
- Bazaga ko'chadi
~ Doimiy saqlash uchun fayl yoki baza kerak.

5. Tokenni qayerga yozish kerak?
+ `.env` fayliga, kodga emas
- `bot.py` ning boshiga
- GitHub'dagi README'ga
~ Kod bilan birga token ham tarqaladi.
:::

Bot ishladi — demak sizda haqiqiy ishlaydigan xizmat bor. Endi uni tartibli saqlash va boshqalarga ko'rsatish vaqti: Git.
