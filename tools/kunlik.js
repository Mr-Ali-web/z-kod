#!/usr/bin/env node
// Har kuni bitta yangi mini-loyiha yasaydi: kunliklar/YYYY-MM-DD-<slug>/
// GitHub Actions kuniga bir marta ishga tushiradi (kompyuter o'chiq bo'lsa ham).
const fs = require('fs');
const path = require('path');

const ILDIZ = path.join(__dirname, '..');
const KUNLIKLAR = path.join(ILDIZ, 'kunliklar');

const SHABLONLAR = [
  {
    slug: 'son-topish',
    nom: 'Son topish o\'yini',
    til: 'Python',
    izoh: 'Kompyuter 1 dan 100 gacha son o\'ylaydi, siz topasiz. Har urinishda "katta" yoki "kichik" deydi.',
    vazifa: 'Urinishlar sonini cheklang: 7 tadan ko\'p bo\'lsa — yutqazdingiz.',
    fayllar: {
      'main.py': `import random

son = random.randint(1, 100)
urinish = 0
print("Men 1 dan 100 gacha son o'yladim.")

while True:
    try:
        javob = input("Taxminingiz: ").strip()
    except EOFError:
        print("\\nO'yin tugadi.")
        break
    if not javob.isdigit():
        print("Faqat son yozing.")
        continue
    urinish += 1
    taxmin = int(javob)
    if taxmin == son:
        print(f"Topdingiz! {urinish} urinishda.")
        break
    if taxmin < son:
        print("Kattaroq.")
    else:
        print("Kichikroq.")
`,
    },
  },
  {
    slug: 'matn-statistikasi',
    nom: 'Matn statistikasi',
    til: 'Python',
    izoh: 'Matndagi so\'zlar, harflar va eng ko\'p uchragan so\'zni sanaydi.',
    vazifa: 'Nuqta-vergul va qo\'shtirnoqlarni ham tozalang.',
    fayllar: {
      'main.py': `matn = """Kod yozish — bu hunar. Kod o'qish — bu san'at.
Yaxshi kod kelajakdagi o'zingizga yozilgan xat."""

sozlar = matn.lower().split()
tozalangan = [s.strip(".,!?:;\\"'") for s in sozlar]
hisob = {}
for soz in tozalangan:
    if soz:
        hisob[soz] = hisob.get(soz, 0) + 1

print("So'zlar:", len(tozalangan))
print("Harflar:", len(matn))
print("Eng ko'p uchragan 3 so'z:")
for soz, soni in sorted(hisob.items(), key=lambda x: -x[1])[:3]:
    print(f"  {soz} — {soni}")
`,
    },
  },
  {
    slug: 'tub-sonlar',
    nom: 'Tub sonlar elagi',
    til: 'Python',
    izoh: 'Eratosfen elagi bilan 1 dan N gacha bo\'lgan tub sonlarni topadi va vaqtini o\'lchaydi.',
    vazifa: 'Ela o\'lchamini 100000 qiling — vaqt qanday o\'zgardi?',
    fayllar: {
      'main.py': `import time

def tub_sonlar(n):
    elak = [True] * (n + 1)
    elak[0] = elak[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if elak[i]:
            for j in range(i * i, n + 1, i):
                elak[j] = False
    return [i for i, t in enumerate(elak) if t]

bosh = time.time()
natija = tub_sonlar(10000)
print("Tub sonlar soni:", len(natija))
print("Oxirgi 5 tasi:", natija[-5:])
print(f"Vaqt: {(time.time() - bosh) * 1000:.1f} ms")
`,
    },
  },
  {
    slug: 'fibonachchi',
    nom: 'Fibonachchi: sekin va tez',
    til: 'Python',
    izoh: 'Bir xil masala, ikki yechim. Keshlash bilan 100 barobar tezlik farqi ko\'rinadi.',
    vazifa: 'Uchinchi variant yozing: oddiy for sikl bilan.',
    fayllar: {
      'main.py': `import time
from functools import lru_cache

def sekin(n):
    return n if n < 2 else sekin(n - 1) + sekin(n - 2)

@lru_cache(maxsize=None)
def tez(n):
    return n if n < 2 else tez(n - 1) + tez(n - 2)

n = 28
bosh = time.time()
sekin(n)
sekin_vaqt = time.time() - bosh

bosh = time.time()
tez(n)
tez_vaqt = time.time() - bosh

print(f"sekin: {sekin_vaqt:.3f} s")
print(f"tez:   {tez_vaqt:.5f} s")
print(f"farq:  {sekin_vaqt / tez_vaqt:.0f} marta")
`,
    },
  },
  {
    slug: 'parol-yasash',
    nom: 'Parol generatori',
    til: 'JavaScript (Node)',
    izoh: 'Kriptografik tasodifiy sondan kuchli parol yasaydi va kuchini baholaydi.',
    vazifa: 'Parolga o\'xshash belgilarni (0/O, 1/l) chiqarib tashlash variantini qo\'shing.',
    fayllar: {
      'main.js': `const { randomInt } = require('crypto');

const HARFLAR = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
const RAQAMLAR = '23456789';
const BELGILAR = '!@#$%&*?';

function parol(uzunlik = 16) {
  const hammasi = HARFLAR + RAQAMLAR + BELGILAR;
  let natija = '';
  natija += RAQAMLAR[randomInt(RAQAMLAR.length)];
  natija += BELGILAR[randomInt(BELGILAR.length)];
  while (natija.length < uzunlik) natija += hammasi[randomInt(hammasi.length)];
  return natija.split('').sort(() => randomInt(3) - 1).join('');
}

for (let i = 0; i < 3; i++) console.log(parol());
`,
    },
  },
  {
    slug: 'kod-tartiblash',
    nom: 'Matn tartiblagich',
    til: 'JavaScript (Node)',
    izoh: 'Ismlar ro\'yxatini alifbo bo\'yicha tartiblaydi, takrorlarni olib tashlaydi.',
    vazifa: 'Tartibni teskari qiladigan bayroq qo\'shing (--teskari).',
    fayllar: {
      'main.js': `const ismlar = ['Zilola', 'aziz', 'Malika', "O'ktam", 'zilola', 'Bobur', 'malika'];

const tozalandi = [...new Set(ismlar.map(i => i.trim()))];
const tartibli = tozalandi.sort((a, b) => a.localeCompare(b, 'uz'));

console.log('Jami:', ismlar.length, '| takrorsiz:', tartibli.length);
tartibli.forEach((ism, i) => console.log(String(i + 1).padStart(2) + '.', ism));
`,
    },
  },
  {
    slug: 'email-tekshir',
    nom: 'Email tekshiruvchi',
    til: 'JavaScript (Node)',
    izoh: 'Regex bilan email manzillarni tekshiradi va xatoni tushuntiradi.',
    vazifa: 'Domen oxirida 2-4 harf bo\'lishini talab qiling (.uz, .com).',
    fayllar: {
      'main.js': `const NAMUNA = /^[a-z0-9._-]+@[a-z0-9-]+(\\.[a-z0-9-]+)+$/i;

const sinov = [
  'ali@example.com',
  'ali.valiyev@mail.uz',
  'ali@example',
  'ali example@mail.ru',
  '@example.com',
];

for (const manzil of sinov) {
  const yaroqli = NAMUNA.test(manzil);
  console.log((yaroqli ? 'OK  ' : 'XATO') + '  ' + manzil);
}
`,
    },
  },
  {
    slug: 'csv-jadval',
    nom: 'CSV dan jadval',
    til: 'JavaScript (Node)',
    izoh: 'CSV matnini o\'qib, terminalga tekislangan jadval qilib chiqaradi.',
    vazifa: 'Ustunlar kengligini hisoblab, sarlavha chizig\'ini chiroyli qiling.',
    fayllar: {
      'main.js': `const csv = [
  'ism,ball,viloyat',
  'Ali,87,Toshkent',
  'Malika,94,Samarqand',
  "O'ktam,71,Buxoro",
].join('\\n');

const qatorlar = csv.trim().split('\\n').map(q => q.split(','));
const kenglik = qatorlar[0].map((_, c) => Math.max(...qatorlar.map(q => q[c].length)));

for (const q of qatorlar) {
  console.log(q.map((katak, c) => katak.padEnd(kenglik[c])).join(' | '));
}
`,
    },
  },
  {
    slug: 'bosqichlar',
    nom: 'Progress ko\'rsatkichi',
    til: 'JavaScript (Node)',
    izoh: 'Terminalda o\'sayotgan progress chizig\'i: 0 dan 100% gacha.',
    vazifa: 'Vaqtni haqiqiy qilib qo\'ying: har qadam orasida kuting.',
    fayllar: {
      'main.js': `const JAMI = 40;

function korsat(qadam) {
  const toldi = Math.round((qadam / JAMI) * 24);
  const chiziq = '#'.repeat(toldi) + '.'.repeat(24 - toldi);
  process.stdout.write('\\r[' + chiziq + '] ' + Math.round((qadam / JAMI) * 100) + '%');
}

for (let i = 0; i <= JAMI; i++) korsat(i);
process.stdout.write('\\n Tayyor.\\n');
`,
    },
  },
  {
    slug: 'rang-palitra',
    nom: 'Rang palitrasi',
    til: 'HTML',
    izoh: 'Bir asosiy rangdan uyg\'un palitra yasaydi. Brauzerda ochiladi, rangni nusxalash mumkin.',
    vazifa: 'Tugma bilan tasodifiy asosiy rang tanlash qo\'shing.',
    fayllar: {
      'index.html': `<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rang palitrasi</title>
<style>
  body { margin:0; font:16px/1.5 -apple-system, system-ui, sans-serif; background:#111; color:#eee; }
  main { max-width:44rem; margin:0 auto; padding:2rem 1.25rem; }
  h1 { font-size:1.4rem; margin:0 0 .25rem; }
  p { color:#999; margin:0 0 1.5rem; }
  .qator { display:grid; grid-template-columns:repeat(5,1fr); gap:.5rem; }
  .rang { aspect-ratio:3/4; border-radius:10px; display:flex; align-items:flex-end;
          justify-content:center; padding:.5rem; font-size:.75rem; font-family:ui-monospace,monospace; }
</style></head>
<body><main>
  <h1>Rang palitrasi</h1>
  <p>Asosiy rang: <b id="asos"></b></p>
  <div class="qator" id="qator"></div>
</main>
<script>
  const asos = [21, 122, 92];
  document.getElementById('asos').textContent = 'rgb(' + asos.join(', ') + ')';
  const qator = document.getElementById('qator');
  for (let i = -2; i <= 2; i++) {
    const rang = asos.map(v => Math.max(12, Math.min(240, v - i * 34)));
    const div = document.createElement('div');
    div.className = 'rang';
    div.style.background = 'rgb(' + rang.join(',') + ')';
    div.style.color = rang[0] + rang[1] + rang[2] > 380 ? '#111' : '#fff';
    div.textContent = 'rgb(' + rang.join(',') + ')';
    qator.appendChild(div);
  }
</script>
</body></html>
`,
    },
  },
  {
    slug: 'taymer',
    nom: 'Taymer',
    til: 'HTML',
    izoh: '25 daqiqali ish taymeri (Pomodoro). Brauzerda ishlaydi, tovushsiz.',
    vazifa: 'Tanaffus tugmasini qo\'shing: 5 daqiqa.',
    fayllar: {
      'index.html': `<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taymer</title>
<style>
  body { margin:0; min-height:100vh; display:grid; place-items:center; background:#0e1412;
         color:#eaf3ee; font:16px/1.5 -apple-system, system-ui, sans-serif; }
  .karta { text-align:center; }
  .vaqt { font-size:clamp(3rem, 14vw, 6rem); font-variant-numeric:tabular-nums; margin:0; }
  button { font:inherit; padding:.7rem 1.3rem; border-radius:999px; border:1px solid #2c6b50;
           background:#14201b; color:#eaf3ee; cursor:pointer; }
  button:hover { background:#1b2c24; }
</style></head>
<body><div class="karta">
  <p class="vaqt" id="vaqt">25:00</p>
  <button id="tugma">Boshlash</button>
</div>
<script>
  let qoldi = 25 * 60, timer = null;
  const vaqt = document.getElementById('vaqt');
  const tugma = document.getElementById('tugma');
  function chiz() {
    const m = String(Math.floor(qoldi / 60)).padStart(2, '0');
    const s = String(qoldi % 60).padStart(2, '0');
    vaqt.textContent = m + ':' + s;
  }
  tugma.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; tugma.textContent = 'Davom etish'; return; }
    tugma.textContent = 'To\\'xtatish';
    timer = setInterval(() => {
      qoldi--;
      chiz();
      if (qoldi <= 0) { clearInterval(timer); timer = null; tugma.textContent = 'Yana'; }
    }, 1000);
  });
</script>
</body></html>
`,
    },
  },
  {
    slug: 'kalit-sozlar',
    nom: 'Kalit so\'z izlagich',
    til: 'JavaScript (Node)',
    izoh: 'Matndan qidiruv kalit so\'zlarini ajratib oladi (stop-so\'zlarni tashlab).',
    vazifa: 'So\'z o\'zaklarini birlashtiring: "kod", "kodda", "kodni" — bitta.',
    fayllar: {
      'main.js': `const STOP = new Set(['va', 'bu', 'bilan', 'uchun', 'bir', 'ham', 'da', 'ni', 'the', 'a', 'of', 'in']);

const matn = 'Kod yozish bilan kod o\\'qish farq qiladi. Yaxshi kod bilan jamoa tezroq ishlaydi.';

const sozlar = matn.toLowerCase().replace(/[^a-z\\s']/g, ' ').split(/\\s+/);
const hisob = new Map();
for (const soz of sozlar) {
  if (!soz || STOP.has(soz) || soz.length < 3) continue;
  hisob.set(soz, (hisob.get(soz) || 0) + 1);
}

const top = [...hisob].sort((a, b) => b[1] - a[1]).slice(0, 5);
console.log('Kalit so\\'zlar:');
for (const [soz, soni] of top) console.log('  ' + soz + ' — ' + soni);
`,
    },
  },
];

