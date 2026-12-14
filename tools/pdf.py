#!/usr/bin/env python3
"""kitob/*.md -> exportlar/z-kod.pdf.

Tashqi kutubxona ishlatilmaydi: PDF o'zimiz yozamiz, shrift o'lchamlari
tizimdagi Arial (Helvetica bilan bir o'lchamli) faylidan o'qiladi.
Natija — oddiy .pdf fayl: Safari ham, telefon ham uni to'g'ridan-to'g'ri ochadi.
"""
import os
import re
import struct
import sys
import zlib

ILDIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KITOB = os.path.join(ILDIZ, 'kitob')
CHIQISH = os.path.join(ILDIZ, 'exportlar', 'z-kod.pdf')

A4W, A4H = 595.28, 841.89
CHAP, ONG, TEP, PAST = 56.0, 56.0, 68.0, 62.0
ENI = A4W - CHAP - ONG

SIYOH = (0.08, 0.10, 0.09)
XIRA = (0.42, 0.45, 0.43)
YASHIL = (0.07, 0.42, 0.29)

# Muqova palitrasi — to'q fon, yorqin yashil aktsent
TUN = (0.043, 0.055, 0.047)
TUN_KARTA = (0.075, 0.095, 0.080)
TUN_CHIZIQ = (0.15, 0.20, 0.16)
YORQIN = (0.26, 0.88, 0.55)
MUQOVA_MATN = (0.80, 0.85, 0.82)
MUQOVA_XIRA = (0.47, 0.53, 0.49)
KOD_FON = (0.955, 0.952, 0.937)
ESLATMA_FON = (0.965, 0.965, 0.945)

# ------------------------------------------------------------------ matn / shrift

ALMASHTIR = {
    '\u2192': '->', '\u2190': '<-', '\u2191': '^', '\u2193': 'v',
    '\u2713': '+', '\u2022': '-', '\u2026': '...', '\u02bb': "'",
}


def cp1252(s):
    """PDF standart shriftlari WinAnsi (cp1252) bilan ishlaydi."""
    out = []
    for ch in s:
        if ord(ch) < 128:
            out.append(ch)
            continue
        ch = ALMASHTIR.get(ch, ch)
        try:
            ch.encode('cp1252')
            out.append(ch)
        except UnicodeEncodeError:
            out.append('?')
    return ''.join(out)


def escap(s):
    return s.replace('\\', r'\\').replace('(', r'\(').replace(')', r'\)')


FONT_FAYLLAR = {
    'F1': '/System/Library/Fonts/Supplemental/Arial.ttf',
    'F2': '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
    'F3': '/System/Library/Fonts/Supplemental/Arial Italic.ttf',
}


def _jadval(data, boshi, teg):
    soni = struct.unpack_from('>H', data, boshi + 4)[0]
    for i in range(soni):
        yozuv = boshi + 12 + i * 16
        nom = data[yozuv:yozuv + 4]
        if nom == teg:
            return struct.unpack_from('>I', data, yozuv + 8)[0]
    return None


def _cmap(data, cmap_off):
    soni = struct.unpack_from('>H', data, cmap_off + 2)[0]
    eng = None
    for i in range(soni):
        p = cmap_off + 4 + i * 8
        pid, eid = struct.unpack_from('>HH', data, p)
        off = cmap_off + struct.unpack_from('>I', data, p + 4)[0]
        fmt = struct.unpack_from('>H', data, off)[0]
        if (pid == 3 and eid in (1, 10)) or (pid == 0 and fmt in (4, 12)):
            eng = (fmt, off)
            if fmt == 4:
                return eng
    return eng


def _xarita4(data, off):
    segx2 = struct.unpack_from('>H', data, off + 6)[0]
    seg = segx2 // 2
    oxiri = off + 14          # endCode[seg]
    bosh = oxiri + segx2 + 2  # startCode[seg] (orada 2 bayt zaxira)
    delta = bosh + segx2
    oraliq = delta + segx2
    m = {}
    for i in range(seg):
        e = struct.unpack_from('>H', data, oxiri + i * 2)[0]
        st = struct.unpack_from('>H', data, bosh + i * 2)[0]
        dd = struct.unpack_from('>h', data, delta + i * 2)[0]
        r = struct.unpack_from('>H', data, oraliq + i * 2)[0]
        if e == 0xFFFF:
            continue
        for c in range(st, e + 1):
            if r == 0:
                g = (c + dd) & 0xFFFF
            else:
                p = oraliq + i * 2 + r + (c - st) * 2
                if p + 2 > len(data):
                    continue
                g = struct.unpack_from('>H', data, p)[0]
                if g:
                    g = (g + dd) & 0xFFFF
            if g:
                m[c] = g
    return m


def _xarita12(data, off):
    guruh = struct.unpack_from('>I', data, off + 12)[0]
    m = {}
    for i in range(guruh):
        p = off + 16 + i * 12
        s, e, g = struct.unpack_from('>III', data, p)
        if e - s > 0x2000:
            continue
        for c in range(s, e + 1):
            m[c] = g + (c - s)
    return m


def shrift_olchamlari(yol):
    """{belgi: kenglik(1000 birlik)} yoki topilmasa None."""
    if not os.path.exists(yol):
        return None
    data = open(yol, 'rb').read()
    chek = _jadval(data, 0, b'head')
    hhea = _jadval(data, 0, b'hhea')
    hmtx = _jadval(data, 0, b'hmtx')
    cmap = _jadval(data, 0, b'cmap')
    if None in (chek, hhea, hmtx, cmap):
        return None
    em = struct.unpack_from('>H', data, chek + 18)[0] or 1000
    soni = struct.unpack_from('>H', data, hhea + 34)[0]
    adv = [struct.unpack_from('>H', data, hmtx + i * 4)[0] for i in range(soni)]

    eng = _cmap(data, cmap)
    if not eng:
        return None
    fmt, off = eng
    xarita = _xarita4(data, off) if fmt == 4 else _xarita12(data, off)

    keng = {}
    for kod in range(32, 256):
        try:
            ch = bytes([kod]).decode('cp1252')
        except UnicodeDecodeError:
            continue
        g = xarita.get(ord(ch))
        if not g:
            continue
        keng[ch] = round((adv[g] if g < soni else adv[-1]) * 1000.0 / em)
    return keng or None


