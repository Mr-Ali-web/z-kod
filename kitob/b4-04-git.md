---
id: b4-04
nom: Git — kodning vaqt mashinasi
bolim: 4
bolimNomi: XIZMAT
tartib: 4
vaqt: 20
xulosa: Commit, tarix va GitHub bilan ishlashni, hamda `.gitignore` bilan maxfiy fayllarni himoyalashni o'rganasiz.
---

Bir hafta oldin ishlagan kodni buzdingiz. Zaxira nusxa yo'q. Fayl nomi `bot-yangi-oxirgi-2.py` bo'lib qolgan. Tanish holatmi?

Git shu muammoni bir marta va butunlay yechadi: har o'zgarish tarixda qoladi, istalgan paytga qaytish mumkin, kim nima o'zgartirgani ko'rinadi.

## Uch qadam

```bash
git init
git add .
git commit -m "Birinchi versiya: salomlashuvchi bot"
```

- `git init` — papkani repozitoriyga aylantiradi. Bir marta, loyiha boshida.
- `git add .` — o'zgarishlarni "sahnaga" qo'yadi: "bularni yodda saqla".
- `git commit -m "..."` — tarixda bitta nuqta yaratadi.

`git add` va `commit` nega ikki qadam? Chunki har doim hamma faylni saqlash shart emas: bitta commit ichida faqat mantiqan bog'liq o'zgarishlar bo'lgani yaxshi.

## Holatni ko'rish

```bash
git status
git log --oneline
git diff
```

- `status` — nima o'zgargan, nima sahnada.
- `log --oneline` — tarix, har commit bir qatorda.
- `diff` — aniq nima o'zgargani (qatorlar bo'yicha).

`status` ni kuniga o'nlab marta ishlatasiz. U Git bilan muloqot: "hozir nima bo'lyapti?".

## Yaxshi commit nima

Yomon: `update`, `fix`, `asdf`, `yana bir narsa`.

Yaxshi: `Botga /kub buyrug'ini qo'sh`, `Xato: bo'sh xabar yuborilganda yiqilish tuzatildi`.

Amaliy qoida: commit xabari "nima qildim" emas, **"nima o'zgardi"** deb javob beradi. Olti oydan keyin o'zingiz o'qiysiz — va tushunishingiz kerak.

## Git nima uchun shunday tuzilgan

Git tarixni **suratlar** (snapshot) sifatida saqlaydi. Har commit — loyihaning o'sha lahzadagi to'liq holati. Shu sababli istalgan commitga qaytish bir buyruq:

```bash
git log --oneline
git checkout a1b2c3d
```

Oxirgi hash o'rniga o'zingizning commit raqamingizni qo'yasiz. Qaytgach, `git switch -` bilan eng yangi holatga qaytasiz.

:::ogoh
`git checkout` bilan ishlayotganda o'zgarishlaringiz bo'lsa, Git ogohlantiradi. `git reset --hard` va `git push --force` — xavfli buyruqlar: ular tarixni o'chirishi mumkin. Ularni faqat aniq nima qilayotganingizni bilsangiz ishlating va hech qachon umumiy (jamoa) shoxobchasida emas.
:::

## `.gitignore` — eng muhim fayl

Loyihada Git'ga **tushmasligi kerak** bo'lgan fayllar bor:

```
venv/
__pycache__/
.env
*.log
.DS_Store
```

`.gitignore` — istisnolar ro'yxati. Uni **birinchi commitdan oldin** yaratish kerak; keyin o'chirish qiyinroq, chunki fayl tarixda qolib ketadi.

`.env` ni ro'yxatga qo'shish — kalitlaringizni himoyalashning eng oddiy yo'li.

## GitHub — kodning uyi

Git — sizning kompyuteringizda. GitHub — internetdagi nusxa: zaxira, Portfelio va hamkorlik.

```bash
git remote add origin https://github.com/username/loyiha.git
git branch -M main
git push -u origin main
```

Birinchi marta push qilganda GitHub login va parol emas, **token** so'raydi (Settings → Developer settings → Personal access tokens). Token — parol o'rnida ishlatiladigan kalit.

Keyingi safar ikki buyruq yetadi:

```bash
git add .
git commit -m "O'zgarish tavsifi"
git push
```

## README — loyihaning yuzi

Har repozitoriyning ildizida `README.md` bo'lishi kerak. Uch savolga javob bersin:

1. **Bu nima?** Bir-ikki jumla.
2. **Qanday ishga tushiriladi?** Buyruqlar ketma-ket.
3. **Nima kerak?** Python versiyasi, kutubxonalar, `.env` dagi kalitlar nomi (qiymatlari emas).

Ochilgan repozitoriy birinchi navbatda README ni ko'rsatadi. U yozilmagan bo'lsa, loyiha tayyor emas.

:::maslahat
`.env.example` faylini yarating: unda kalitlarning **nomlari** bo'sh qiymat bilan turadi. Bu yangi odamga "qaysi kalitlar kerak" degan savolga javob beradi, qiymatlarni esa hech kim ko'rmaydi.
:::

:::topshiriq
Bot loyihangizni Git'ga qo'ying: `git init`, `.gitignore` (ichida `.env` va `venv/`), so'ng birinchi commit. GitHub'da bo'sh repozitoriy yaratib, `push` qiling. Oxirida README yozing va `.env` fayli GitHub'da **yo'qligini** brauzerda o'zingiz tekshiring.
:::

:::bilasizmi
Git ni Linus Torvalds 2005-yilda yozgan — Linux yadrosi uchun, va u atigi bir necha kunda ishlay boshlagan. Nomi inglizcha "git" so'zidan ("ahmoq") — Torvalds o'ziga xos hazil qilgan. Bugun dunyodagi deyarli har bir professional loyiha Git'da turadi.
:::

:::test
1. `git commit` nima qiladi?
+ Tarixda yangi nuqta yaratadi
- Fayllarni GitHub'ga yuboradi
- Repozitoriy yaratadi
~ GitHub'ga yuborish — `git push`; repozitoriy yaratish — `git init`.

2. `.gitignore` ga `.env` yozish nima uchun kerak?
+ Maxfiy kalitlar tarixga tushmasligi uchun
- Fayl tezroq ishlashi uchun
- Python uni o'qimasligi uchun
~ Tarixga tushgan kalitni keyin o'chirish juda qiyin.

3. `git status` nimani ko'rsatadi?
+ Qaysi fayllar o'zgarganini
- Barcha commitlarni
- Server manzilini
~ Tarix uchun `git log`, o'zgarish mazmuni uchun `git diff`.

4. Yaxshi commit xabari qanday bo'ladi?
+ Nima o'zgarganini aniq aytadi
- "update" deb yoziladi
- Bo'sh qoldiriladi
~ Olti oydan keyin o'zingiz o'qiysiz.

5. `README.md` da nima bo'lishi kerak?
+ Loyiha nima ekani va qanday ishga tushirilishi
- Faqat litsenziya
- Faqat muallif ismi
~ README — loyihaning birinchi taassuroti.
:::

Kod saqlanadi, tarix bor. Endi uni dunyoga ko'rsatamiz.
