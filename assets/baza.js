/* Supabase auth (email kod) va progress sinxroni.
   Tashqi kutubxona yo'q: faqat fetch. Kalitlar assets/baza-config.js da. */
(function () {
  'use strict';

  var K = window.ZKOD_BAZA || null;
  var KALIT = 'zkod.sessiya';
  var SESS_UID = 'zkod.v1';

  function sozlangan() {
    return !!(K && K.url && K.kalit);
  }

  function asos(yol) {
    return K.url.replace(/\/+$/, '') + yol;
  }

  function sessiya() {
    try { return JSON.parse(localStorage.getItem(KALIT)) || null; } catch (e) { return null; }
  }

  function sessiyaSaqla(s) {
    try {
      if (s) localStorage.setItem(KALIT, JSON.stringify(s));
      else localStorage.removeItem(KALIT);
    } catch (e) {}
  }

  function mahalliy() {
    try { return JSON.parse(localStorage.getItem(SESS_UID)) || {}; } catch (e) { return {}; }
  }

  function mahalliySaqla(h) {
    try { localStorage.setItem(SESS_UID, JSON.stringify(h)); } catch (e) {}
  }

  async function otp(email) {
    if (!sozlangan()) throw new Error('Baza sozlanmagan');
    var javob = await fetch(asos('/auth/v1/otp'), {
      method: 'POST',
      headers: { 'apikey': K.kalit, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, create_user: true })
    });
    if (!javob.ok) {
      var matn = await javob.text();
      throw new Error(matn.slice(0, 300) || 'Kod yuborilmadi');
    }
    return true;
  }

  async function tasdiqla(email, kod) {
    if (!sozlangan()) throw new Error('Baza sozlanmagan');
    var javob = await fetch(asos('/auth/v1/verify'), {
      method: 'POST',
      headers: { 'apikey': K.kalit, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'email', email: email, token: kod })
    });
    var malumot = await javob.json().catch(function () { return {}; });
    if (!javob.ok) throw new Error(malumot.error_description || malumot.msg || 'Kod xato');
    sessiyaSaqla(malumot);
    return malumot;
  }

  async function yangila() {
    var s = sessiya();
    if (!s || !s.refresh_token) return null;
    var javob = await fetch(asos('/auth/v1/token?grant_type=refresh_token'), {
      method: 'POST',
      headers: { 'apikey': K.kalit, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    });
    if (!javob.ok) { sessiyaSaqla(null); return null; }
    var malumot = await javob.json();
    sessiyaSaqla(malumot);
    return malumot;
  }

  function sarlavhalar(token) {
    return {
      'apikey': K.kalit,
      'Authorization': 'Bearer ' + token,
      'Content-Type': 'application/json'
    };
  }

  async function ol() {
    var s = sessiya();
    if (!s || !s.access_token) return null;
    var uid = s.user && s.user.id;
    var javob = await fetch(
      asos('/rest/v1/progress?select=xp,tugatilgan,test&user_id=eq.' + encodeURIComponent(uid)),
      { headers: sarlavhalar(s.access_token) }
    );
    if (javob.status === 401) {
      var yangi = await yangila();
      if (!yangi) return null;
      return ol();
    }
    if (!javob.ok) return null;
    var qatorlar = await javob.json();
    return qatorlar && qatorlar[0] ? qatorlar[0] : null;
  }

  async function yoz(h) {
    var s = sessiya();
    if (!s || !s.access_token) return false;
    var uid = s.user && s.user.id;
    var javob = await fetch(asos('/rest/v1/progress?on_conflict=user_id'), {
      method: 'POST',
      headers: Object.assign(sarlavhalar(s.access_token), {
        'Prefer': 'resolution=merge-duplicates,return=minimal'
      }),
      body: JSON.stringify([{
        user_id: uid,
        xp: h.xp || 0,
        tugatilgan: h.tugatilgan || {},
        test: h.test || {},
        yangilangan: new Date().toISOString()
      }])
    });
    if (javob.status === 401) { await yangila(); return false; }
    return javob.ok;
  }

  var kutish = null;
  function sinxronYubor(h) {
    if (!sozlangan() || !sessiya()) return;
    clearTimeout(kutish);
    kutish = setTimeout(function () { yoz(h).catch(function () {}); }, 1500);
  }

  function birlashtir(masofadagi) {
    var h = mahalliy();
    var ozgardi = false;
    if ((masofadagi.xp || 0) > (h.xp || 0)) { h.xp = masofadagi.xp; ozgardi = true; }
    ['tugatilgan', 'test'].forEach(function (kalit) {
      var manba = masofadagi[kalit] || {};
      h[kalit] = h[kalit] || {};
      Object.keys(manba).forEach(function (k) {
        if (h[kalit][k] === undefined) { h[kalit][k] = manba[k]; ozgardi = true; }
      });
    });
    if (ozgardi) mahalliySaqla(h);
    return ozgardi;
  }

  async function boshla() {
    if (!sozlangan() || !sessiya()) return;
    if (sessionStorage.getItem('zkod.sin') === '1') return;
    sessionStorage.setItem('zkod.sin', '1');
    try {
      var uzoq = await ol();
      if (uzoq && birlashtir(uzoq)) location.reload();
    } catch (e) {}
  }

  window.ZKOD = {
    sozlangan: sozlangan,
    sessiya: sessiya,
    otp: otp,
    tasdiqla: tasdiqla,
    chiqish: function () { sessiyaSaqla(null); sessionStorage.removeItem('zkod.sin'); },
    ol: ol,
    yoz: yoz,
    sinxronYubor: sinxronYubor,
    boshla: boshla
  };

  if (sozlangan() && sessiya()) {
    if (document.readyState === 'complete') { boshla(); }
    else window.addEventListener('load', boshla);
  }
})();