def taxmin(ch):
    if ch == ' ':
        return 278
    if ch in 'iljI.,:;\'`|!':
        return 250
    if ch in 'mwMW@':
        return 850
    if ch.isupper():
        return 680
    return 520


SHRIFT = {}
for _kalit, _yol in FONT_FAYLLAR.items():
    SHRIFT[_kalit] = shrift_olchamlari(_yol)
SHRIFT['F3'] = SHRIFT['F3'] or SHRIFT['F1']


def kenglik(matn, font, size):
    if font == 'F4':          # Courier — har belgi 600/1000
        return len(matn) * 0.6 * size
    jadval = SHRIFT.get(font) or {}
    if jadval:
        return sum(jadval.get(ch, taxmin(ch)) for ch in matn) / 1000.0 * size
    return sum(taxmin(ch) for ch in matn) / 1000.0 * size


# ------------------------------------------------------------------ markdown

def inline(s):
    """Matn -> [(matn, font)] bo'laklari."""
    s = cp1252(s)
    bolaklar = []

    def qosh(matn, font):
        if matn:
            bolaklar.append((matn, font))

    i = 0
    while i < len(s):
        if s[i] == '`':
            j = s.find('`', i + 1)
            if j > i:
                qosh(s[i + 1:j], 'F4')
                i = j + 1
                continue
        if s.startswith('**', i):
            j = s.find('**', i + 2)
            if j > i:
                qosh(s[i + 2:j], 'F2')
                i = j + 2
                continue
        if s[i] == '*':
            j = s.find('*', i + 1)
            if j > i and j - i < 120:
                qosh(s[i + 1:j], 'F3')
                i = j + 1
                continue
        m = re.match(r'\[([^\]]+)\]\(([^)]+)\)', s[i:])
        if m:
            qosh(m.group(1), 'F1')
            i += m.end()
            continue
        j = i
        while j < len(s) and s[j] not in '`*[':
            j += 1
        if j == i:
            j += 1
        qosh(s[i:j], 'F1')
        i = j
    return bolaklar


KALLOUT = {
    'maslahat': ('Maslahat', YASHIL),
    'ogoh': ('Diqqat', (0.66, 0.31, 0.10)),
    'eslatma': ('Eslatma', (0.24, 0.35, 0.55)),
    'topshiriq': ('Topshiriq', (0.30, 0.30, 0.32)),
    'bilasizmi': ('Bilasizmi?', (0.40, 0.18, 0.50)),
}


def parse(md):
    """markdown -> bloklar ro'yxati."""
    qatorlar = md.replace('\r\n', '\n').split('\n')
    bloklar = []
    i = 0
    par = []

    def parni_yop():
        if par:
            bloklar.append({'t': 'p', 'r': inline(' '.join(par))})
            del par[:]

    def royxatni_yop(royxat):
        if royxat:
            bloklar.append(royxat)
        return None

    royxat = None
    while i < len(qatorlar):
        q = qatorlar[i]
        t = q.strip()

        if t.startswith('```'):
            parni_yop()
            royxat = royxatni_yop(royxat)
            kod = []
            i += 1
            while i < len(qatorlar) and not qatorlar[i].strip().startswith('```'):
                kod.append(cp1252(qatorlar[i].rstrip()))
                i += 1
            i += 1
            bloklar.append({'t': 'kod', 'qatorlar': kod})
            continue

        m = re.match(r'^:::rasm\s+(\S+)(?:\s*\|\s*(.*))?$', t)
        if m:
            parni_yop()
            royxat = royxatni_yop(royxat)
            bloklar.append({'t': 'rasm', 'yol': m.group(1), 'izoh': inline((m.group(2) or '').strip())})
            i += 1
            continue

        if t == ':::test':
            parni_yop()
            royxat = royxatni_yop(royxat)
            savollar = []
            joriy = None
            i += 1
            while i < len(qatorlar) and qatorlar[i].strip() != ':::':
                tt = qatorlar[i].strip()
                mm = re.match(r'^(\d+)\.\s+(.*)$', tt)
                if mm:
                    joriy = {'s': inline(mm.group(2)), 'j': [], 't': 0}
                    savollar.append(joriy)
                elif joriy and tt[:1] in '+-' and re.match(r'^[+-]\s+', tt):
                    if tt[0] == '+':
                        joriy['t'] = len(joriy['j'])
                    joriy['j'].append(inline(tt[2:].strip()))
                i += 1
            i += 1
            bloklar.append({'t': 'test', 'savollar': savollar})
            continue

        m = re.match(r'^:::([a-z]+)$', t)
        if m and m.group(1) in KALLOUT:
            parni_yop()
            royxat = royxatni_yop(royxat)
            ichki = []
            i += 1
            while i < len(qatorlar) and qatorlar[i].strip() != ':::':
                ichki.append(qatorlar[i])
                i += 1
            i += 1
            nom, rang = KALLOUT[m.group(1)]
            bloklar.append({'t': 'kallo', 'nom': nom, 'rang': rang, 'bloklar': parse('\n'.join(ichki))})
            continue

        m = re.match(r'^(#{2,3})\s+(.*)$', t)
        if m:
            parni_yop()
            royxat = royxatni_yop(royxat)
            bloklar.append({'t': 'h', 'lvl': len(m.group(1)), 'r': inline(m.group(2))})
            i += 1
            continue

        if re.match(r'^---+$', t):
            parni_yop()
            royxat = royxatni_yop(royxat)
            bloklar.append({'t': 'chiziq'})
            i += 1
            continue

        if t.startswith('|') and t.endswith('|'):
            parni_yop()
            royxat = royxatni_yop(royxat)
            satrlar = []
            while i < len(qatorlar) and qatorlar[i].strip().startswith('|'):
                satr = qatorlar[i].strip()
                if not re.match(r'^\|[\s:|-]+\|$', satr):
                    satrlar.append([inline(u.strip()) for u in satr.strip('|').split('|')])
                i += 1
            bloklar.append({'t': 'jadval', 'satrlar': satrlar})
            continue

        m = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', q)
        if m:
            parni_yop()
            tur = 'ol' if m.group(2)[0].isdigit() else 'ul'
            if not royxat or royxat['tur'] != tur:
                royxat = royxatni_yop(royxat) or {'t': 'royxat', 'tur': tur, 'bandlar': []}
            royxat['bandlar'].append(inline(m.group(3)))
            i += 1
            continue

        if t.startswith('>'):
            parni_yop()
            royxat = royxatni_yop(royxat)
            bloklar.append({'t': 'iqtibos', 'r': inline(t.lstrip('> ').strip())})
            i += 1
            continue

        if not t:
            parni_yop()
            royxat = royxatni_yop(royxat)
            i += 1
            continue

        royxat = royxatni_yop(royxat)
        par.append(t)
        i += 1

    parni_yop()
    royxatni_yop(royxat)
    return bloklar


