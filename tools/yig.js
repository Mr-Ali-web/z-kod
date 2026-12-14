#!/usr/bin/env node
// kitob/*.md -> matn.js (sayt o'qiydigan ma'lumot)
const fs = require('fs');
const path = require('path');

const KITOB = path.join(__dirname, '..', 'kitob');
const CHIQISH = path.join(__dirname, '..', 'matn.js');

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(src) {
  var kodlar = [];
  var s = escapeHtml(src).replace(/`([^`]+)`/g, function (_, kod) {
    kodlar.push('<code>' + kod + '</code>');
    return '\u0000' + (kodlar.length - 1) + '\u0000';
  });
  s = s
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(«"'])\*([^*]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return kodlar[+i]; });
}

const CALLOUT = {
  maslahat: ['Maslahat', 'tip'],
  ogoh: ['Diqqat', 'warn'],
  eslatma: ['Eslatma', 'note'],
  topshiriq: ['Topshiriq', 'task'],
  bilasizmi: ['Bilasizmi?', 'fun'],
};

function bolimgaAylantir(matn) {
  const lines = matn.split('\n');
  const out = [];
  let i = 0;
  let par = [];
  let test = null;
  let royxat = null; // {teg, items}
  let koll = null; // callout stack: array of {nom}

  const parniYop = () => {
    if (par.length) {
      out.push('<p>' + inline(par.join(' ')) + '</p>');
      par = [];
    }
  };
  const royxatniYop = () => {
    if (royxat) {
      out.push('<' + royxat.teg + '>' + royxat.items.map((t) => '<li>' + inline(t) + '</li>').join('') + '</' + royxat.teg + '>');
      royxat = null;
    }
  };
  const hammasiniYop = () => { parniYop(); royxatniYop(); };

  while (i < lines.length) {
    const line = lines[i];
    const trim = line.trim();

    // test bloki
    if (trim === ':::test') {
      hammasiniYop();
      test = [];
      i++;
      let joriy = null;
      while (i < lines.length && lines[i].trim() !== ':::') {
        const t = lines[i].trim();
        const q = t.match(/^\d+\.\s+(.*)$/);
        if (q) {
          joriy = { s: inline(q[1]), j: [], t: 0, izoh: '' };
          test.push(joriy);
        } else if (joriy && /^[+-]\s+/.test(t)) {
          if (t[0] === '+') joriy.t = joriy.j.length;
          joriy.j.push(inline(t.slice(2).trim()));
        } else if (joriy && /^~\s+/.test(t)) {
          joriy.izoh = inline(t.slice(2).trim());
        }
        i++;
      }
      i++;
      continue;
    }

    // rasm bloki: :::rasm yo'l.png | izoh
    const rasm = trim.match(/^:::rasm\s+(\S+)(?:\s*\|\s*(.*))?$/);
    if (rasm) {
      hammasiniYop();
      const yol = escapeHtml(rasm[1]);
      const izohText = escapeHtml((rasm[2] || '').trim()).replace(/"/g, '&quot;');
      const izoh = (rasm[2] || '').trim();
      out.push(
        '<figure class="rasm"><img src="' + yol + '" alt="' + izohText + '" loading="lazy" decoding="async">' +
        (izoh ? '<figcaption>' + inline(izoh) + '</figcaption>' : '') +
        '</figure>'
      );
      i++;
      continue;
    }

    // callout ochish
    const och = trim.match(/^:::([a-z]+)$/);
    if (och && CALLOUT[och[1]]) {
      hammasiniYop();
        const [nom, tur] = CALLOUT[och[1]];
        if (tur === 'fun') {
          out.push('<aside class="bilasizmi"><p class="bilasizmi__nom">' + nom + '</p>');
        } else {
          out.push('<aside class="eslatma eslatma--' + tur + '"><p class="eslatma__nom">' + nom + '</p>');
        }
      koll = true;
      i++;
      continue;
    }
    if (trim === ':::' && koll) {
      hammasiniYop();
      out.push('</aside>');
      koll = null;
      i++;
      continue;
    }

    // kod bloki
    const kod = line.match(/^```(\S*)\s*$/);
    if (kod) {
      hammasiniYop();
      const til = kod[1] || 'matn';
      const tanalar = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        tanalar.push(lines[i]);
        i++;
      }
      i++;
      out.push(
        '<figure class="kod"><pre><code class="til-' + til + '">' +
        escapeHtml(tanalar.join('\n')) +
        '</code></pre><button class="kod__nusxa" type="button">Nusxa olish</button></figure>'
      );
      continue;
    }

    if (!trim) { hammasiniYop(); i++; continue; }

    const sarlavha = trim.match(/^(#{2,3})\s+(.*)$/);
    if (sarlavha) {
      hammasiniYop();
      const teg = sarlavha[1].length === 2 ? 'h2' : 'h3';
      out.push('<' + teg + '>' + inline(sarlavha[2]) + '</' + teg + '>');
      i++;
      continue;
    }

    if (/^---+$/.test(trim)) { hammasiniYop(); out.push('<hr>'); i++; continue; }

    const l = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (l) {
      const teg = /\d/.test(l[2]) ? 'ol' : 'ul';
      if (!royxat || royxat.teg !== teg) { royxatniYop(); royxat = { teg, items: [] }; }
      parniYop();
      royxat.items.push(l[3]);
      i++;
      continue;
    }

    if (/^>\s?/.test(trim)) {
      hammasiniYop();
      out.push('<blockquote>' + inline(trim.replace(/^>\s?/, '')) + '</blockquote>');
      i++;
      continue;
    }

    royxatniYop();
    par.push(trim);
    i++;
  }
  hammasiniYop();
  return { html: out.join('\n'), test };
}

