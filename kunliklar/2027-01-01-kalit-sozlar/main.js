const STOP = new Set(['va', 'bu', 'bilan', 'uchun', 'bir', 'ham', 'da', 'ni', 'the', 'a', 'of', 'in']);

const matn = 'Kod yozish bilan kod o\'qish farq qiladi. Yaxshi kod bilan jamoa tezroq ishlaydi.';

const sozlar = matn.toLowerCase().replace(/[^a-z\s']/g, ' ').split(/\s+/);
const hisob = new Map();
for (const soz of sozlar) {
  if (!soz || STOP.has(soz) || soz.length < 3) continue;
  hisob.set(soz, (hisob.get(soz) || 0) + 1);
}

const top = [...hisob].sort((a, b) => b[1] - a[1]).slice(0, 5);
console.log('Kalit so\'zlar:');
for (const [soz, soni] of top) console.log('  ' + soz + ' — ' + soni);