def bob_oqi(yol):
    xom = open(yol, encoding='utf-8').read()
    meta = {}
    m = re.match(r'^---\n([\s\S]*?)\n---\n', xom)
    if m:
        for q in m.group(1).split('\n'):
            k = re.match(r'^([a-zA-Z]+):\s*(.*)$', q)
            if k:
                v = k.group(2)
                if re.match(r"^'.*'$|^\".*\"$", v):
                    v = v[1:-1]
                meta[k.group(1)] = v
        xom = xom[m.end():]
    return meta, parse(xom), xom


# ------------------------------------------------------------------ PDF yozish

K = 0.5522847498  # aylana uchun bezier koeffitsiyenti


def yumaloq_yol(x, y, w, h, r):
    """Yumaloq to'rtburchak yo'li (PDF operatorlari satri)."""
    k = K * r
    x1, y1 = x + w, y + h
    return (
        '%.2f %.2f m ' % (x + r, y) +
        '%.2f %.2f l ' % (x1 - r, y) +
        '%.2f %.2f %.2f %.2f %.2f %.2f c ' % (x1 - r + k, y, x1, y + r - k, x1, y + r) +
        '%.2f %.2f l ' % (x1, y1 - r) +
        '%.2f %.2f %.2f %.2f %.2f %.2f c ' % (x1, y1 - r + k, x1 - r + k, y1, x1 - r, y1) +
        '%.2f %.2f l ' % (x + r, y1) +
        '%.2f %.2f %.2f %.2f %.2f %.2f c ' % (x + r - k, y1, x, y1 - r + k, x, y1 - r) +
        '%.2f %.2f l ' % (x, y + r) +
        '%.2f %.2f %.2f %.2f %.2f %.2f c ' % (x, y + r - k, x + r - k, y, x + r, y) +
        'h'
    )


class Hujjat:
    def __init__(self):
        self.sahifalar = []
        self.ops = []
        self.y = A4H - TEP
        self.bob = ''
        self.raqam = True

    # --- past daraja
    def op(self, s):
        self.ops.append(s)

    def rang(self, c, tur='rg'):
        self.op('%.4f %.4f %.4f %s' % (c[0], c[1], c[2], tur))

    def tort(self, x, y, w, h, c):
        self.op('q')
        self.rang(c, 'rg')
        self.op('%.2f %.2f %.2f %.2f re f' % (x, y, w, h))
        self.op('Q')

    def chiziq(self, x1, y1, x2, y2, c, qalin=0.6):
        self.op('q')
        self.rang(c, 'RG')
        self.op('%.2f w %.2f %.2f m %.2f %.2f l S' % (qalin, x1, y1, x2, y2))
        self.op('Q')

    def matn(self, x, y, r, size, rang=SIYOH, oraliq=0):
        for matn, font in r:
            if not matn:
                continue
            self.op('BT')
            self.rang(rang, 'rg')
            self.op('/%s %.2f Tf' % (font, size))
            self.op('%.3f Tc' % oraliq)
            self.op('1 0 0 1 %.2f %.2f Tm' % (x, y))
            self.op('(%s) Tj' % escap(matn))
            self.op('ET')
            x += kenglik(matn, font, size) + (oraliq * len(matn) if oraliq else 0)

    def matn_keng(self, r, size, oraliq=0):
        return sum(kenglik(m, f, size) for m, f in r) + (oraliq * sum(len(m) for m, f in r) if oraliq else 0)

    def matn_ong(self, xong, y, r, size, rang=SIYOH, oraliq=0):
        self.matn(xong - self.matn_keng(r, size, oraliq), y, r, size, rang, oraliq)

    def matn_markaz(self, x, y, r, size, rang=SIYOH, oraliq=0):
        self.matn(x - self.matn_keng(r, size, oraliq) / 2, y, r, size, rang, oraliq)

    def yumaloq(self, x, y, w, h, r, c, chiz=None, qalin=0.8):
        self.op('q')
        self.op(yumaloq_yol(x, y, w, h, r))
        if c:
            self.rang(c, 'rg')
            self.op('f')
        if chiz:
            self.op(yumaloq_yol(x, y, w, h, r))
            self.rang(chiz, 'RG')
            self.op('%.2f w S' % qalin)
        self.op('Q')

    def ramka(self, x, y, w, h, c, qalin=0.8):
        self.op('q')
        self.rang(c, 'RG')
        self.op('%.2f w %.2f %.2f %.2f %.2f re S' % (qalin, x, y, w, h))
        self.op('Q')

    def aylana(self, cx, cy, r, c):
        self.op('q')
        self.rang(c, 'rg')
        self.op(yumaloq_yol(cx - r, cy - r, 2 * r, 2 * r, r) + ' f')
        self.op('Q')

    def rasm(self, nom, x, y, w, h):
        self.op('q %.2f 0 0 %.2f %.2f %.2f cm /%s Do Q' % (w, h, x, y, nom))

    # --- sahifa
    def yangi_sahifa(self, sarlavha=True):
        if self.ops:
            self.sahifa_yop()
        self.ops = []
        self.y = A4H - TEP
        if sarlavha:
            self.op('BT')
            self.rang(XIRA, 'rg')
            self.op('/F1 8 Tf 1 0 0 1 %.2f %.2f Tm (%s) Tj' % (CHAP, A4H - 42, escap(cp1252(self.bob))))
            self.op('ET')
            self.chiziq(CHAP, A4H - 50, A4W - ONG, A4H - 50, (0.85, 0.86, 0.84), 0.5)

    def sahifa_yop(self):
        n = len(self.sahifalar) + 1
        if self.raqam:
            self.op('BT')
            self.rang(XIRA, 'rg')
            self.op('/F1 8.5 Tf 1 0 0 1 %.2f %.2f Tm (%d) Tj' % (A4W / 2 - 4, 36, n))
            self.op('ET')
        self.sahifalar.append('\n'.join(self.ops))
        self.ops = []

    def joy(self, balandlik):
        if self.y - balandlik < PAST:
            self.yangi_sahifa()
            return True
        return False

    # --- yuqori daraja
    def satr(self, x, y, r, size, rang=SIYOH, eni=None):
        """Bitta qatorni yozadi; chegaradan oshsa kesadi."""
        if eni is None:
            eni = ENI
        chegara = x + eni + 0.01
        joriy = x
        birlashgan = []
        for matn, font in r:
            if birlashgan and birlashgan[-1][1] == font:
                birlashgan[-1][0] += matn
            else:
                birlashgan.append([matn, font])
        for matn, font in birlashgan:
            if not matn:
                continue
            if joriy + kenglik(matn, font, size) > chegara:
                kes = ''
                for ch in matn:
                    if joriy + kenglik(kes + ch, font, size) > chegara:
                        break
                    kes += ch
                matn = kes
            if not matn:
                break
            self.op('BT')
            self.rang(rang, 'rg')
            self.op('/%s %.2f Tf' % (font, size))
            self.op('1 0 0 1 %.2f %.2f Tm' % (joriy, y))
            self.op('(%s) Tj' % escap(matn))
            self.op('ET')
            joriy += kenglik(matn, font, size)
            if joriy >= chegara:
                break

    def orab_yoz(self, r, size, leading, x0=CHAP, eni=None, rang=SIYOH, bosh_royxat=None):
        """Rich textni eniga o'rab, qatorlarni pastga yozadi."""
        if eni is None:
            eni = ENI
        qatorlar = orash(r, size, eni, bosh_royxat)
        for idx, qator in enumerate(qatorlar):
            self.joy(leading)
            x = x0 if idx or not bosh_royxat else x0
            self.satr(x, self.y, qator, size, rang, eni)
            self.y -= leading
        return qatorlar


