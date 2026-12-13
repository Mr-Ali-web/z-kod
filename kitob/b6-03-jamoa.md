---
id: b6-03
nom: Jamoada ishlash — kod yolg'iz yozilmaydi
bolim: 6
bolimNomi: KARYERA
tartib: 3
vaqt: 18
xulosa: Shoxobcha, pull request, kod tekshiruvi va vazifa yozish odatlarini — jamoada ishlashning eng kerakli qismini o'rganasiz.
---

Yakka loyihada siz hamma qarorni o'zingiz qabul qilasiz. Jamoada bitta savol qo'shiladi: **boshqalar tushunadimi?**

Shu savol atrofida butun ish jarayoni qurilgan: shoxobcha, pull request, kod tekshiruvi.

## Shoxobcha — parallel dunyo

```bash
git switch -c havo-bot
```

Shoxobcha (branch) — asosiy kodning nusxasi: siz u yerda xotirjam tajriba qilasiz, `main` esa ishlab turadi. Tayyor bo'lgach, o'zgarishlar asosiyga qo'shiladi.

```bash
git switch main
git pull
git switch havo-bot
git merge main
```

`merge main` — "asosiy koddagi yangilanishlarni o'zimga olib kel". Buni tez-tez qiling: uzoq ajralib qolgan shoxobcha keyin ziddiyat (conflict) beradi.

## Pull request — taklif

GitHub'da shoxobchani yuborgach **Pull Request** (PR) ochasiz: "shu o'zgarishlarni asosiyga qo'shishni taklif qilaman".

Yaxshi PR:

- **Kichik** — 200–400 qator. Katta PR tekshirilmaydi, yopiladi.
- **Bitta maqsad** — bitta funksiya yoki bitta tuzatish. "Bir oz refactor ham qo'shdim" — muammo.
- **Tavsifli** — nima o'zgardi, nima uchun, qanday sinadingiz.
- **Ishlaydigan** — CI (avtomatik test) yashil bo'lsin.

## Kod tekshiruvi

Review — tanqid emas, **birgalikda tekshirish**. Ikki tomon uchun qoidalar:

**Tekshiruvchi sifatida:**
- Savol bering, buyruq bermang: "bu yerda bo'sh ro'yxat bo'lsa nima bo'ladi?" — "bu xato" dan yaxshiroq.
- Aniq qatorga yozing, umumiy gapirmang.
- Yaxshi joyni ham ayting: "testlar yaxshi yozilgan".

**Muallif sifatida:**
- Tanqidni kodga qarating, o'zingizga emas.
- Har izohga javob bering: tuzatdim, yoki "nega bunday qildim" deb tushuntiring.
- "Keyin tuzataman" deb qoldirmang — issue oching yoki hozir tuzating.

## Vazifa (issue) qanday yoziladi

Yomon: "bot ishlamayapti".

Yaxshi:

```
Sarlavha: /havo buyrug'i xato shahar nomida javob bermaydi

Qadamlar:
1. Botga /havo Toshknt yozdim (xato yozilgan)
2. Bot javob bermadi, terminalda KeyError chiqdi

Kutilgan: "Bunday shahar topilmadi" xabari
Haqiqiy: bot jim qoldi
```

Uch qism: qadamlar, kutilgan natija, haqiqiy natija. Bu format xatoni tezroq topishga yordam beradi — va o'zingizga ham.

## Xabar yozish odobi

Yozma muloqot ohangni yo'qotadi: "buni qildingizmi?" — ayblov bo'lib tuyulishi mumkin.

Uch qoida:

1. **Kontekst bering**: "PR #12 bo'yicha savolim bor" — "savolim bor" dan yaxshiroq.
2. **Aniq so'rang**: "bugun ko'rib chiqa olasizmi?" — "qachon bo'ladi?" dan yaxshiroq.
3. **Xato qilsangiz, darhol ayting**: "kechagi deploy'da xato ketdi, tuzatyapman" — eng yaxshi xabar.

## Kunlik oqim

Odatda shunday ko'rinadi:

1. Ertalab `git pull` — eng yangi kodni olish.
2. Vazifa (issue) tanlash.
3. Shoxobcha ochish.
4. Yozish, kichik commitlar.
5. PR ochish.
6. Izohlarni tuzatish.
7. Merge — keyin `main` dan yangi shoxobcha.

Bu "Git Flow" deb ataladigan katta tizimning soddalashtirilgan ko'rinishi. Kichik jamoada shu yetadi.

:::maslahat
PR ochishdan oldin o'zingizni tekshiring: kod ishlayaptimi, keraksiz `print` va izohlar qolmadimi, fayl nomlari to'g'rimi. O'z PR'ingizni birinchi bo'lib ko'rib chiqish — eng samarali odat.
:::

:::topshiriq
O'z loyihangizda jamoa sharoitini yasang: bitta shoxobcha ochib, kichik o'zgarish qiling va PR oching. Keyin o'zingizni tekshiruvchi sifatida tuting — uchta izoh yozing (bittasi savol, bittasi taklif, bittasi maqtov). Oxirida merge qiling. Bu mashq bir kunda "jamoa odati" ni beradi.
:::

:::bilasizmi
Linux yadrosi — dunyodagi eng katta ochiq loyihalardan biri — shu jarayon bilan rivojlanadi: minglab odam, har biri o'z shoxobchasida. Bir versiya chiqishi uchun o'n minglab o'zgarish ko'rib chiqiladi. Tartib bo'lmasa, bunday hajm ishlamaydi.
:::

:::test
1. Shoxobcha (branch) nima uchun kerak?
+ Asosiy kodni buzmasdan o'zgarish qilish uchun
- Kodni siqish uchun
- Kalitni saqlash uchun
~ `main` ishlab turadi, tajriba shoxobchada bo'ladi.

2. Yaxshi PR qanday bo'ladi?
+ Kichik, bitta maqsadli va tavsifli
- Iloji boricha katta
- Bo'sh tavsif bilan
~ Katta PR tekshirilmaydi.

3. Kod tekshiruvida qanday gapirish yaxshi?
+ Savol shaklida va aniq qatorga
- "Hammasi xato" deb umumiy
- Hech narsa yozmaslik
~ Savol muallifni o'ylashga undaydi.

4. Yaxshi issue'da nima bo'ladi?
+ Qadamlar, kutilgan va haqiqiy natija
- Faqat "ishlamayapti"
- Faqat skrinshot
~ Uch qism xatoni tez topishga yordam beradi.

5. Uzoq ajralgan shoxobcha nima uchun muammo?
+ Conflict ko'payadi va merge qiyinlashadi
- Kod sekinlashadi
- GitHub bloklaydi
~ Shuning uchun tez-tez `merge main` qilinadi.
:::

Oxirgi bob: shu kitobdan keyin nima qilish kerak.
