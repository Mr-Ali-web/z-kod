---
id: b5-03
nom: AI ni kodga ulash — API orqali
bolim: 5
bolimNomi: AI
tartib: 3
vaqt: 22
xulosa: Chat API ga so'rov yuborish, javobni o'qish, xarajat va limitni boshqarish hamda xatolarga chidamli kod yozishni o'rganasiz.
---

Chat oynasida AI bilan gaplashish — qo'lda ish. Dasturda esa u **funksiya** bo'ladi: matn yuboriladi, javob qaytadi.

Bu API 4-bo'limdagidan farq qilmaydi: manzil, kalit, JSON. Faqat javob biroz sekin keladi va pul turadi.

## So'rovning tuzilishi

```python-namuna
import os
import requests

kalit = os.environ.get("AI_KALIT")
if not kalit:
    raise SystemExit("AI_KALIT yo'q — .env faylini tekshiring")

javob = requests.post(
    "https://api.example.com/v1/chat",
    headers={
        "Authorization": "Bearer " + kalit,
        "Content-Type": "application/json",
    },
    json={
        "model": "kichik-model",
        "messages": [
            {"role": "system", "content": "Sen qisqa javob beradigan yordamchisan."},
            {"role": "user", "content": "Python'da ro'yxatni qanday saralayman?"},
        ],
        "temperature": 0.2,
    },
    timeout=60,
)

print(javob.status_code)
print(javob.json())
```

Diqqat qiling:

- `messages` — **suhbat tarixi**, bitta savol emas. Model har safar butun ro'yxatni ko'radi.
- `role: system` — umumiy qoida: ohang, til, cheklov.
- `role: user` — foydalanuvchi savoli. `role: assistant` — modelning oldingi javobi.
- `temperature` — tasodifiylik. `0` ga yaqin — barqaror va quruq; `1` ga yaqin — erkin va o'zgaruvchan. Kod va fakt uchun past, ijodiy matn uchun yuqori.
- `timeout=60` — model sekin javob beradi, 10 sekund yetmaydi.

## Javobni o'qish

Javob JSON ichida keladi, matn esa chuqurroqda turadi:

```python-namuna
malumot = javob.json()
matn = malumot["choices"][0]["message"]["content"]
print(matn)
print("ishlatilgan token:", malumot.get("usage", {}).get("total_tokens"))
```

Maydon nomlari xizmatdan xizmatga farq qiladi (`choices` yoki `content` yoki `output`). Shuning uchun avval `print(javob.json())` qilib to'liq tuzilishni ko'ring, keyin kodda ishlatasiz.

## Token va pul

Model matnni **token** deb ataladigan bo'laklarga bo'lib hisoblaydi. Taxminan: bir token — yarim so'z. O'zbekcha matnda bir so'z 2–3 token bo'lishi mumkin.

Pul ikki tomondan hisoblanadi: **kirish** (siz yuborgan matn) va **chiqish** (model javobi). Chiqish odatda qimmatroq.

Amaliy oqibat: suhbat uzunlashsa, har so'rovda butun tarix qayta yuboriladi va xarajat o'sadi. Uch yechim:

- Tarixni qisqartirish: oxirgi 10 xabar yetadi.
- `max_tokens` bilan javob uzunligini cheklash.
- System promptni qisqa yozish — u har so'rovda takrorlanadi.

## Xatolarga chidamli kod

```python-namuna
import time

def sorov(matn, urinishlar=3):
    for i in range(urinishlar):
        try:
            javob = requests.post(
                "https://api.example.com/v1/chat",
                headers={"Authorization": "Bearer " + kalit},
                json={"model": "kichik-model", "messages": [{"role": "user", "content": matn}]},
                timeout=60,
            )
            if javob.status_code == 200:
                return javob.json()["choices"][0]["message"]["content"]
            if javob.status_code in (429, 500, 502, 503):
                time.sleep(2 ** i)   # 1s, 2s, 4s
                continue
            return None
        except requests.Timeout:
            time.sleep(2 ** i)
    return None
```

Bu yerda uch muhim odat:

1. **Qayta urinish** faqat vaqtinchalik xatolarda (`429`, `5xx`, timeout). `400` yoki `401` da qayta urinish foydasiz — kalit yoki so'rov xato.
2. **Eksponensial kutish** (`2 ** i`): har urinishdan keyin ko'proq kutish. Serverga ham, sizga ham yaxshi.
3. **`None` qaytarish**: xato bo'lsa dastur yiqilmaydi, chaqiruvchi o'zi qaror qiladi.

## Streaming — javob oqimi

Uzoq javob 10 sekund kutiladi. Foydalanuvchi esa birinchi so'zni darhol ko'rishi kerak. `stream: true` bilan javob bo'lak-bo'lak keladi — xuddi chat oynasidagidek.

Bu murakkabroq: har bir bo'lakni o'qib, ekranga qo'shib borish kerak. Boshlovchi loyihada shart emas, lekin foydalanuvchi tajribasi uchun katta farq.

:::ogoh
AI API lar qimmat bo'lishi mumkin va kalit o'g'irlansa, hisobingiz bir kechada tugaydi. Uch himoya: (1) xizmat panelida **oylik limit** qo'ying; (2) kalitni faqat serverda saqlang, brauzerga hech qachon chiqarmang; (3) foydalanuvchi kiritishini uzunlik bo'yicha cheklang — 2 000 belgidan uzun matn yubormang.
:::

:::topshiriq
Kichik skript yozing: terminaldan savol qabul qilib, javobni chiqaradigan "CLI yordamchi". Uch talab: kalit faqat `.env` dan o'qilsin; suhbat tarixi ro'yxatda saqlansin (ketma-ket savol berish mumkin bo'lsin); xato bo'lsa tushunarli xabar chiqsin, traceback emas. Oxirida `usage` dan token sonini chop eting — bir suhbat qancha turishini ko'rasiz.
:::

:::bilasizmi
"Token" so'zi bu yerda kripto-token emas: bu matn bo'lagi. Ingliz tilida bir token o'rtacha 4 belgi, o'zbekchada kamroq — lotin harflari va apostroflar ko'proq bo'lakka bo'linadi. Shuning uchun bir xil xabar o'zbekchada inglizchadan qimmatroq turishi mumkin.
:::

:::test
1. `messages` ro'yxatida nima yuboriladi?
+ Suhbat tarixi: system, user va assistant xabarlari
- Faqat oxirgi savol
- Faqat kalit
~ Model har so'rovda butun tarixni ko'radi.

2. Kod yozdirish uchun `temperature` qanday bo'lgani yaxshi?
+ Past, masalan 0.2
- Yuqori, masalan 1.5
- Farqi yo'q
~ Past harorat — barqaror va aniq javob.

3. `429` javobida qayta urinish mantiqiymi?
+ Ha, biroz kutib qayta urinish kerak
- Yo'q, kalitni o'zgartirish kerak
- Yo'q, kodni qayta yozish kerak
~ `429` — limit; kutish yordam beradi. `401` da esa yordam bermaydi.

4. Nega uzun suhbat qimmatroq?
+ Har so'rovda butun tarix qayta yuboriladi
- Model sekinlashadi
- Javob uzun bo'ladi
~ Kirish tokenlari har safar hisoblanadi.

5. AI kalitini brauzerga qo'yish mumkinmi?
+ Yo'q, faqat serverda saqlanadi
- Ha, agar sayt kichik bo'lsa
- Ha, agar HTTPS bo'lsa
~ Brauzerdagi kalitni har kim ko'ra oladi.
:::

Endi AI ni bitta foydali loyihaga aylantiramiz.
