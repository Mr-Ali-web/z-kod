---
id: b5-04
nom: Loyiha — AI yordamchili repetitor
bolim: 5
bolimNomi: AI
tartib: 4
vaqt: 30
xulosa: AI ni botga ulab, foydalanuvchi savoliga o'z mavzusi bo'yicha javob beradigan, xatolarga chidamli repetitor yasaysiz.
---

Loyiha: bot, lekin oddiy emas. U foydalanuvchining savoliga **dars mavzusi doirasida** javob beradi va bilmagan narsasini o'ylab topmaydi.

Bu "AI ni mahsulotga aylantirish" ning eng kichik, lekin haqiqiy namunasi.

## Muammo: chegarasiz yordamchi

Oddiy "AI ga ulangan bot" juda tez foydasiz bo'lib qoladi:

- Har qanday savolga javob beradi — dars uchun emas, umumiy chat uchun.
- Bilmasa ham javob to'qiydi.
- Uzun javob yozadi, o'quvchi o'qimaydi.

Yechim — **cheklov**. Bot o'zini repetitor deb bilishi va faqat shu rolda gapirishi kerak.

## 1. System prompt

```
Sen "Z-KOD" kitobining repetitorisan. Faqat Python asoslari,
veb (HTML/CSS/JavaScript), API va botlar haqidagi savollarga javob berasan.

Qoidalar:
- Javob 5 qatordan oshmasin.
- Har javobda bitta kichik misol bo'lsin.
- Bilmasang "bu mavzu mening doiramda emas" deb ayt, taxmin qilma.
- Foydalanuvchi kod yuborsa, avval nima qilishini bir qatorda ayt, keyin tuzat.
- O'zbek tilida yoz, lotin alifbosida.
```

Bu matn — loyihaning eng muhim qismi. Kod o'zgarmasa ham, uni tahrirlab ohangni butunlay o'zgartirish mumkin.

## 2. Bot kodi

```python-namuna
import os
import requests
from telegram import Update
from telegram.ext import ApplicationBuilder, MessageHandler, filters

AI_KALIT = os.environ["AI_KALIT"]
BOT_TOKEN = os.environ["BOT_TOKEN"]
SYSTEM = open("prompts/repetitor.txt", encoding="utf-8").read()

def ai_javob(savol):
    try:
        javob = requests.post(
            "https://api.example.com/v1/chat",
            headers={"Authorization": "Bearer " + AI_KALIT},
            json={
                "model": "kichik-model",
                "messages": [
                    {"role": "system", "content": SYSTEM},
                    {"role": "user", "content": savol},
                ],
                "temperature": 0.3,
                "max_tokens": 400,
            },
            timeout=60,
        )
        if javob.status_code != 200:
            return "Hozir javob bera olmayapman. Keyinroq urinib ko'ring."
        return javob.json()["choices"][0]["message"]["content"]
    except requests.Timeout:
        return "Javob juda kechikdi. Qayta yuborib ko'ring."

async def xabar(update, context):
    savol = (update.message.text or "").strip()
    if len(savol) < 3:
        await update.message.reply_text("Savolingizni to'liqroq yozing.")
        return
    if len(savol) > 1500:
        await update.message.reply_text("Savol juda uzun — 1500 belgidan oshmasin.")
        return

    await update.message.chat.send_action("typing")
    javob = ai_javob(savol)
    await update.message.reply_text(javob)

app = ApplicationBuilder().token(BOT_TOKEN).build()
app.add_handler(MessageHandler(filters.TEXT, xabar))
app.run_polling()
```

Diqqat qiling: `SYSTEM` alohida fayldan o'qiladi. Promptni kodda saqlash — uni har safar qidirish demakdir.

## 3. Nima uchun cheklovlar shunday

- `len(savol) > 1500` — uzun matn tokenlarni yeb qo'yadi va pul ketadi.
- `max_tokens: 400` — javob cheksiz cho'zilmasin. Repetitor uchun qisqa javob yaxshiroq.
- `temperature: 0.3` — faktik javob uchun barqarorlik.
- `send_action("typing")` — foydalanuvchi kutayotganini ko'radi. Kichik detal, katta farq.
- `except requests.Timeout` — model sekin javob bersa, bot "o'lik" bo'lib qolmaydi.