def orash(r, size, eni, bosh=''):
    """[(matn,font)] -> qatorlar ro'yxati (har biri [(matn,font)])."""
    # tokenlarga ajratish: so'z + oldidagi bo'sh joy
    tokenlar = []
    boshliq = False
    for matn, font in r:
        for q in re.split(r'(\s+)', matn):
            if not q:
                continue
            if q.isspace():
                boshliq = True
            else:
                tokenlar.append([q, font, boshliq])
                boshliq = False
    qatorlar = []
    joriy = []
    keng = kenglik(bosh, 'F1', size) if bosh else 0
    bosh_ishlatildi = False
    for soz, font, boshliq in tokenlar:
        w = kenglik(soz, font, size)
        oz = kenglik(' ', font, size) if (joriy and boshliq) else 0
        if keng + oz + w > eni and (joriy or bosh):
            qatorlar.append(joriy)
            joriy = []
            keng = 0
            bosh_ishlatildi = True
            if w > eni and not bosh:
                # juda uzun so'z: bo'laklarga bo'lamiz
                bolak = ''
                for ch in soz:
                    if kenglik(bolak + ch, font, size) > eni and bolak:
                        qatorlar.append([(bolak, font)])
                        bolak = ''
                    bolak += ch
                if bolak:
                    joriy.append((bolak, font))
                    keng = kenglik(bolak, font, size)
                continue
        if joriy and boshliq:
            joriy.append((' ', font))
            keng += oz
        if not joriy and bosh and not bosh_ishlatildi:
            joriy.append((bosh, 'F1'))
            keng = kenglik(bosh, 'F1', size)
            bosh_ishlatildi = True
        joriy.append((soz, font))
        keng += w
    if joriy:
        qatorlar.append(joriy)
    return qatorlar


def jpeg_olcham(data):
    i = 2
    while i < len(data) - 9:
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            i += 2
            continue
        uzun = struct.unpack_from('>H', data, i + 2)[0]
        if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
            h, w = struct.unpack_from('>HH', data, i + 5)
            kanal = data[i + 9]
            return w, h, kanal
        i += 2 + uzun
    return None, None, None


# ------------------------------------------------------------------ sahifalash