function kunKaliti(sana) {
  const y = sana.getFullYear();
  const m = String(sana.getMonth() + 1).padStart(2, '0');
  const d = String(sana.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function indeksYasa(mavjud) {
  const satrlar = mavjud
    .sort()
    .reverse()
    .map((nom) => {
      const meta = JSON.parse(fs.readFileSync(path.join(KUNLIKLAR, nom, 'meta.json'), 'utf8'));
      return `| ${meta.sana} | [${meta.nom}](<${nom}/>) | ${meta.til} |`;
    });
  return `# Kunlik loyihalar

Har kuni bitta kichik, ishlaydigan loyiha. GitHub Actions har kuni ertalab
avtomatik yasaydi — kompyuter o'chiq bo'lsa ham.

| Sana | Loyiha | Til |
|---|---|---|
${satrlar.join('\n')}

Jami: ${mavjud.length} loyiha.
`;
}

function main() {
  const arg = process.argv.indexOf('--sana');
  const bugun = arg > 0 && process.argv[arg + 1] ? new Date(process.argv[arg + 1] + 'T09:00:00') : new Date();
  const kalit = kunKaliti(bugun);
  const raqam = Math.floor(bugun.getTime() / 86400000);
  const shablon = SHABLONLAR[raqam % SHABLONLAR.length];
  const papka = path.join(KUNLIKLAR, `${kalit}-${shablon.slug}`);

  if (fs.existsSync(papka)) {
    console.log(`Bugun uchun loyiha allaqachon bor: ${path.basename(papka)}`);
    return;
  }

  fs.mkdirSync(papka, { recursive: true });
  for (const [nom, matn] of Object.entries(shablon.fayllar)) {
    fs.writeFileSync(path.join(papka, nom), matn);
  }

  const ishga = shablon.til.startsWith('Python') ? 'python3 main.py'
    : shablon.til.startsWith('JavaScript') ? 'node main.js'
      : 'index.html ni brauzerda oching';

  fs.writeFileSync(
    path.join(papka, 'meta.json'),
    JSON.stringify({ sana: kalit, nom: shablon.nom, til: shablon.til, slug: shablon.slug }, null, 2) + '\n'
  );

  fs.writeFileSync(
    path.join(papka, 'README.md'),
    `# ${shablon.nom}\n\n${shablon.izoh}\n\n**Til:** ${shablon.til}\n\n## Ishga tushirish\n\n    ${ishga}\n\n## Vazifa\n\n${shablon.vazifa}\n\n---\n\nBu loyiha ${kalit} kuni avtomatik yaratildi (Z-KOD kunlik loyihalari).\n`
  );

  const mavjud = fs.readdirSync(KUNLIKLAR).filter((n) => fs.existsSync(path.join(KUNLIKLAR, n, 'meta.json')));
  fs.writeFileSync(path.join(KUNLIKLAR, 'README.md'), indeksYasa(mavjud));
  console.log(`Yaratildi: ${path.basename(papka)} (${shablon.til})`);
}

main();
