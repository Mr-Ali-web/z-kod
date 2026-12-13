---
id: b4-01
nom: API — dasturlar bir-biri bilan qanday gaplashadi
bolim: 4
bolimNomi: XIZMAT
tartib: 1
vaqt: 18
xulosa: So'rov va javob, manzil tuzilishi, status kodlar va API kalitining nima uchun maxfiy ekanini tushunasiz.
---

Siz yozgan viktorina faqat o'z faylida ishlaydi. Ob-havoni, valyuta kursini yoki yangiliklarni ko'rsatishi kerak bo'lsa, ma'lumotni **boshqa kompyuterdan** olish kerak.

Shu ish uchun API bor — Application Programming Interface, ya'ni "dastur bilan gaplashish yo'li".

## Restoran misoli

Siz oshxonaga kirib "kartoshkani qovuring" deb baqirmaysiz. Menyudan tanlaysiz, ofitsiantga aytasiz, oshxonadan tayyor taom keladi. Siz oshxona qanday ishlashini bilmaysiz — bilishingiz shart ham emas.

API — xuddi shu menyu:

- **menyu** — qanday so'rovlar bor (`/ob-havo`, `/valyuta`).
- **ofitsiant** — HTTP so'rovi.
- **taom** — javob, odatda JSON ko'rinishida.
- **"bunday taom yo'q"** — xato kodi.

## So'rov qanday ko'rinadi

API manzili to'rt qismdan turadi:

```
https://api.example.com/v1/ob-havo?shahar=toshkent
```

- `https://` — protokol. `s` — xavfsiz, shifrlangan.
- `api.example.com` — server manzili.
- `/v1/ob-havo` — **endpoint**, ya'ni menyudagi taom nomi. `v1` — versiya: keyin `v2` chiqsa, eski mijozlar buzilmaydi.
- `?shahar=toshkent` — **parametr**: so'rovni aniqlashtiradi.

Buni Python bilan ham ajratib ko'rish mumkin:

```python
from urllib.parse import urlparse, parse_qs

manzil = "https://api.example.com/v1/ob-havo?shahar=toshkent&kun=3"
qism = urlparse(manzil)
print(qism.scheme)          # https
print(qism.netloc)          # api.example.com
print(qism.path)            # /v1/ob-havo
print(parse_qs(qism.query)) # {'shahar': ['toshkent'], 'kun': ['3']}
```

Bu kod internetsiz ishlaydi: u faqat matnni tahlil qiladi.

## Method: nima qilmoqchisiz

Bitta manzilga har xil niyat bilan murojaat qilinadi:

- `GET` — o'qish ("ob-havoni ber"). Eng ko'p ishlatiladigani.
- `POST` — yaratish ("yangi xabar yubor").
- `PATCH` yoki `PUT` — o'zgartirish.
- `DELETE` — o'chirish.

Xuddi shu `/xabarlar` manzili: `GET` — ro'yxatni ko'rsatadi, `POST` — yangi xabar qo'shadi.

## Status kod

Javob har doim raqam bilan boshlanadi va bu raqam **birinchi qaraladigan** narsa:

| Kod | Ma'nosi | Amalda |
|---|---|---|
| 200 | Yaxshi | Ma'lumot keldi |
| 201 | Yaratildi | `POST` muvaffaqiyatli |
| 400 | Sizning xatongiz | Parametr yetishmayapti |
| 401 | Kimsiz? | Kalit yo'q yoki xato |
| 403 | Ruxsat yo'q | Kalit bor, lekin huquq yo'q |
| 404 | Topilmadi | Manzil xato |
| 429 | Juda ko'p so'rov | Limitdan oshdingiz |
| 500 | Server aybdor | Sizning kodingizda emas |

`4xx` — sizning tomoningizda muammo. `5xx` — serverda. Bu farqni bilish qidiruvni yarmiga qisqartiradi: `500` ko'rsangiz, o'z kodingizni emas, xizmat holatini tekshirasiz.

