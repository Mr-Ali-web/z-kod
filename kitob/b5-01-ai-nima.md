---
id: b5-01
nom: Sun'iy intellekt aslida nima qiladi
bolim: 5
bolimNomi: AI
tartib: 1
vaqt: 20
xulosa: Model "bashorat" qilishini, nega ba'zan ishonch bilan xato aytishini va unga qanday savol berish mumkinligini tushunasiz.
---

ChatGPT, Claude, Gemini — uchtasi ham bir xil printsipda ishlaydi. Agar shu printsipni bilsangiz, ular bilan ishlash osonlashadi: qachon ishonish, qachon tekshirish kerakligini bilib qolasiz.

## Model — bu funksiya

:::rasm assets/rasm/keyingi-soz.jpg | Model "javobni bilmaydi" — u keyingi so'zni bosqichma-bosqich taxmin qiladi.

Dasturlashdagi funksiya: kirish beriladi, chiqish olinadi. Model ham shunday: **matn kiradi, matn chiqadi**.

Farqi shundaki, uni siz yozmagansiz. Uni **misollardan** o'rgatishgan: milliardlab matn — kitoblar, saytlar, forumlar, kod. Model shu matnlarda qanday so'z qaysi so'zdan keyin kelishini statistika sifatida yodlab olgan.

Ya'ni model "javobni bilmaydi". U **keyingi so'zni bashorat qiladi**, keyin yana, keyin yana.

## Bashoratni o'z qo'lingiz bilan ko'rish

```python
import random
random.seed(7)

matn = "men kod yozaman va men kod o'qiyman va men kod yozaman"
sozlar = matn.split()
keyingi = {}

for i in range(len(sozlar) - 1):
    keyingi.setdefault(sozlar[i], []).append(sozlar[i + 1])

holat = "men"
natija = [holat]
for _ in range(6):
    variantlar = keyingi.get(holat, [])
    if not variantlar:
        break
    holat = random.choice(variantlar)
    natija.append(holat)

print(" ".join(natija))
```

Bu juda sodda "model": u faqat bitta matndan o'rganadi. Katta modellar xuddi shu ishni milliardlab matnda qiladi — shuning uchun ularning bashorati mazmunli ko'rinadi. Lekin **mexanizm bir xil**.

Shu sababli model grammatikani ham, faktlarni ham bir xil tarzda "biladi": ikkalasi ham statistik naqsh.

## Nega u ishonch bilan xato aytadi

Model bilmagan savolga "bilmayman" demaydi — chunki uning ishi javob berish emas, **matnni davom ettirish**. Savolga javob matni qanday ko'rinishini biladi, shuning uchun o'xshash javob to'qiydi.

Bu **hallucination** deb ataladi — "gallyutsinatsiya". Misollar: mavjud bo'lmagan kitob nomi, noto'g'ri sana, ishlamaydigan kutubxona nomi, to'qima API metodi.

Qoida: **modeldan fakt emas, shakl so'rang**. "Bu kodni tushuntir", "bu matnni qisqartir", "bu xatoni izohla" — yaxshi. "2024-yilda qaysi qonun qabul qilindi" — tekshirishsiz ishlatmang.

## Nima uchun u sizning loyihangizni bilmaydi

Model o'z-o'zidan sizning fayllaringizni ko'rmaydi. Uni "o'qitish" — yangi ma'lumotni yodlash emas; u faqat suhbatdagi matnni ko'radi.

Shuning uchun yaxshi savol shunday boshlanadi: "Mana mening kodim: ..." Yoki: "Mana xato matni: ..."

Bu **kontekst** deb ataladi. Model qancha matn ko'ra oladi — uning "oynasi" bor; undan uzun suhbatda boshidagi ma'lumot unutiladi.

## Uchta amaliy xulosa

1. **Tekshir.** Kod ishlashini kompyuter aytadi, model emas. Har javobni ishga tushirib ko'ring.
2. **Kontekst ber.** Qisqa "ishlamayapti" o'rniga xato matni, kod va nima qilmoqchi bo'lganingizni yozing.
3. **Maxfiy ma'lumot yubormang.** Token, parol, mijoz ma'lumoti — bular modelga ketmasin. Ko'p chat xizmatlari suhbatni saqlaydi.

## AI yaxshi va yomon bo'lgan ishlar

**Yaxshi:**
- Tushuntirish: "bu funksiya nima qilyapti?"
- Takroriy matn: izohlar, test nomlari, commit xabarlari.
- Tarjima va qayta yozish: ohangni o'zgartirish.
- Boshlang'ich kod: keyin o'zingiz tuzatasiz.

**Yomon:**
- Aniq fakt va raqamlar (tekshirishsiz).
- Sizning loyihangiz haqidagi savollar (kontekst bermasangiz).
- Xavfsizlik qarorlari: "bu parol saqlash usuli xavfsizmi?" — javobini tekshirish kerak.
- Hissa va huquqiy maslahat.

:::ogoh
Modelga hech qachon haqiqiy maxfiy kalit, mijozning shaxsiy ma'lumoti yoki kompaniya ichki kodini yubormang. Chat tarixi saqlanadi va ba'zi xizmatlarda xodimlar ko'rishi mumkin. Kalitni sinash kerak bo'lsa, o'rniga `sk-test-123` kabi soxta qiymat yozing.
:::

:::topshiriq
Yuqoridagi bashorat kodini ishga tushiring va matnni o'zgartirib ko'ring: ikki marta "men" so'zini qo'shsangiz natija qanday o'zgaradi? Keyin AI dan bitta savol so'rang va javobdagi **har bir faktni** mustaqil manbadan tekshiring. Nechtasi to'g'ri chiqdi?
:::

:::bilasizmi
"Sun'iy intellekt" atamasi 1956-yilda, Dartmut konferensiyasida paydo bo'lgan — o'shanda olimlar 20 yil ichida odam darajasidagi mashina yasash mumkin deb o'ylashgan. Bugungi "generativ AI" esa boshqa yo'l bilan keldi: matematika va juda katta hisoblash quvvati. 2022-yildan keyin u oddiy foydalanuvchiga ham ochildi.
:::

:::test
1. Model aslida nima qiladi?
+ Keyingi so'zni bashorat qiladi
- Internetdan javob qidiradi
- Bazadan javob oladi
~ U matnni davom ettiradi; "qidirish" alohida vosita bo'lsa bo'ladi.

2. "Hallucination" nima?
+ Model ishonch bilan noto'g'ri ma'lumot aytishi
- Modelning sekinlashishi
- Matnning tarjimasi
~ Model javob bermaslikni emas, matnni davom ettirishni biladi.

3. Modelga loyihangiz haqida gapirish uchun nima kerak?
+ Kontekst berish — kod, xato, maqsad
- Kattaroq harflar bilan yozish
- Uzunroq savol berish
~ Model faqat suhbatdagi matnni ko'radi.

4. Qaysi vazifa AI uchun eng mos?
+ Kodni tushuntirish
- Aniq tarixiy sanalar
- Huquqiy maslahat
~ Matn bilan ishlash — uning kuchli tomoni; faktlar tekshirishni talab qiladi.

5. Maxfiy kalitni modelga yuborish mumkinmi?
+ Yo'q, hech qachon
- Ha, agar suhbatni o'chirsangiz
- Ha, agar kalit qisqa bo'lsa
~ Suhbat tarixi saqlanadi; soxta qiymat ishlatish kerak.
:::

Keyingi bob: savolni to'g'ri berish — prompt.