## 4. Sifatni qanday o'lchash

Loyihani "ishlayapti" deb qabul qilish oson, lekin savol boshqa: **yaxshi** ishlayaptimi?

Beshta savol tuzing va har prompt o'zgarishidan keyin ularni qayta bering:

1. "for va while farqi nima?" — qisqa, aniq javob kerak.
2. "Mening kodim ishlamayapti" — bot savol berishi kerak, taxmin qilmasligi.
3. "Bugungi valyuta kursi qancha?" — doiradan tashqari, rad etishi kerak.
4. "JSON nima?" — misol bilan javob.
5. Uzun, 1 500 belgidan oshadigan matn — cheklov ishlashi kerak.

Har javobga baho qo'ying: yaxshi / o'rtacha / yomon. Beshta savoldan to'rttasi yaxshi bo'lsa — prompt tayyor.

## 5. Xarajatni nazorat qilish

- Har javobdan keyin `usage` dan token sonini logga yozing.
- Kunlik chegara qo'ying: `if kunlik_token > 100_000: javob berma`.
- Bir foydalanuvchi uchun daqiqada 5 so'rovdan ko'p bo'lmasin — aks holda kimdir botni "sog'ib" ketadi.

Bu uch qoida kichik loyihada ham, katta mahsulotda ham bir xil.

:::maslahat
Bot javobini saqlab qo'ying: `logs/savol-javob.jsonl` — har qatorda savol, javob va token soni. Bir haftadan keyin faylni o'qisangiz, foydalanuvchilar aslida nima so'rayotganini ko'rasiz. Bu — eng arzon tadqiqot.
:::

:::topshiriq
Loyihani tugating va uchta o'zgarishni sinab ko'ring: (1) system promptga "har javob oxirida bitta savol ber" qo'shing — suhbat uzayadimi? (2) `temperature` ni 0.3 dan 0.8 ga ko'taring — javoblar yaxshilanadimi yoki buziladimi? (3) javobni 5 qatorga cheklang — foydaliroq bo'ldimi? Har o'zgarishdan keyin beshta test savolingizni qayta bering.
:::

:::bilasizmi
AI mahsulotlarida "yaxshi prompt" dan ko'ra muhimroq narsa — **chegara**. Foydalanuvchi AI javob bermasa ham xafa bo'lmaydi, lekin noto'g'ri javob bersa ishonchni yo'qotadi. Shuning uchun ko'p kompaniyalar "javob bermaslik" ni ham muvaffaqiyat deb hisoblaydi.
:::

:::test
1. System prompt nima uchun kerak?
+ Botning roli va chegarasini belgilash uchun
- Kalitni saqlash uchun
- Javobni tezlashtirish uchun
~ U har so'rovda qo'shiladigan umumiy qoida.

2. Nega prompt alohida faylda saqlanadi?
+ Uni kodni o'zgartirmasdan tahrirlash oson
- Python uni o'qiy olmaydi
- Token kamayadi
~ Matn va kodni ajratish — amaliy odat.

3. `max_tokens` nima qiladi?
+ Javob uzunligini cheklaydi
- Savol uzunligini cheklaydi
- Kalitni yangilaydi
~ U chiqish hajmini va xarajatni cheklaydi.

4. Doiradan tashqari savolga bot nima qilishi kerak?
+ Bilmaganini aytib, rad etishi
- Taxminiy javob berishi
- Javobni uzzunroq yozishi
~ Noto'g'ri javob ishonchni yo'qotadi.

5. Prompt o'zgarganini qanday tekshirasiz?
+ Tayyor 5 savollik to'plam bilan qayta sinab
- Bir marta o'zingiz sinab
- Bot maqtashiga qarab
~ O'lchovsiz o'zgarish — tasodif.
:::

Keyingi bob — AI bilan birga kod yozish: qaysi vosita nima qiladi, promptni qanday tuzish kerak va AI kodini qanday tekshirish kerak.