## Kalit — va nima uchun u maxfiy

Ko'p API lar pul turadi yoki shaxsiy ma'lumot beradi. Shuning uchun ular **kalit** so'raydi:

```
Authorization: Bearer sizning_kalitingiz
```

Kalit — parol bilan teng. U bilan hisobingizdan foydalanish, limitni yeb qo'yish yoki ma'lumot olish mumkin.

Uch qoida, ularni buzish juda qimmatga tushadi:

1. Kalitni **kodga yozmang**. Uni alohida faylga qo'ying: `.env`.
2. `.env` ni **hech qachon** GitHub'ga yubormang — `.gitignore` ga qo'shing.
3. Kalit tasodifan ochilgan bo'lsa, darhol uni bekor qilib, yangisini oling. "Hech kim ko'rmagan" degan umid bilan qoldirish — eng ko'p uchraydigan xato.

:::ogoh
GitHub'da har kuni yangi ochilgan kalitlar topiladi — botlar ularni daqiqalarda skanerlaydi. `sk-...`, `ghp_...`, `xoxb-...` kabi matnlar bilan boshlanadigan qatorlarni hech qayerga chiqarmang. Repozitoriy ochiq bo'lsa, kodni kim ko'rishini boshqara olmaysiz.
:::

## Sinash uchun asbob

Terminalda bitta buyruq — `curl`:

```bash
curl -i "https://api.example.com/v1/ob-havo?shahar=toshkent"
```

`-i` status kod va sarlavhalarni ham ko'rsatadi. Javob tanasi odatda JSON bo'ladi — uni keyingi bobda o'qiymiz.

Zamonaviy brauzerlarda `F12` → **Network** paneli ham bor: sahifa qaysi so'rovlarni yuborayotganini, qaysi biri sekin yoki xato ekanini ko'rsatadi.

:::topshiriq
Ochiq API toping (masalan, davlat bayrog'i, valyuta kursi yoki ochiq faktlar bazasi) va hujjatini o'qing. Uch narsani yozib oling: endpoint manzili, kalit kerakmi yoki yo'qmi, javobdagi asosiy maydonlar nomi. Kalit kerak bo'lsa — hali ro'yxatdan o'tmang, avval kalitsiz ishlaydiganini toping.
:::

:::bilasizmi
"API" so'zi 1968-yilda paydo bo'lgan, lekin veb-API lar 2000-yillarda ommalashdi. Bugun Telegram botidan tortib bank ilovasigacha — hamma narsa ichida API bor. Bir kunda telefoningiz o'zi sezmagan holda yuzlab API so'rov yuboradi.
:::

:::test
1. `https://api.example.com/v1/ob-havo` da `/v1` nima uchun?
+ Versiyani bildirish uchun
- Tilni tanlash uchun
- Kalitni saqlash uchun
~ Versiya eski mijozlarni buzmaslik uchun qo'yiladi.

2. `404` status kodi nimani anglatadi?
+ Manzil topilmadi
- Server buzildi
- Ruxsat yo'q
~ `5xx` — serverdagi xato, `403` — ruxsat yo'q.

3. `GET` va `POST` farqi nimada?
+ `GET` o'qiydi, `POST` yaratadi
- `POST` faqat rasm yuklaydi
- Farqi yo'q
~ Method — so'rovning niyati.

4. API kalitini qayerda saqlash kerak?
+ Kod ichida emas, `.env` faylida
- To'g'ridan-to'g'ri `app.js` ichida
- GitHub'dagi ochiq repoda
~ Kalit — parol; u kodga yozilsa, repozitoriy bilan birga tarqaladi.

5. `500` xatosini ko'rsangiz birinchi navbatda nima qilasiz?
+ Xizmat holatini tekshirasiz, chunki xato serverda
- Kodingizni butunlay qayta yozasiz
- Kalitni o'chirasiz
~ `5xx` — server tomonidagi muammo.
:::

Keyingi bobda javob tanasini — JSON ni — Python bilan o'qiymiz.
