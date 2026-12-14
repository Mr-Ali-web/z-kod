---
id: b5-05
nom: AI bilan birga kod yozish — Copilot, Cursor va vibe-coding
bolim: 5
bolimNomi: AI
tartib: 5
vaqt: 16
xulosa: AI sizga kod yozib beradi, lekin javobgarlik sizda qoladi. Yaxshi prompt yozishni, AI kodini tekshirishni va undan xavfsiz foydalanishni o'rganasiz.
---

2026-yilda kod yozish ikki xil ko'rinadi. Birinchisi — qadimgi usul: o'zingiz yozasiz, xatoni o'zingiz topasiz. Ikkinchisi — yangi usul: siz **nima kerakligini** aytasiz, AI birinchi variantni yozadi, siz tekshirasiz va tuzatasiz.

Ikkinchi usul tezroq. Lekin u "kod yozishni bilish shart emas" degani emas — aksincha, **tekshira olish** muhimroq bo'lib qoldi.

## Uch xil vosita, uch xil ish

Hammasi bir xil emas:

- **Chat** (ChatGPT, Claude, Gemini) — savol berasiz, kod bo'lagi olib, o'zingiz faylga qo'yasiz. Eng oddiy, eng ko'p ishlatiladigan usul.
- **Muharrir ichidagi yordamchi** (GitHub Copilot, Cursor, Codeium) — siz yozayotgan faylni ko'radi va keyingi qatorni taklif qiladi. `Tab` bilan qabul qilasiz.
- **Agent** (Claude Code, Codex CLI kabi buyruq qatori yordamchilari) — o'zi fayl ochadi, kod yozadi, buyruq ishga tushiradi, xatoni o'qib tuzatadi. Eng kuchli, eng ehtiyotkorlik talab qiladigan usul.

Boshlovchi uchun tartib shu: avval **chat**, keyin **muharrir yordamchisi**, agentga o'tishni keyin o'ylang. Agent qanchalik avtomatik ishlasa, uning xatosini payqash shunchalik qiyin.

## Nima uchun "vibe-coding" hamma joyda

Vibe-coding — "ishlashini his qilsam bo'ldi" degan uslub: promptni yozasiz, kod chiqadi, ishga tushiring, ishlasa davom etasiz. Kichik loyiha yoki o'quv mashqi uchun ajoyib. Katta loyihada esa xavfli, chunki uchta muammo bor:

1. **Kod ishlaydi, lekin siz uni tushunmaysiz.** Ertaga o'zgartirish kerak bo'lganda qotib qolasiz.
2. **Uchta faylda uchta xil uslub.** AI har safar noldan boshlaydi — loyiha "yamalgan" ko'rinadi.
3. **Xatolar jim qoladi.** Kod ishga tushadi, lekin noto'g'ri natija beradi. Buni faqat test topadi.

Shuning uchun qoida oddiy: **AI yozadi, siz tekshirasiz, test tasdiqlaydi.**

## Yaxshi promptning besh qismi

"Menga sayt yozib ber" — yomon prompt. Yaxshi prompt besh qismdan turadi:

1. **Vazifa** — aniq nima kerak: "Telegram bot yoz".
2. **Kontekst** — nima bilan ishlaydi: "Python 3.12, python-telegram-bot kutubxonasi".
3. **Cheklov** — nima qilmasin: "ma'lumotlar bazasi ishlatma, faylga saqla".
4. **Misol** — kirish va chiqish namunasi: "/start bosilganda 'Salom, ism' deb yozsin".
5. **Tekshiruv** — qanday bilamiz ishlaganini: "uchta holat uchun test yoz".

Beshinchisini ko'pchilik tashlab ketadi. Aynan shu qism AI kodini tekshiriladigan qiladi.

## AI kodini uch qadamda tekshirish

Birinchi qadam — **o'qish**. Har qatorni emas, lekin: qaysi fayllar o'zgardi, qanday funksiya qo'shildi, qanday kutubxona chaqirildi. Notanish funksiya bo'lsa — hujjatini oching.

Ikkinchi qadam — **sintaksis**. Python kod umuman to'g'rimi? Buni bir necha qatorda tekshirish mumkin:

```python
def tekshir(kod, nom="ai"):
    """AI bergan kod sintaksis jihatdan to'g'rimi."""
    try:
        compile(kod, "<%s>" % nom, "exec")
        return "sintaksis toza"
    except SyntaxError as xato:
        return "xato: %d-qatorda — %s" % (xato.lineno, xato.msg)

yaxshi = "def salom(ism):\n    return 'Salom, ' + ism\n"
yomon = "def salom(ism)\n    return 'Salom, ' + ism\n"

print(tekshir(yaxshi))
print(tekshir(yomon))
```

`compile()` kodni ishga tushirmaydi, faqat tekshiradi — shuning uchun AI bergan kodni avval shu bilan sinash xavfsiz.

Uchinchi qadam — **natija**. Kod ishladi, lekin to'g'ri natija berdimi? Buning uchun test kerak: kichik kirish, kutilgan chiqish. Test yo'q bo'lsa, AI dan test ham so'rang — va testni **o'zingiz** o'qib chiqing.

