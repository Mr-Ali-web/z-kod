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

const REJA_BOLIMLAR = 6;
const natija = { bolimlar, boblar, tugal: bolimlar.length >= REJA_BOLIMLAR, yaratilgan: new Date().toISOString().slice(0, 10) };
fs.writeFileSync(CHIQISH, 'window.KITOB = ' + JSON.stringify(natija, null, 1) + ';\n');
console.log('matn.js yozildi: ' + boblar.length + ' bob, ' + bolimlar.length + ' bo\'lim, ' +
  natija.boblar.reduce((s, b) => s + b.sozlar, 0) + ' so\'z');