def chiz(d, bloklar, x0=CHAP, eni=ENI, ichki=False):
    for b in bloklar:
        tur = b['t']
        if tur == 'p':
            d.joy(15.5)
            d.orab_yoz(b['r'], 10.5, 15.5, x0, eni)
            d.y -= 5
        elif tur == 'h':
            lvl = b['lvl']
            if lvl == 2:
                d.joy(46)
                d.y -= 8
                d.orab_yoz(b['r'], 15.5, 19, x0, eni, YASHIL)
                d.y -= 2
                d.chiziq(x0, d.y + 3, x0 + eni, d.y + 3, (0.80, 0.86, 0.82), 0.6)
                d.y -= 8
            else:
                d.joy(30)
                d.y -= 6
                d.orab_yoz(b['r'], 11.5, 15, x0, eni, SIYOH)
                d.y -= 3
        elif tur == 'kod':
            qatorlar = b['qatorlar']
            size, lead = 8.4, 11.6
            d.joy(lead * 3 + 14)
            d.y -= 6
            for qator in qatorlar:
                for qism in (orash([(qator, 'F4')], size, eni - 20) or [[('', 'F4')]]):
                    d.joy(lead)
                    d.tort(x0, d.y - 3.2, eni, lead, KOD_FON)
                    d.satr(x0 + 10, d.y, qism, size, (0.13, 0.16, 0.20), eni - 20)
                    d.y -= lead
            d.y -= 10
        elif tur == 'royxat':
            for n, band in enumerate(b['bandlar']):
                belgi = ('%d.' % (n + 1)) if b['tur'] == 'ol' else '-'
                d.joy(15.5)
                d.satr(x0, d.y, [(belgi, 'F1')], 10.5, XIRA, 20)
                d.orab_yoz(band, 10.5, 15.5, x0 + 18, eni - 18)
            d.y -= 5
        elif tur == 'iqtibos':
            d.joy(24)
            d.tort(x0, d.y - 4, 2.5, 18, (0.78, 0.80, 0.78))
            d.orab_yoz(b['r'], 10.5, 15, x0 + 12, eni - 12, XIRA)
            d.y -= 5
        elif tur == 'chiziq':
            d.joy(18)
            d.y -= 6
            d.chiziq(x0, d.y, x0 + eni, d.y, (0.86, 0.87, 0.85), 0.6)
            d.y -= 8
        elif tur == 'kallo':
            d.joy(40)
            d.y -= 6
            nom = b['nom']
            d.satr(x0 + 12, d.y, [(nom.upper(), 'F2')], 8.5, b['rang'], eni)
            d.y -= 13
            sanoq = {'n': 0}

            def chiz_ichki(dd, bl, xx, ee):
                for bb in bl:
                    if bb['t'] == 'p':
                        dd.joy(14.5)
                        for qator in orash(bb['r'], 10, ee):
                            dd.joy(14.5)
                            dd.tort(x0, dd.y - 3, eni, 14.5, (0.972, 0.968, 0.955))
                            dd.tort(x0, dd.y - 3, 2.5, 14.5, b['rang'])
                            dd.satr(xx, dd.y, qator, 10, SIYOH, ee)
                            dd.y -= 14.5
                    elif bb['t'] == 'royxat':
                        for nn, band in enumerate(bb['bandlar']):
                            belgi = ('%d.' % (nn + 1)) if bb['tur'] == 'ol' else '-'
                            for k, qator in enumerate(orash(band, 10, ee - 14, belgi + ' ')):
                                dd.joy(14.5)
                                dd.tort(x0, dd.y - 3, eni, 14.5, (0.972, 0.968, 0.955))
                                dd.tort(x0, dd.y - 3, 2.5, 14.5, b['rang'])
                                dd.satr(xx, dd.y, qator, 10, SIYOH, ee)
                                dd.y -= 14.5
                    elif bb['t'] == 'kod':
                        for qator in bb['qatorlar']:
                            for qism in (orash([(qator, 'F4')], 8, ee - 12) or [[('', 'F4')]]):
                                dd.joy(11)
                                dd.tort(x0, dd.y - 3, eni, 11, (0.93, 0.93, 0.91))
                                dd.tort(x0, dd.y - 3, 2.5, 11, b['rang'])
                                dd.satr(xx + 4, dd.y, qism, 8, (0.15, 0.18, 0.2), ee - 14)
                                dd.y -= 11
                    else:
                        chiz(dd, [bb], xx, ee)

            chiz_ichki(d, b['bloklar'], x0 + 14, eni - 20)
            d.y -= 8
        elif tur == 'test':
            d.joy(150)
            d.y -= 6
            d.satr(x0, d.y, [('TEST', 'F2')], 11.5, YASHIL, eni)
            d.y -= 18
            javoblar = []
            for n, s in enumerate(b['savollar']):
                d.joy(30)
                d.orab_yoz([('%d. ' % (n + 1), 'F2')] + s['s'], 10.2, 14.5, x0, eni)
                harflar = 'abcdefgh'
                for k, j in enumerate(s['j']):
                    d.orab_yoz([('%s) ' % harflar[k], 'F1')] + j, 10, 13.8, x0 + 16, eni - 16,
                               (0.20, 0.23, 0.21))
                if s['j']:
                    javoblar.append('%d - %s' % (n + 1, harflar[s['t']] if s['t'] < len(harflar) else '?'))
                d.y -= 4
            if javoblar:
                d.y -= 4
                d.orab_yoz([('Javoblar: ', 'F2'), (', '.join(javoblar), 'F1')], 9.5, 13, x0, eni, XIRA)
            d.y -= 8
        elif tur == 'jadval':
            satrlar = b['satrlar']
            if not satrlar:
                continue
            ustun = max(len(s) for s in satrlar)
            kenglar = []
            for c in range(ustun):
                eng = max(sum(kenglik(m, f, 9.5) for m, f in s[c]) if c < len(s) else 0 for s in satrlar)
                kenglar.append(min(max(eng + 14, 60), eni * 0.5))
            jami = sum(kenglar)
            if jami > eni:
                kenglar = [k * eni / jami for k in kenglar]
            d.joy(24)
            for idx, s in enumerate(satrlar):
                h = 19
                d.joy(h)
                if idx == 0:
                    d.tort(x0, d.y - 5, sum(kenglar), h, (0.94, 0.95, 0.93))
                x = x0
                for c, katak in enumerate(s):
                    if c >= len(kenglar):
                        break
                    d.satr(x + 7, d.y + 1, katak, 9.5, SIYOH if idx == 0 else (0.2, 0.23, 0.21), kenglar[c] - 6)
                    x += kenglar[c]
                d.chiziq(x0, d.y - 5, x0 + sum(kenglar), d.y - 5, (0.85, 0.86, 0.84), 0.5)
                d.y -= h
            d.y -= 10
        elif tur == 'rasm':
            yol = b['yol']
            if not os.path.exists(yol):
                continue
            data = open(yol, 'rb').read()
            w, h, kanal = jpeg_olcham(data)
            if not w:
                continue
            nom = rasm_qosh(d, yol, data, w, h, kanal)
            ow = min(eni, 340)
            oh = ow * h / w
            d.joy(oh + 24)
            d.y -= 8
            d.rasm(nom, x0 + (eni - ow) / 2, d.y - oh, ow, oh)
            d.y -= oh + 6
            if b['izoh']:
                d.orab_yoz(b['izoh'], 8.8, 12, x0, eni, XIRA)
            d.y -= 10


def rasm_qosh(d, yol, data, w, h, kanal):
    if not hasattr(d, 'rasmlar'):
        d.rasmlar = {}
    if yol in d.rasmlar:
        return d.rasmlar[yol]
    nom = 'Im%d' % (len(d.rasmlar) + 1)
    d.rasmlar[yol] = nom
    d.rasm_royxati = getattr(d, 'rasm_royxati', [])
    d.rasm_royxati.append((nom, data, w, h, kanal))
    return nom


# ------------------------------------------------------------------ yig'ish

