const { randomInt } = require('crypto');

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
