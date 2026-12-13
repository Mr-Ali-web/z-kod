---
id: b6-01
nom: GitHub — sizning haqiqiy rezyumeni
bolim: 6
bolimNomi: KARYERA
tartib: 1
vaqt: 18
xulosa: Profilingizni ish beruvchi ko'radigan tarzda tuzashni: uchta loyiha, yaxshi README va tartibli commit tarixini o'rganasiz.
---

Rezyumeda "Python bilaman" deb yozish oson. Uni isbotlash qiyin. GitHub esa o'zi isbotlaydi: kod, tarix, izohlar — hammasi ko'rinadi.

Ish beruvchi odatda ikki narsani tekshiradi: **kod ishlaydimi** va **odam tartiblimi**. Ikkalasi ham repozitoriyda ko'rinadi.

## Uchta loyiha yetadi

Yigirmata yarim tayyor loyihadan ko'ra, uchtasi ishlaydigan bo'lgani yaxshi. Tanlash mezoni:

1. **Bittasi veb** — portfolio sahifa yoki kichik o'yin. HTML/CSS/JS ko'rinadi.
2. **Bittasi bot yoki skript** — API bilan ishlaydi. Amaliy foyda ko'rinadi.
3. **Bittasi "o'zim uchun"** — sizni qiziqtirgan narsa. Bu yerda eng ko'p savol tug'iladi.

Har biri **ishlaydigan** bo'lsin: ochiladi, javob beradi, xato bermaydi. Yarim tayyor loyiha "men boshlashni bilaman, tugatishni bilmayman" degan xabar beradi.

## Profil sahifasi

To'rt narsa to'ldirilgan bo'lsin:

- **Rasm** — bo'sh kvadrat emas.
- **Ism** — taxallus emas, haqiqiy ism.
- **Bio** — bir qator: "Python va JavaScript bilan kichik loyihalar yasayman. Toshkent."
- **Aloqa** — Telegram yoki email. Ishlaydigan manzil.

GitHub'da **pinned repositories** bo'limi bor: uchta eng yaxshi loyihani u yerga qo'ying. Profilga kirgan odam birinchi navbatda shularni ko'radi.

## README — birinchi taassurot

Ochilgan repozitoriy avval README ni ko'rsatadi. Uning tuzilishi:

```markdown
# Ob-havo boti

Telegram bot: shahar nomini yozasiz, joriy haroratni qaytaradi.

## Nima qiladi
- Shahar nomidan koordinata topadi
- Joriy haroratni oladi
- Xato kiritishni tekshiradi

## Ishga tushirish
1. `python3 -m venv venv && source venv/bin/activate`
2. `pip install -r requirements.txt`
3. `.env` faylida `BOT_TOKEN` ni kiriting
4. `python bot.py`

## Ishlatilgan
Python 3.11, python-telegram-bot, Open-Meteo API
```

To'rt qism: nima, qanday ishlaydi, qanday ishga tushiriladi, nima ishlatilgan.

Ekran rasmi (`screenshot.png`) ham qo'shilsa — juda yaxshi. "Ko'rish" va "o'qish" bir xil emas.

## Commit tarixi ham o'qiladi

Ish beruvchi commitlarga qaraydi. Uchta narsa ko'rinadi:

- **Ritm**: har kuni kichik commit — o'rganish jarayoni ko'rinadi. Bir kunda 40 fayl, keyin ikki oy jim — boshqa xabar.
- **Xabarlar**: `update`, `fix`, `asdf` — beparvolik belgisi. `Botga /kub buyrug'i qo'shildi` — tartib.
- **Hajm**: bitta commitda 2 000 qator — tekshirib bo'lmaydi. Kichik commitlar yaxshi.

O'zingizning eski commitlaringizni o'chirish shart emas. Ular tarix — o'sish ko'rinadi.

## Nima qo'ymaslik kerak

- **Kalitlar va parollar.** Token, `.env`, `config.json` ichidagi maxfiy qiymatlar.
- **Boshqa odamning kodi**, o'zingizniki deb. Nusxa ko'chirilgan loyiha birinchi savolda ochiladi.
- **Tutorial nusxalari.** "YouTube'dagi kurs loyihasi" — o'rganish uchun yaxshi, portfolio uchun emas. Uni o'zgartiring yoki boshqa narsa qiling.
- **Bo'sh repozitoriylar.** Ular faqat tartibsizlik ko'rsatadi.

## Kichik detal: litsenziya va `.gitignore`

Bo'sh `.gitignore` — "bu odam hali ko'p loyiha ko'rmagan" degani. Kamida `venv/`, `__pycache__/`, `.env`, `.DS_Store` bo'lsin.

Litsenziya shart emas, lekin ochiq loyihaga `MIT` qo'yish odob: "kodimni ishlatsangiz bo'ladi".

:::maslahat
Har loyihaga bitta jumlalik "nima uchun qildim" yozing: "Do'stim har kuni ob-havoni so'raydi — shuning uchun bot yozdim". Bu jumla README ning boshida tursin. Ish beruvchi kodni emas, **odamni** yollaydi — va sababni ko'rishi muhim.
:::

:::topshiriq
Uchta repozitoriyangizni tanlang va ularni "ish beruvchi ko'zi bilan" tekshiring: README bormi, ishga tushirish qadamlari to'g'rimi, `.env` yo'qmi, commit xabarlari tushunarlimi. Uchta eng katta kamchilikni yozib, bir hafta ichida tuzating. Keyin pinned repositories bo'limiga qo'ying.
:::

:::bilasizmi
Ko'p kompaniyalar GitHub profilini rezyumedan oldin ko'radi — ayniqsa dasturchi lavozimlarida. Ba'zi joylarda CV umuman so'ralmaydi: "havola yuboring" deyishadi. Shuning uchun profilni "keyin tuzataman" deb qoldirish — vaqtni yo'qotish.
:::

:::test
1. Portfolioda nechta loyiha yetarli?
+ Uchta ishlaydigan loyiha
- O'nta boshlangan loyiha
- Faqat bitta
~ Sifat miqdordan muhim.

2. README da nima bo'lishi kerak?
+ Nima qiladi, qanday ishga tushiriladi, nima ishlatilgan
- Faqat muallif ismi
- Faqat litsenziya matni
~ Birinchi taassurot shu fayldan boshlanadi.

3. Qaysi commit xabari yaxshi?
+ `Botga /kub buyrug'i qo'shildi`
- `update`
- `asdf`
~ Xabar nima o'zgarganini aytadi.

4. Repozitoriyga nima qo'yilmaydi?
+ Token, parol va `.env` fayllar
- README
- `.gitignore`
~ Maxfiy ma'lumot ochiq repoda hammaga ko'rinadi.

5. Pinned repositories nima uchun kerak?
+ Eng yaxshi loyihalarni profil tepasida ko'rsatish uchun
- Kodni tekshirish uchun
- Kalitlarni saqlash uchun
~ Profilga kirgan odam birinchi shularni ko'radi.
:::

Keyingi bob: qaysi yo'nalishni tanlash va u qanday ishlaydi.