def muqova(d, boblar):
    """Old muqova: to'q fon, kod oynasi, sarlavha, raqamlar, muallif."""
    d.raqam = False
    soz = sum(x['soz'] for x in boblar)
    savol = sum(len([1 for x in b['bloklar'] if x['t'] == 'test'
                     for _ in x['savollar']]) for b in boblar)
    bolimlar = []
    for b in boblar:
        if b['meta'].get('bolim') not in bolimlar:
            bolimlar.append(b['meta'].get('bolim'))

    d.tort(0, 0, A4W, A4H, TUN)
    d.ramka(24, 24, A4W - 48, A4H - 48, TUN_CHIZIQ, 1)

    # tepa qator
    d.matn_ong(A4W - CHAP, A4H - 62, [('2026 · 1-NASHR', 'F1')], 8.5, MUQOVA_XIRA, 1.4)

    # kicker + sarlavha
    d.matn(CHAP, 776, [('Z AVLOD UCHUN DASTURLASH', 'F2')], 9, MUQOVA_XIRA, 2.6)
    olcham = 112
    while d.matn_keng([('Z-KOD', 'F2')], olcham) > ENI - 6 and olcham > 40:
        olcham -= 2
    y = 674
    x = CHAP
    for qism, rang in (('Z', (1, 1, 1)), ('-', YORQIN), ('KOD', (1, 1, 1))):
        d.matn(x, y, [(qism, 'F2')], olcham, rang)
        x += kenglik(qism, 'F2', olcham)
    d.tort(CHAP, 646, 118, 5, YORQIN)
    d.matn(CHAP, 614, [('Noldan boshlab — ishlaydigan loyihalargacha.', 'F1')], 15.5, MUQOVA_MATN)

    # kod oynasi
    kx, ky, kw, kh = CHAP - 4, 430, ENI + 8, 158
    d.yumaloq(kx, ky, kw, kh, 12, TUN_KARTA, TUN_CHIZIQ, 1)
    for i, rang in enumerate(((0.86, 0.36, 0.32), (0.94, 0.74, 0.30), (0.36, 0.80, 0.45))):
        d.aylana(kx + 20 + i * 14, ky + kh - 20, 3.4, rang)
    d.matn_ong(kx + kw - 16, ky + kh - 23, [('python3', 'F3')], 8.5, MUQOVA_XIRA)
    d.chiziq(kx, ky + kh - 36, kx + kw, ky + kh - 36, TUN_CHIZIQ, 0.8)

    satrlar = [
        ([('$ ', 'F2', YORQIN), ('python3 salom.py', 'F1', (1, 1, 1))], 11),
        ([('ism = input("Ismingiz? ")', 'F1', (1, 1, 1))], 11),
        ([('print("Salom,", ism)', 'F1', (1, 1, 1))], 11),
        ([("Salom, Z-KOD o'quvchisi!", 'F1', MUQOVA_MATN)], 11),
        ([('# %d bob — har biri ishlaydigan loyiha bilan' % len(boblar), 'F3', MUQOVA_XIRA)], 10.5),
    ]
    ty = ky + kh - 58
    for bolaklar, olcham in satrlar:
        x = kx + 20
        for matn, font, rang in bolaklar:
            d.matn(x, ty, [(matn, font)], olcham, rang)
            x += kenglik(matn, font, olcham)
        ty -= 18

    # raqamlar
    ustun = ENI / 4
    raqamlar = [
        ('%d' % len(boblar), 'BOB'),
        ('%d' % len(bolimlar), "BO'LIM"),
        ('%d' % savol, 'TEST SAVOLI'),
        ('{:,}'.format(soz).replace(',', ' '), "SO'Z"),
    ]
    for i, (son, yorliq) in enumerate(raqamlar):
        x = CHAP + i * ustun
        d.matn(x, 362, [(son, 'F2')], 26, YORQIN)
        d.matn(x, 344, [(yorliq, 'F1')], 8, MUQOVA_XIRA, 1.3)

    # bo'limlar chiplari
    nomlar = ['START', 'MANTIQ', 'VEB', 'XIZMAT', 'AI', 'KARYERA']
    cx = CHAP
    for nom in nomlar:
        w = d.matn_keng([(nom, 'F2')], 8, 1.2) + 22
        if cx + w > A4W - CHAP:
            break
        d.yumaloq(cx, 300, w, 21, 10.5, None, TUN_CHIZIQ, 0.8)
        d.matn(cx + 11, 307, [(nom, 'F2')], 8, MUQOVA_MATN, 1.2)
        cx += w + 7

    # nima yasaysiz
    d.matn(CHAP, 262, [('NIMA YASAYSIZ', 'F2')], 8.5, YORQIN, 2.2)
    ishlar = [
        ('Veb-sayt', 'portfolio va viktorina'),
        ('Telegram bot', 'real foydalanuvchi bilan'),
        ('AI yordamchi', 'API va prompt bilan'),
    ]
    for i, (nom, izoh) in enumerate(ishlar):
        x = CHAP + i * (ENI / 3)
        d.matn(x, 240, [(nom, 'F2')], 13, (1, 1, 1))
        d.matn(x, 225, [(izoh, 'F1')], 9.5, MUQOVA_XIRA)

    # qisqa tavsif
    d.y = 196
    d.orab_yoz([
        ("Har bob: qisqa nazariya, ishlaydigan kod, 5 savollik test va bitta topshiriq. "
         "Telefon ham yetadi — kompyuter shart emas.", 'F1'),
    ], 10.5, 16, CHAP, ENI - 40, MUQOVA_MATN)

    # pastki panel
    d.tort(24, 24, A4W - 48, 80, TUN_KARTA)
    d.tort(24, 103, A4W - 48, 1, TUN_CHIZIQ)
    d.matn(CHAP, 76, [('Sarimsoqov Alixon', 'F2')], 14, (1, 1, 1))
    d.matn(CHAP, 58, [("O'zbek tilida · bepul · ochiq kod", 'F1')], 8.5, MUQOVA_XIRA)
    d.matn_ong(A4W - CHAP, 76, [('mr-ali-web.github.io/z-kod', 'F2')], 9, YORQIN)
    d.matn_ong(A4W - CHAP, 58, [('GitHub Pages', 'F1')], 8.5, MUQOVA_XIRA)


