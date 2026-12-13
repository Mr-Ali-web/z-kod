(function () {
  'use strict';

  var emailEl = document.getElementById('email');
  var kodEl = document.getElementById('kod');
  var kodTugma = document.getElementById('kodTugma');
  var kodMaydon = document.getElementById('kodMaydon');
  var tasdiqTugma = document.getElementById('tasdiqTugma');
  var xabar = document.getElementById('xabar');
  var forma = document.getElementById('profilForma');
  var holat = document.getElementById('profilHolat');
  var DARAJA_XP = 60;

  function ayt(matn, xato) {
    xabar.textContent = matn;
    xabar.className = 'profil-xabar' + (xato ? ' profil-xabar--xato' : '');
  }

  function mahalliy() {
    try { return JSON.parse(localStorage.getItem('zkod.v1')) || {}; } catch (e) { return {}; }
  }

  function korsat() {
    var s = window.ZKOD && window.ZKOD.sessiya();
    if (!s || !s.user) {
      forma.hidden = false;
      holat.hidden = true;
      return;
    }
    var h = mahalliy();
    document.getElementById('profilEmail').textContent = s.user.email || '—';
    document.getElementById('profilXp').textContent = h.xp || 0;
    document.getElementById('profilDaraja').textContent = Math.floor((h.xp || 0) / DARAJA_XP) + 1;
    document.getElementById('profilBoblar').textContent = Object.keys(h.tugatilgan || {}).length;
    forma.hidden = true;
    holat.hidden = false;
  }

  if (!window.ZKOD || !window.ZKOD.sozlangan()) {
    ayt('Baza hali ulanmagan. assets/baza-config.js fayliga Supabase manzili va anon kalitini yozing.', true);
    kodTugma.disabled = true;
    return;
  }

  kodTugma.addEventListener('click', function () {
    var email = (emailEl.value || '').trim();
    if (!email || email.indexOf('@') < 1) { ayt('To\'g\'ri email manzil yozing.', true); return; }
    kodTugma.disabled = true;
    ayt('Kod yuborilmoqda...');
    window.ZKOD.otp(email).then(function () {
      ayt('Kod yuborildi. Pochtangizni tekshiring.');
      kodMaydon.hidden = false;
      tasdiqTugma.hidden = false;
      kodEl.focus();
    }).catch(function (x) {
      ayt('Yuborilmadi: ' + x.message, true);
    }).finally(function () {
      kodTugma.disabled = false;
    });
  });

  tasdiqTugma.addEventListener('click', function () {
    var email = (emailEl.value || '').trim();
    var kod = (kodEl.value || '').trim();
    if (kod.length < 4) { ayt('Kodni to\'liq kiriting.', true); return; }
    tasdiqTugma.disabled = true;
    ayt('Tekshirilmoqda...');
    window.ZKOD.tasdiqla(email, kod).then(function () {
      ayt('Kirdingiz. Progress sinxronlanmoqda...');
      return window.ZKOD.yoz(mahalliy());
    }).then(function () {
      ayt('Tayyor.');
      korsat();
    }).catch(function (x) {
      ayt('Xato: ' + x.message, true);
    }).finally(function () {
      tasdiqTugma.disabled = false;
    });
  });

  document.getElementById('sinxronTugma').addEventListener('click', function () {
    var h = mahalliy();
    ayt('Sinxronlanmoqda...');
    window.ZKOD.yoz(h).then(function (ok) {
      ayt(ok ? 'Saqlandi.' : 'Saqlanmadi — qayta kiring.', !ok);
      korsat();
    });
  });

  document.getElementById('chiqishTugma').addEventListener('click', function () {
    window.ZKOD.chiqish();
    ayt('Chiqdingiz. Progress shu brauzerda qoladi.');
    kodMaydon.hidden = true;
    tasdiqTugma.hidden = true;
    korsat();
  });

  korsat();
})();