function frontMatter(matn) {
  const m = matn.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return [{}, matn];
  const meta = {};
  m[1].split('\n').forEach((q) => {
    const k = q.match(/^([a-zA-Z]+):\s*(.*)$/);
    if (k) {
      var v = k[2];
      if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1);
      meta[k[1]] = v;
    }
  });
  return [meta, matn.slice(m[0].length)];
}

const fayllar = fs.readdirSync(KITOB).filter((f) => f.endsWith('.md')).sort();
const boblar = fayllar.map((f) => {
  const xom = fs.readFileSync(path.join(KITOB, f), 'utf8');
  const [meta, tana] = frontMatter(xom);
  const { html, test } = bolimgaAylantir(tana);
  const sozlar = tana.replace(/[#*`>:-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return {
    id: meta.id || f.replace(/\.md$/, ''),
    slug: f.replace(/\.md$/, ''),
    nom: meta.nom || f,
    bolim: Number(meta.bolim || 1),
    bolimNomi: meta.bolimNomi || 'START',
    tartib: Number(meta.tartib || 0),
    vaqt: Number(meta.vaqt || 10),
    xulosa: meta.xulosa || '',
    sozlar,
    html,
    test,
  };
});

const bolimlar = [];
boblar.forEach((b) => {
  let mavjud = bolimlar.find((x) => x.raqam === b.bolim);
  if (!mavjud) { mavjud = { raqam: b.bolim, nom: b.bolimNomi, boblar: [] }; bolimlar.push(mavjud); }
  mavjud.boblar.push(b.id);
});


// --- assets/rasm/muqova.svg: bosh sahifadagi muqova, raqamlar kitobdan olinadi
function ming(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
(function muqovaYoz() {
  const savol = boblar.reduce((s, b) => s + b.test.length, 0);
  const soz = boblar.reduce((s, b) => s + b.sozlar, 0);
  const chips = [['START', 66], ["MANTIQ", 76], ['VEB', 54], ['XIZMAT', 76], ['AI', 42], ['KARYERA', 84]];
  let cx = 56;
  let chipRamka = '';
  let chipMatn = '';
  (bolimlar.length ? chips.slice(0, bolimlar.length) : chips).forEach(([nom, keng]) => {
    chipRamka += '      <rect x="' + cx + '" y="521" width="' + keng + '" height="21" rx="10.5"/>\n';
    chipMatn += '      <text x="' + (cx + 11) + '" y="535">' + nom + '</text>\n';
    cx += keng + 7;
  });
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595 842" width="595" height="842" role="img" aria-labelledby="muqova-nom muqova-izoh">\n' +
    '  <title id="muqova-nom">Z-KOD kitobi muqovasi</title>\n' +
    '  <desc id="muqova-izoh">To\'q fonda yashil aktsentli muqova: Z-KOD sarlavhasi, kod oynasi, ' +
    boblar.length + ' bob, ' + bolimlar.length + ' bo\'lim, ' + savol + ' savol.</desc>\n' +
    '  <rect width="595" height="842" fill="#0b0e0c"/>\n' +
    '  <rect x="24.5" y="24.5" width="546" height="793" fill="none" stroke="#262f27"/>\n' +
    '  <g font-family="Helvetica, Arial, sans-serif">\n' +
    '    <text x="56" y="66" font-size="9" font-weight="700" letter-spacing="2.6" fill="#7d8880">Z AVLOD UCHUN DASTURLASH</text>\n' +
    '    <text x="539" y="66" font-size="8.5" letter-spacing="1.4" text-anchor="end" fill="#7d8880">2026 · 1-NASHR</text>\n' +
    '    <text x="56" y="168" font-size="112" font-weight="700" letter-spacing="-3" fill="#ffffff">Z<tspan fill="#43e08c">-</tspan>KOD</text>\n' +
    '    <rect x="56" y="191" width="118" height="5" fill="#43e08c"/>\n' +
    '    <text x="56" y="228" font-size="15.5" fill="#ccd6ce">Noldan boshlab — ishlaydigan loyihalargacha.</text>\n' +
    '    <rect x="52" y="254" width="491" height="158" rx="12" fill="#131815" stroke="#2a332b"/>\n' +
    '    <circle cx="72" cy="274" r="3.4" fill="#db5c52"/>\n' +
    '    <circle cx="86" cy="274" r="3.4" fill="#f0bd4d"/>\n' +
    '    <circle cx="100" cy="274" r="3.4" fill="#5ccc73"/>\n' +
    '    <text x="527" y="277" font-size="8.5" font-style="italic" text-anchor="end" fill="#7d8880" font-family="Menlo, monospace">python3</text>\n' +
    '    <line x1="52" y1="292" x2="543" y2="292" stroke="#262f27"/>\n' +
    '    <g font-family="Menlo, Consolas, monospace" font-size="11">\n' +
    '      <text x="72" y="312"><tspan font-weight="700" fill="#43e08c">$ </tspan><tspan fill="#ffffff">python3 salom.py</tspan></text>\n' +
    '      <text x="72" y="330" fill="#ffffff">ism = input("Ismingiz? ")</text>\n' +
    '      <text x="72" y="348" fill="#ffffff">print("Salom,", ism)</text>\n' +
    '      <text x="72" y="366" fill="#ccd6ce">Salom, Z-KOD o\'quvchisi!</text>\n' +
    '      <text x="72" y="384" font-size="10.5" font-style="italic" fill="#7d8880"># ' + boblar.length + ' bob — har biri ishlaydigan loyiha bilan</text>\n' +
    '    </g>\n' +
    '    <g font-weight="700" fill="#43e08c" font-size="26">\n' +
    '      <text x="56" y="480">' + boblar.length + '</text>\n' +
    '      <text x="177" y="480">' + bolimlar.length + '</text>\n' +
    '      <text x="298" y="480">' + savol + '</text>\n' +
    '      <text x="419" y="480">' + ming(soz) + '</text>\n' +
    '    </g>\n' +
    '    <g font-size="8" letter-spacing="1.3" fill="#7d8880">\n' +
    '      <text x="56" y="498">BOB</text>\n' +
    '      <text x="177" y="498">BO\'LIM</text>\n' +
    '      <text x="298" y="498">TEST SAVOLI</text>\n' +
    '      <text x="419" y="498">SO\'Z</text>\n' +
    '    </g>\n' +
    '    <g fill="none" stroke="#2a332b">\n' + chipRamka + '    </g>\n' +
    '    <g font-size="8" font-weight="700" letter-spacing="1.2" fill="#ccd6ce">\n' + chipMatn + '    </g>\n' +
    '    <text x="56" y="580" font-size="8.5" font-weight="700" letter-spacing="2.2" fill="#43e08c">NIMA YASAYSIZ</text>\n' +
    '    <g font-size="13" font-weight="700" fill="#ffffff">\n' +
    '      <text x="56" y="603">Veb-sayt</text>\n' +
    '      <text x="217" y="603">Telegram bot</text>\n' +
    '      <text x="378" y="603">AI yordamchi</text>\n' +
    '    </g>\n' +
    '    <g font-size="9.5" fill="#7d8880">\n' +
    '      <text x="56" y="618">portfolio va viktorina</text>\n' +
    '      <text x="217" y="618">real foydalanuvchi bilan</text>\n' +
    '      <text x="378" y="618">API va prompt bilan</text>\n' +
    '    </g>\n' +
    '    <g font-size="10.5" fill="#ccd6ce">\n' +
    '      <text x="56" y="650">Har bob: qisqa nazariya, ishlaydigan kod, 5 savollik test va bitta topshiriq.</text>\n' +
    '      <text x="56" y="667">Telefon ham yetadi — kompyuter shart emas.</text>\n' +
    '    </g>\n' +
    '    <rect x="24" y="738" width="547" height="80" fill="#131815"/>\n' +
    '    <line x1="24" y1="738" x2="571" y2="738" stroke="#262f27"/>\n' +
    '    <text x="56" y="770" font-size="14" font-weight="700" fill="#ffffff">Sarimsoqov Alixon</text>\n' +
    '    <text x="56" y="788" font-size="8.5" fill="#7d8880">O\'zbek tilida · bepul · ochiq kod</text>\n' +
    '    <text x="539" y="770" font-size="9" font-weight="700" text-anchor="end" fill="#43e08c">mr-ali-web.github.io/z-kod</text>\n' +
    '    <text x="539" y="788" font-size="8.5" text-anchor="end" fill="#7d8880">GitHub Pages</text>\n' +
    '  </g>\n' +
    '</svg>\n';
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'rasm', 'muqova.svg'), svg);
})();

const REJA_BOLIMLAR = 6;
const natija = { bolimlar, boblar, tugal: bolimlar.length >= REJA_BOLIMLAR, yaratilgan: new Date().toISOString().slice(0, 10) };
fs.writeFileSync(CHIQISH, 'window.KITOB = ' + JSON.stringify(natija, null, 1) + ';\n');
console.log('matn.js yozildi: ' + boblar.length + ' bob, ' + bolimlar.length + ' bo\'lim, ' +
  natija.boblar.reduce((s, b) => s + b.sozlar, 0) + ' so\'z');