:::ogoh
AI bergan kodni hech qachon tekshirmasdan ishlab chiqarishga qo'ymang. Ayniqsa: parol va kalitlar bilan ishlaydigan kod, to'lov, foydalanuvchi ma'lumotlari va fayl o'chirish. Bu joylarda bitta xato — butun loyihaga zarar.
:::

## Nima uchun AI xato qiladi

AI kodni "eslab qolgan" namunalardan yasaydi. Uchta odatiy xatosi bor:

- **Yo'q funksiya o'ylab topadi.** `requests.get_json()` degan funksiya bo'lmasligi mumkin. Kod ishga tushganda `AttributeError` chiqadi.
- **Eski usulni taklif qiladi.** Kutubxona yangilangan, funksiya nomi o'zgargan bo'ladi.
- **Xavfsizlikni chetlab o'tadi.** Parolni kodda saqlaydi, SQL so'rovni to'g'ridan-to'g'ri matndan yasaydi.

Shuning uchun uch savol bering: bu funksiya haqiqatan bormi? versiyamga mosmi? maxfiy ma'lumot kodga tushmadimi?

## Maxfiylik: nima yubormaslik kerak

Chatga yozgan matn modelni o'rgatish uchun ishlatilishi mumkin. Shuning uchun:

- Parol, API kalit, token — hech qachon chatga yozilmaydi. `os.environ["KALIT"]` deb yozing.
- Foydalanuvchilarning haqiqiy ismlari, telefon raqamlari, manzillari — yubormang. O'rniga "foydalanuvchi1" yozing.
- Kompaniya kodini yuborishdan oldin ruxsat bor-yo'qligini bilib oling.

Bitta qoida yetadi: **chatga yozgan narsangizni ertaga hamma ko'radi deb o'ylang.**

## Ishlash oqimi: kichik qadamlar

AI bilan ishlaganda eng yaxshi usul — kichik qadam:

1. Bitta vazifani promptda ayting.
2. Kelgan kodni o'qing.
3. Ishga tushiring va test bilan tekshiring.
4. Ishladi — `git commit`. Ishmadi — xatoni promptga qo'shib qayta so'rang.

Shu tartibda har qadam qaytariladigan bo'ladi. Katta prompt bilan katta kod olib, uch kundan keyin "nima bo'layotganini tushunmayapman" degan holatga tushmaysiz.

:::maslahat
AI dan kod so'raganda "tushuntirib ber" deb qo'shing: "har funksiya nima qilishini bir qatorda izohla". Izohni o'qib, kodni tushunganingizni tekshirasiz. Tushunmagan qismingizni yana so'rang — bu bepul dars.
:::

:::topshiriq
Uchta tajriba qiling. (1) AI dan bitta funksiya so'rang, keyin `tekshir()` bilan sintaksisini tekshiring. (2) O'sha funksiyaga ikkita test yozdirib, testni o'zingiz o'qib chiqing — AI testda ham xato qilishi mumkin. (3) Ataylab noaniq prompt bering ("menga yaxshi kod yoz") va aniq prompt bilan solishtiring. Farqni yozib qo'ying — bu sizning shaxsiy prompt qo'llanmangiz bo'ladi.
:::

:::bilasizmi
2025-yildan boshlab ko'p kompaniyalar ishga qabulda "AI bilan ishlay olasizmi" deb so'raydi. Lekin ular AI yozgan kodni **tekshira oladigan** odamni qidiradi. Ya'ni savodxonlikning yangi ta'rifi: kod yozish + AI yozganini o'qish. Biri ikkinchisini bekor qilmaydi.
:::

:::test
1. AI bergan kodni birinchi navbatda nima qilish kerak?
+ O'qib chiqish va nima qilishini tushunish
- Darhol ishlab chiqarishga qo'yish
- Hech narsa — AI xato qilmaydi
~ Tushunmagan kodni ertaga tuzata olmaysiz.

2. `compile()` funksiyasi nimani tekshiradi?
+ Kodning sintaksisini, ishga tushirmasdan
- Kodning tezligini
- Internet aloqasini
~ Sintaksis xatosi eng ko'p uchraydigan xato.

3. Promptning qaysi qismi ko'p tashlab ketiladi?
+ Tekshiruv: qanday bilamiz ishlaganini
- Vazifa
- Kontekst
~ Tekshiruvsiz kodni tasdiqlab bo'lmaydi.

4. Chatga nima yozish mumkin emas?
+ API kalit va foydalanuvchi ma'lumotlari
- Xato xabari matni
- Funksiya nomi
~ Yozilgan matn modelni o'rgatishda ishlatilishi mumkin.

5. Vibe-coding qachon xavfli?
+ Katta loyihada, kodni tushunmasangiz
- Kichik o'quv mashqida
- Test yozilganda
~ Ishlaydigan, lekin tushunarsiz kod texnik qarz bo'lib qoladi.
:::

5-bo'lim tugadi. Oxirgi bo'lim — bu bilimni kasbga aylantirish.