def orqa_muqova(d, boblar):
    """Orqa muqova: kitob nima haqida, ichida nimalar bor."""
    d.raqam = False
    d.tort(0, 0, A4W, A4H, TUN)
    d.ramka(24, 24, A4W - 48, A4H - 48, TUN_CHIZIQ, 1)

    d.matn(CHAP, A4H - 108, [('ORQA MUQOVA', 'F2')], 9, YORQIN, 2.6)
    d.matn(CHAP, A4H - 158, [("Kod — bugungi savodxonlik.", 'F2')], 29, (1, 1, 1))
    d.matn(CHAP, A4H - 186, [("Bu kitob shuni isbotlaydi.", 'F1')], 15, MUQOVA_MATN)

    d.y = A4H - 214
    d.orab_yoz([
        ("Bu kitob 21-asrda o'sayotgan avlod uchun yozilgan: darslik emas, mashq daftari. "
         "Har bob qisqa nazariya bilan boshlanadi, bitta ishlaydigan kod bilan davom etadi "
         "va test hamda topshiriq bilan tugaydi. Har bobning oxirida yozib ko'radigan loyiha "
         "bor: Telegram bot, portfolio sahifa, o'yin, AI yordamchi.", 'F1'),
        ("Noldan boshlaysiz: kompyuter qanday \u00ab o'ylaydi \u00bb, kod qanday yoziladi, xato "
         "xabari nimani aytadi. Har bobda \u00ab Bilasizmi? \u00bb bloki va 5 savollik test bor — "
         "shuning uchun o'qish zerikarli emas, o'yin kabi ketadi.", 'F1'),
    ], 11, 17, CHAP, ENI, MUQOVA_MATN)

    # ichida nima bor
    y = d.y - 22
    d.matn(CHAP, y, [('ICHIDA', 'F2')], 9, YORQIN, 2.4)
    y -= 30
    bandlar = [
        ('01', 'START', "Kod nima, birinchi qator, xatolar, terminal"),
        ('02', 'MANTIQ', "Sikl, ro'yxat, funksiya, lug'at, test"),
        ('03', 'VEB', 'HTML, CSS, JavaScript, viktorina, portfolio'),
        ('04', 'XIZMAT', 'API, JSON, Telegram bot, Git, deploy'),
        ('05', 'AI', 'AI nima, prompt, AI API, AI yordamchi'),
        ('06', 'KARYERA', "GitHub portfolio, yo'nalish, jamoa, 30 kun"),
    ]
    for raqam, nom, izoh in bandlar:
        d.matn(CHAP, y, [(raqam, 'F2')], 11, YORQIN)
        d.matn(CHAP + 34, y, [(nom, 'F2')], 11, (1, 1, 1))
        d.matn(CHAP + 120, y, [(izoh, 'F1')], 10.5, MUQOVA_MATN)
        d.chiziq(CHAP, y - 9, A4W - CHAP, y - 9, TUN_CHIZIQ, 0.6)
        y -= 27

    # iqtibos
    d.matn(CHAP, y - 24, [('"Yozib ko\'rmasangiz, o\'rganmadingiz."', 'F3')], 13, YORQIN)
    d.matn(CHAP, y - 44, [('— kitobning birinchi qoidasi', 'F1')], 9, MUQOVA_XIRA)

    # muallif
    d.chiziq(CHAP, 258, A4W - CHAP, 258, TUN_CHIZIQ, 0.6)
    d.matn(CHAP, 236, [('MUALLIF', 'F2')], 8.5, YORQIN, 2.2)
    d.matn(CHAP, 216, [('Sarimsoqov Alixon', 'F2')], 12, (1, 1, 1))
    d.matn(CHAP, 200, [('Z avlodga kod yozishni o\'rgatadi: oddiy tilda, telefon bilan.', 'F1')],
           9.5, MUQOVA_XIRA)

    d.tort(24, 24, A4W - 48, 80, TUN_KARTA)
    d.tort(24, 103, A4W - 48, 1, TUN_CHIZIQ)
    d.matn(CHAP, 76, [("Bepul o'qing, bepul yuklab oling", 'F2')], 12, (1, 1, 1))
    d.matn(CHAP, 58, [('Sayt, PDF va kodlar — hammasi bitta havolada', 'F1')], 8.5, MUQOVA_XIRA)
    d.matn_ong(A4W - CHAP, 76, [('mr-ali-web.github.io/z-kod', 'F2')], 9, YORQIN)
    d.matn_ong(A4W - CHAP, 58, [('2026', 'F1')], 8.5, MUQOVA_XIRA)


def yasa(boblar, toc_sahifa):
    d = Hujjat()
    d.rasm_royxati = []

    # --- muqova
    muqova(d, boblar)
    d.yangi_sahifa(sarlavha=False)
    d.raqam = True

    # --- mundarija
    d.bob = 'Mundarija'
    d.y -= 4
    d.satr(CHAP, d.y, [('MUNDARIJA', 'F2')], 15, YASHIL, ENI)
    d.y -= 26
    oxirgi = None
    for b in boblar:
        if b['meta'].get('bolim') != oxirgi:
            oxirgi = b['meta'].get('bolim')
            d.joy(34)
            d.y -= 8
            d.satr(CHAP, d.y, [(cp1252(b['meta'].get('bolimNomi', '')), 'F2')], 9, YASHIL, ENI)
            d.y -= 16
            d.joy(17)
        else:
            d.joy(17)
        nom = cp1252('%s-bob. %s' % (b['meta'].get('tartib', ''), b['meta'].get('nom', '')))
        while kenglik(nom, 'F1', 10.2) > ENI - 40 and len(nom) > 8:
            nom = nom[:-2]
        d.satr(CHAP, d.y, [(nom, 'F1')], 10.2, SIYOH, ENI - 40)
        raqam = str(b['sahifa'])
        d.matn(A4W - ONG - kenglik(raqam, 'F1', 10.2), d.y, [(raqam, 'F1')], 10.2, XIRA)
        d.y -= 17
    d.toc_ishlatildi = len(d.sahifalar) + 1

    # --- boblar
    d.bob_sahifalari = []
    for b in boblar:
        d.yangi_sahifa()
        d.bob_sahifalari.append(len(d.sahifalar) + 1)
        d.bob = cp1252('%s · %s' % (b['meta'].get('bolimNomi', ''), b['meta'].get('nom', '')))
        d.y -= 16
        d.satr(CHAP, d.y, [(cp1252('%s · %s' % (b['meta'].get('bolimNomi', ''),
                                                b['meta'].get('bolim', '') + '-bo\'lim')), 'F2')],
               9, XIRA, ENI)
        d.y -= 30
        d.satr(CHAP, d.y, [('%s-bob' % b['meta'].get('tartib', ''), 'F2')], 12, YASHIL, ENI)
        d.y -= 26
        d.orab_yoz([(cp1252(b['meta'].get('nom', '')), 'F2')], 25, 30, CHAP, ENI, SIYOH)
        d.y -= 8
        xulosa = b['meta'].get('xulosa', '')
        if xulosa:
            d.orab_yoz([(xulosa, 'F3')], 11, 16, CHAP, ENI, XIRA)
        d.y -= 10
        d.chiziq(CHAP, d.y, A4W - ONG, d.y, (0.82, 0.86, 0.83), 0.8)
        d.y -= 22
        chiz(d, b['bloklar'])
    d.sahifa_yop()

    d.yangi_sahifa(sarlavha=False)
    orqa_muqova(d, boblar)
    d.sahifa_yop()
    return d


