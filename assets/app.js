(function () {
  'use strict';

  var KITOB = window.KITOB;
  var boblar = KITOB.boblar;
  var indeks = {};
  boblar.forEach(function (b, i) {
    indeks[b.id] = i;
    if (b.slug) indeks[b.slug] = i;
  });

  var KALIT = 'zkod.v1';
  var MAVZU = 'zkod.mavzu';
  var asosiy = document.getElementById('main');
  var railIchi = document.getElementById('railIchi');
  var rail = document.getElementById('rail');
  var parda = document.getElementById('parda');
  var menyuTugma = document.getElementById('menyuTugma');
  var xpEl = document.getElementById('xp');
  var progress = document.querySelector('#yuklanish span');

  /* ---------------- holat ---------------- */
  function holat() {
    try { return JSON.parse(localStorage.getItem(KALIT)) || {}; } catch (e) { return {}; }
  }
  function saqla(h) {
    try { localStorage.setItem(KALIT, JSON.stringify(h)); } catch (e) {}
    if (window.ZKOD && window.ZKOD.sinxronYubor) window.ZKOD.sinxronYubor(h);
  }
  var H = holat();
  if (!H.xp) H.xp = 0;
  if (!H.tugatilgan) H.tugatilgan = {};
  if (!H.test) H.test = {};

  var DARAJA_XP = 60;

  function darajaHisob(xp) { return Math.floor(xp / DARAJA_XP) + 1; }

  function xpYangila() {
    var daraja = darajaHisob(H.xp);
    var ichida = H.xp % DARAJA_XP;
    xpEl.textContent = H.xp;
    var lvl = document.getElementById('darajaLevel');
    if (lvl) lvl.textContent = daraja;
    var bar = document.getElementById('darajaBar');
    if (bar) bar.style.transform = 'scaleX(' + (ichida / DARAJA_XP) + ')';
    var pill = document.getElementById('daraja');
    if (pill) {
      pill.setAttribute('aria-label', 'Daraja ' + daraja + ', ' + H.xp +
        ' XP, keyingi darajagacha ' + (DARAJA_XP - ichida) + ' XP');
    }
  }

  function xpQoshish(miqdor, manba) {
    if (!miqdor) return;
    var oldingi = darajaHisob(H.xp);
    H.xp += miqdor;
    saqla(H);
    xpYangila();
    uchqunChiqar('+' + miqdor + ' XP', manba);
    var yangi = darajaHisob(H.xp);
    if (yangi > oldingi) tantanaChiqar(yangi);
  }

  function uchqunChiqar(matn, manba) {
    var pill = document.getElementById('daraja');
    if (!pill) return;
    var r = pill.getBoundingClientRect();
    var el = document.createElement('span');
    el.className = 'xp-uchqun';
    el.textContent = matn;
    el.style.left = Math.round(r.left + r.width / 2) + 'px';
    el.style.top = Math.round(r.bottom) + 'px';
    document.body.appendChild(el);
    pill.classList.add('daraja--sanoq');
    setTimeout(function () {
      el.remove();
      pill.classList.remove('daraja--sanoq');
    }, 1250);
  }

  function tantanaChiqar(daraja) {
    var quti = document.getElementById('tantana');
    if (!quti) return;
    document.getElementById('tantanaSon').textContent = daraja;
    quti.hidden = false;
    var tugma = document.getElementById('tantanaYopish');
    if (tugma) tugma.focus();
  }

  (function () {
    var tugma = document.getElementById('tantanaYopish');
    if (tugma) tugma.addEventListener('click', function () {
      document.getElementById('tantana').hidden = true;
    });
  })();

  function oshkorQoy() {
    if (!('IntersectionObserver' in window)) return;
    var kuzat = new IntersectionObserver(function (yozuvlar) {
      yozuvlar.forEach(function (y) {
        if (!y.isIntersecting) return;
        y.target.classList.add('reveal--korindi');
        kuzat.unobserve(y.target);
      });
    }, { threshold: 0 });
    asosiy.querySelectorAll('.matn > *, .bob__tepa, .bob__karta, .bolim__tepa').forEach(function (el, i) {
      if (el.classList.contains('reveal--korindi')) return;
      el.classList.add('reveal');
      el.style.setProperty('--delay', Math.min(i, 6) * 40 + 'ms');
      kuzat.observe(el);
    });
  }

  /* ---------------- mavzu ---------------- */
  function mavzuQoy(q) {
    document.documentElement.setAttribute('data-mavzu', q);
    var rang = q === 'kunduz' ? '#f6f7f2' : '#0a0d0b';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', rang);
    try { localStorage.setItem(MAVZU, q); } catch (e) {}
  }
  mavzuQoy((function () { try { return localStorage.getItem(MAVZU) || 'tun'; } catch (e) { return 'tun'; } })());
  document.getElementById('mavzuTugma').addEventListener('click', function () {
    mavzuQoy(document.documentElement.getAttribute('data-mavzu') === 'kunduz' ? 'tun' : 'kunduz');
  });

  /* ---------------- rail ---------------- */
  function railChiz() {
    var html = '<p class="rail__sarlavha">Mundarija</p>';
    KITOB.bolimlar.forEach(function (bl) {
      html += '<div class="rail__bolim"><p class="rail__nomi">' + bl.raqam + '-bo\'lim · ' + esc(bl.nom) + '</p><ul class="rail__royxat">';
      bl.boblar.forEach(function (id) {
        var b = boblar[indeks[id]];
        var tayyor = !!H.tugatilgan[id];
        html += '<li><a class="rail__havola" href="#/bob/' + id + '">' +
          '<span class="rail__raqam">' + pad(b.tartib) + (tayyor ? ' ✓' : '') + '</span>' +
          '<span>' + esc(b.nom) + '</span></a></li>';
      });
      html += '</ul></div>';
    });
    railIchi.innerHTML = html;
    var izoh = document.getElementById('railIzoh');
    if (izoh) {
      izoh.textContent = KITOB.bolimlar.length + ' bo\'lim · ' + boblar.length +
        (KITOB.tugal ? ' bob — kitob tugadi.' : ' bob tayyor. Keyingi bo\'limlar davom etmoqda.');
    }
    belgiQoy();
  }

  function belgiQoy() {
    var joriy = joriyBobId();
    railIchi.querySelectorAll('.rail__havola').forEach(function (a) {
      if (a.getAttribute('href') === '#/bob/' + joriy) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* ---------------- yordamchi ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function joriyBobId() {
    var m = location.hash.match(/^#\/bob\/(.+)$/);
    return m ? m[1] : null;
  }

  /* ---------------- bosh sahifa ---------------- */
  function bosh() {
    var jami = boblar.length;
    var daqiqa = boblar.reduce(function (s, b) { return s + b.vaqt; }, 0);
    var oxirgi = H.oxirgi && boblar[indeks[H.oxirgi]];

    var h = '';
    h += '<section class="qahramon"><div class="qahramon__fon" aria-hidden="true"></div>';
    h += '<span class="qahramon__belgi">O\'zbek tilida · bepul</span>';
    h += '<h1>Telefon sehrini<em>o\'zing yoz.</em></h1>';
    h += '<p class="qahramon__matn">Z avlod uchun dasturlash kitobi: noldan boshlab, ishlaydigan loyihalargacha. ' +
      'Har bob — 15 daqiqa, har kod — tekshirilgan.</p>';
    h += '<div class="tugmalar">';
    h += '<a class="tugma tugma--asosiy" href="#/bob/' + (oxirgi ? oxirgi.id : boblar[0].id) + '">' +
      (oxirgi ? 'Davom etish: ' + esc(qisqa(oxirgi.nom)) : 'Birinchi bobdan boshlash') + '</a>';
    if (oxirgi) h += '<a class="tugma tugma--sodda" href="#/">Boshidan</a>';
    h += '</div>';
    h += '<div class="statlar">';
    h += '<div class="stat"><span class="stat__son">' + jami + '</span><span class="stat__izoh">bob</span></div>';
    h += '<div class="stat"><span class="stat__son">' + KITOB.bolimlar.length + '</span><span class="stat__izoh">bo\'lim</span></div>';
    h += '<div class="stat"><span class="stat__son">' + daqiqa + ' daq</span><span class="stat__izoh">o\'qish vaqti</span></div>';
    h += '<div class="stat"><span class="stat__son">' + H.xp + '</span><span class="stat__izoh">XP to\'plangan</span></div>';
    h += '</div></section>';

    KITOB.bolimlar.forEach(function (bl) {
      h += '<section class="bolim">';
      h += '<div class="bolim__tepa"><span class="bolim__raqam">' + bl.raqam + '-bo\'lim</span>' +
        '<h2 class="bolim__nom">' + esc(bl.nom) + '</h2>' +
        '<span class="bolim__soni">' + bl.boblar.length + ' bob</span></div>';
      h += '<ol class="boblar">';
      bl.boblar.forEach(function (id) {
        var b = boblar[indeks[id]];
        var tayyor = !!H.tugatilgan[id];
        h += '<li><a class="bob__karta' + (tayyor ? ' bob__karta--tayyor' : '') + '" href="#/bob/' + id + '">' +
          '<span class="bob__raqam">' + pad(b.tartib) + '</span>' +
          '<span class="bob__nomi">' + esc(b.nom) +
          '<span class="bob__vaqt">' + b.tartib + '-bob · ' + b.vaqt + ' daqiqa o\'qish · ' +
          b.test.length + ' savol</span></span>' +
          '<span class="bob__belgi">' + (tayyor ? '✓' : '→') + '</span></a></li>';
      });
      h += '</ol></section>';
    });

    asosiy.innerHTML = h;
    document.title = 'Z-KOD — 21-asr uchun dasturlash kitobi';
    oshkorQoy();
    nolgaQaytar();
  }

  function qisqa(s) { return s.length > 34 ? s.slice(0, 32) + '…' : s; }

  /* ---------------- bob sahifasi ---------------- */
  function bobSahifa(id) {
    var i = indeks[id];
    if (i === undefined) return topilmadi();

    var b = boblar[i];
    var oldingi = boblar[i - 1];
    var keyingi = boblar[i + 1];

    H.oxirgi = b.id;
    saqla(H);

    var h = '';
    h += '<article>';
    h += '<header class="bob__tepa">';
    h += '<p class="bob__qism">' + b.bolim + '-bo\'lim · ' + esc(b.bolimNomi) + '</p>';
    h += '<h1 class="bob__sarlavha">' + esc(b.nom) + '</h1>';
    h += '<div class="bob__meta"><span>' + pad(b.tartib) + '-bob</span><span>' +
      b.vaqt + ' daqiqa</span><span>' + b.test.length + ' savol</span></div>';
    h += '</header>';
    h += '<div class="matn">' + b.html + '</div>';

    if (b.test.length) h += testChiz(b);

    h += '<div class="bob__yakun">';
    h += '<div class="bob__tugat"><p>' +
      (H.tugatilgan[b.id] ? 'Bu bob tugatilgan. Barakalla!' : 'Bobni o\'qib bo\'ldingizmi? Belgilang — 10 XP.') +
      '</p><button class="tugma ' + (H.tugatilgan[b.id] ? 'tugma--sodda' : 'tugma--asosiy') +
      '" id="tugatTugma" type="button"' + (H.tugatilgan[b.id] ? ' disabled' : '') + '>' +
      (H.tugatilgan[b.id] ? '✓ Tugatilgan' : 'Bobni tugatdim') + '</button></div>';

    h += '<nav class="sahifalash" aria-label="Boblar orasida o\'tish">';
    h += oldingi
      ? '<a class="sahifa sahifa--oldingi" href="#/bob/' + oldingi.id + '"><span class="sahifa__yorliq">← Oldingi</span><span class="sahifa__nom">' + esc(oldingi.nom) + '</span></a>'
      : '<span></span>';
    h += keyingi
      ? '<a class="sahifa sahifa--keyingi" href="#/bob/' + keyingi.id + '"><span class="sahifa__yorliq">Keyingi →</span><span class="sahifa__nom">' + esc(keyingi.nom) + '</span></a>'
      : '<a class="sahifa sahifa--keyingi" href="#/"><span class="sahifa__yorliq">Keyingi →</span><span class="sahifa__nom">Bosh sahifa</span></a>';
    h += '</nav></div></article>';

    asosiy.innerHTML = h;
    document.title = b.nom + ' — Z-KOD';

    document.getElementById('tugatTugma').addEventListener('click', function () {
      if (H.tugatilgan[b.id]) return;
      H.tugatilgan[b.id] = true;
      saqla(H);
      xpQoshish(10, this);
      railChiz();
      this.disabled = true;
      this.textContent = '✓ Tugatilgan';
      this.className = 'tugma tugma--sodda';
    });

    testUlash(b);
    oshkorQoy();
    nolgaQaytar();
  }

  function testChiz(b) {
    var h = '<section class="test test__royxat" aria-label="Bilimni tekshirish">';
    h += '<div class="test__sarlavha"><h2 class="test__nom">Tekshirib ko\'ramiz</h2>' +
      '<span class="test__holat">' + b.test.length + ' savol · har to\'g\'ri javob +5 XP</span></div>';
    b.test.forEach(function (s, qi) {
      h += '<div class="savol" data-savol="' + qi + '">';
      h += '<p class="savol__matn">' + s.s + '</p><div class="javoblar">';
      s.j.forEach(function (j, ji) {
        h += '<button class="javob" type="button" data-togri="' + (ji === s.t ? '1' : '0') + '">' + j + '</button>';
      });
      h += '</div></div>';
    });
    h += '<div class="test__natija" hidden><span>Tayyor!</span></div></section>';
    return h;
  }

  function testUlash(b) {
    var test = asosiy.querySelector('.test');
    if (!test) return;
    var savollar = test.querySelectorAll('.savol');
    var togri = 0;
    var berilgan = 0;

    savollar.forEach(function (savol) {
      savol.querySelectorAll('.javob').forEach(function (t) {
        t.addEventListener('click', function () {
          if (savol.dataset.javobBerildi) return;
          savol.dataset.javobBerildi = '1';
          berilgan++;
          if (t.dataset.togri === '1') {
            t.classList.add('javob--togri');
            togri++;
          } else {
            t.classList.add('javob--xato');
            savol.querySelector('.javob[data-togri="1"]').classList.add('javob--togri');
          }
          savol.querySelectorAll('.javob').forEach(function (x) { x.disabled = true; });

          if (berilgan === savollar.length) natijaChiq(b, togri, savollar.length, test);
        });
      });
    });
  }

  function natijaChiq(b, togri, jami, test) {
    var quti = test.querySelector('.test__natija');
    var avval = H.test[b.id];
    var matn = '<span class="test__ball test__ball--katta' + (togri < jami / 2 ? ' toq' : '') + '">' + togri + '</span><span>';
    if (!avval) {
      H.test[b.id] = { togri: togri, jami: jami };
      saqla(H);
      xpQoshish(togri * 5, quti);
      matn += 'to\'g\'ri javob · +' + togri * 5 + ' XP';
    } else {
      matn += 'to\'g\'ri javob · avvalgi natija: ' + avval.togri + '/' + avval.jami;
    }
    matn += '</span>';
    quti.innerHTML = matn;
    quti.hidden = false;
  }

  /* ---------------- 404 ---------------- */
  function topilmadi() {
    asosiy.innerHTML = '<div class="xato-sahifa"><h1>Bu bob topilmadi</h1>' +
      '<p>Havola eskirgan bo\'lishi mumkin.</p>' +
      '<a class="tugma tugma--asosiy" href="#/">Bosh sahifaga qaytish</a></div>';
    document.title = 'Topilmadi — Z-KOD';
    nolgaQaytar();
  }

  /* ---------------- marshrut ---------------- */
  function router() {
    var id = joriyBobId();
    if (id) bobSahifa(id); else bosh();
    belgiQoy();
    railniYop();
  }

  window.addEventListener('hashchange', router);

  /* ---------------- rail ochish/yopish ---------------- */
  function railniYop() {
    rail.classList.remove('rail--ochiq');
    parda.hidden = true;
    menyuTugma.setAttribute('aria-expanded', 'false');
  }
  menyuTugma.addEventListener('click', function () {
    var ochiq = rail.classList.toggle('rail--ochiq');
    parda.hidden = !ochiq;
    menyuTugma.setAttribute('aria-expanded', String(ochiq));
  });
  parda.addEventListener('click', railniYop);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') railniYop();
  });

  /* ---------------- nusxa olish ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.kod__nusxa');
    if (!t) return;
    var kod = t.parentElement.querySelector('code').textContent;
    var tugadi = function () {
      var fig = t.closest('.kod');
      if (fig) {
        fig.classList.remove('kod--boldi');
        void fig.offsetWidth;
        fig.classList.add('kod--boldi');
      }
      t.textContent = 'Ko\'chirildi ✓';
      t.classList.add('kod__nusxa--boldi');
      setTimeout(function () { t.textContent = 'Nusxa olish'; t.classList.remove('kod__nusxa--boldi'); }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(kod).then(tugadi, function () { t.textContent = 'Nusxa olmadi'; });
    } else {
      var ta = document.createElement('textarea');
      ta.value = kod; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); tugadi(); } catch (err) { t.textContent = 'Nusxa olmadi'; }
      document.body.removeChild(ta);
    }
  });

  /* ---------------- o'qish progressi ---------------- */
  var kutish = false;
  function progressYangila() {
    var doc = document.documentElement;
    var jami = doc.scrollHeight - window.innerHeight;
    var nisbat = jami > 0 ? Math.min(1, Math.max(0, window.scrollY / jami)) : 0;
    progress.style.transform = 'scaleX(' + nisbat + ')';
    kutish = false;
  }
  window.addEventListener('scroll', function () {
    if (!kutish) { kutish = true; window.requestAnimationFrame(progressYangila); }
  }, { passive: true });

  function nolgaQaytar() {
    window.scrollTo(0, 0);
    progressYangila();
  }

  /* ---------------- yuklab olish ---------------- */
  function xom(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function bobHujjati(b) {
    var h = '<section class="bob" id="' + b.id + '">';
    h += '<p class="bob__bolim">' + xom(b.bolimNomi) + ' · ' + b.tartib + '-bob</p>';
    h += '<h2>' + xom(b.nom) + '</h2>' + b.html;
    if (b.test && b.test.length) {
      h += '<div class="test"><h3>Test</h3><ol>';
      b.test.forEach(function (s) {
        h += '<li>' + s.s + '<ul class="javoblar">';
        (s.j || []).forEach(function (j, i) {
          h += '<li>' + j + (i === s.t ? ' ✓' : '') + '</li>';
        });
        h += '</ul></li>';
      });
      h += '</ol></div>';
    }
    return h + '</section>';
  }

  function hujjatYasa() {
    return fetch('assets/style.css')
      .then(function (r) { return r.ok ? r.text() : ''; })
      .catch(function () { return ''; })
      .then(function (css) {
        var ichki = KITOB.boblar.map(bobHujjati).join('');
        var manbalar = [];
        ichki.replace(/<img[^>]+src="([^"]+)"/g, function (_, yol) {
          if (manbalar.indexOf(yol) < 0 && yol.indexOf('data:') !== 0) manbalar.push(yol);
          return _;
        });
        var hujjat = '<!DOCTYPE html><html lang="uz"><head><meta charset="utf-8">' +
          '<title>Z-KOD — 21-asr uchun dasturlash kitobi</title><style>' + css +
          'body{padding:0}.hujjat{max-width:46rem;margin:0 auto;padding:2rem 1.25rem 4rem}' +
          '.hujjat .bob{border-top:1px solid #ddd;padding-top:2rem;margin-top:2.5rem}' +
          '.javoblar{color:var(--muted);font-size:.9em}' +
          '</style></head><body><main class="hujjat"><h1>Z-KOD</h1>' +
          '<p>21-asr uchun dasturlash kitobi · ' + KITOB.boblar.length + ' bob · ' + KITOB.bolimlar.length + ' bo\'lim</p>' +
          ichki + '</main></body></html>';

        return manbalar.reduce(function (zanjir, yol) {
          return zanjir.then(function (matn) {
            return fetch(yol).then(function (r) { return r.ok ? r.blob() : null; }).then(function (blob) {
              if (!blob) return matn;
              return new Promise(function (res) {
                var fr = new FileReader();
                fr.onload = function () { res(matn.split(yol).join(fr.result)); };
                fr.onerror = function () { res(matn); };
                fr.readAsDataURL(blob);
              });
            }).catch(function () { return matn; });
          });
        }, Promise.resolve(hujjat));
      });
  }

  function faylgaSaqla(matn, nom) {
    var blob = new Blob([matn], { type: 'text/html;charset=utf-8' });
    var manzil = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = manzil;
    a.download = nom;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(manzil); }, 4000);
  }

  var yuklaHtml = document.getElementById('yuklaHtml');
  if (yuklaHtml) {
    yuklaHtml.addEventListener('click', function () {
      yuklaHtml.disabled = true;
      hujjatYasa().then(function (matn) {
        faylgaSaqla(matn, 'z-kod-kitob.html');
      }).catch(function (e) {
        alert('Yuklab olishda xato: ' + e.message);
      }).finally(function () {
        yuklaHtml.disabled = false;
      });
    });
  }

  var yuklaPdf = document.getElementById('yuklaPdf');
  if (yuklaPdf) {
    yuklaPdf.addEventListener('click', function () {
      yuklaPdf.disabled = true;
      hujjatYasa().then(function (matn) {
        var oyna = window.open('', '_blank');
        if (!oyna) { alert('Brauzer yangi oynani blokladi. Ruxsat bering va qayta urinib ko\'ring.'); return; }
        oyna.document.open();
        oyna.document.write(matn);
        oyna.document.close();
        oyna.focus();
        setTimeout(function () { oyna.print(); }, 700);
      }).catch(function (e) {
        alert('PDF tayyorlashda xato: ' + e.message);
      }).finally(function () {
        yuklaPdf.disabled = false;
      });
    });
  }

  /* ---------------- start ---------------- */
  railChiz();
  xpYangila();
  router();
  progressYangila();
})();
