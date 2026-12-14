# Z-KOD — 21-asr uchun dasturlash kitobi

O'zbek tilida, Z avlodga mo'ljallangan dasturlash kitobi: 31 bob, 6 bo'lim,
har bobda test va amaliy topshiriq.

**O'qish:** https://mr-ali-web.github.io/z-kod/
**PDF:** https://mr-ali-web.github.io/z-kod/exportlar/z-kod.pdf

## Nima bor

- `kitob/` — 31 bob markdown ko'rinishida (manba)
- `index.html`, `assets/` — kitobni o'qiydigan sayt: mundarija, tun/kunduz,
  test savollari, XP va daraja, offline o'qish
- `profil.html` — profil sahifasi (Supabase bilan sinxronlash ixtiyoriy)
- `exportlar/z-kod.pdf` — kitobning tayyor PDF nusxasi (113 sahifa)
- `kunliklar/` — har kuni avtomatik qo'shiladigan kichik loyihalar

## Yasash va tekshirish

```bash
node tools/yig.js        # kitob/*.md -> matn.js (sayt o'qiydigan ma'lumot)
python3 tools/pdf.py     # kitob/*.md -> exportlar/z-kod.pdf
python3 tools/tekshir.py # kitobdagi barcha Python kod bloklarini ishga tushirib tekshiradi
node tools/kunlik.js     # bugungi kunlik mini-loyihani yasaydi
```

PDF tashqi kutubxonasiz yasaladi: `tools/pdf.py` markdown'ni o'zi PDF'ga
teradi, shrift o'lchamlarini tizimdagi Arial faylidan oladi.

## Kunlik loyihalar

`.github/workflows/kunlik.yml` har kuni ertalab GitHub serverida ishlaydi va
`kunliklar/` papkasiga bitta yangi, ishlaydigan mini-loyiha qo'shadi
(Python, JavaScript yoki HTML). Loyihalar ro'yxati: [`kunliklar/`](kunliklar/).

Qo'lda ishga tushirish: Actions → "Kunlik loyiha" → Run workflow.