def pdf_yoz(d, yol):
    obyektlar = []  # (nomer, baytlar)

    def qosh(baytlar):
        obyektlar.append(baytlar)
        return len(obyektlar)

    shrift_nom = [('F1', 'Helvetica'), ('F2', 'Helvetica-Bold'),
                  ('F3', 'Helvetica-Oblique'), ('F4', 'Courier')]
    shrift_id = {}
    for kalit, baza in shrift_nom:
        shrift_id[kalit] = qosh(
            ('<< /Type /Font /Subtype /Type1 /BaseFont /%s /Encoding /WinAnsiEncoding >>'
             % baza).encode('latin-1'))

    rasm_id = {}
    for nom, data, w, h, kanal in getattr(d, 'rasm_royxati', []):
        rang = {1: '/DeviceGray', 3: '/DeviceRGB', 4: '/DeviceCMYK'}.get(kanal, '/DeviceRGB')
        bosh = ('<< /Type /XObject /Subtype /Image /Width %d /Height %d /ColorSpace %s '
                '/BitsPerComponent 8 /Filter /DCTDecode /Length %d >>\nstream\n'
                % (w, h, rang, len(data))).encode('latin-1')
        rasm_id[nom] = qosh(bosh + data + b'\nendstream')

    pages_id = len(obyektlar) + 1 + len(d.sahifalar) * 2
    sahifa_idlar = []
    kontent_idlar = []
    for matn in d.sahifalar:
        siqilgan = zlib.compress(matn.encode('cp1252', 'replace'), 9)
        kontent_idlar.append(qosh(
            ('<< /Length %d /Filter /FlateDecode >>\nstream\n' % len(siqilgan)).encode('latin-1')
            + siqilgan + b'\nendstream'))

    resurs = '<< /Font << ' + ' '.join('/%s %d 0 R' % (k, v) for k, v in shrift_id.items()) + ' >>'
    if rasm_id:
        resurs += ' /XObject << ' + ' '.join('/%s %d 0 R' % (k, v) for k, v in rasm_id.items()) + ' >>'
    resurs += ' >>'

    for kontent in kontent_idlar:
        sahifa_idlar.append(qosh(
            ('<< /Type /Page /Parent %d 0 R /MediaBox [0 0 %.2f %.2f] /Resources %s /Contents %d 0 R >>'
             % (pages_id, A4W, A4H, resurs, kontent)).encode('latin-1')))

    # pages obyekti pages_id joyida turishi kerak: hozir qo'shamiz
    assert len(obyektlar) + 1 == pages_id, (len(obyektlar) + 1, pages_id)
    qosh(('<< /Type /Pages /Count %d /Kids [%s] >>'
          % (len(sahifa_idlar), ' '.join('%d 0 R' % i for i in sahifa_idlar))).encode('latin-1'))

    katalog = qosh(('<< /Type /Catalog /Pages %d 0 R >>' % pages_id).encode('latin-1'))

    chiqish = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')
    ofsetlar = [0]
    for idx, baytlar in enumerate(obyektlar, start=1):
        ofsetlar.append(len(chiqish))
        chiqish += ('%d 0 obj\n' % idx).encode('latin-1') + baytlar + b'\nendobj\n'
    xref = len(chiqish)
    chiqish += ('xref\n0 %d\n' % (len(obyektlar) + 1)).encode('latin-1')
    chiqish += b'0000000000 65535 f \n'
    for ofset in ofsetlar[1:]:
        chiqish += ('%010d 00000 n \n' % ofset).encode('latin-1')
    chiqish += ('trailer\n<< /Size %d /Root %d 0 R >>\nstartxref\n%d\n%%%%EOF\n'
                % (len(obyektlar) + 1, katalog, xref)).encode('latin-1')
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    with open(yol, 'wb') as f:
        f.write(chiqish)
    return len(chiqish)


def main():
    fayllar = sorted(f for f in os.listdir(KITOB) if f.endswith('.md'))
    boblar = []
    for f in fayllar:
        meta, bloklar, tana = bob_oqi(os.path.join(KITOB, f))
        boblar.append({'meta': meta, 'bloklar': bloklar,
                       'soz': len(re.sub(r'[#*`>:-]', ' ', tana).split())})
    boblar.sort(key=lambda b: (int(b['meta'].get('bolim', 0)), int(b['meta'].get('tartib', 0))))

    # Mundarija nechta sahifa olishini va boblar qaysi sahifadan boshlanishini
    # aniqlaymiz: sahifa soni o'zgarmaguncha qayta hisoblaymiz.
    soni = 2
    sinov = None
    for _ in range(6):
        sinov = yasa([dict(b, sahifa=0) for b in boblar], soni)
        if sinov.toc_ishlatildi == soni:
            break
        soni = sinov.toc_ishlatildi
    for b, raqam in zip(boblar, sinov.bob_sahifalari):
        b['sahifa'] = raqam
    d = yasa(boblar, sinov.toc_ishlatildi)
    hajm = pdf_yoz(d, CHIQISH)
    sahifa_soni = len(d.sahifalar)
    print('PDF tayyor: %s' % os.path.relpath(CHIQISH, ILDIZ))
    print('%d sahifa, %.1f KB, %d bob' % (sahifa_soni, hajm / 1024.0, len(boblar)))


if __name__ == '__main__':
    main()
