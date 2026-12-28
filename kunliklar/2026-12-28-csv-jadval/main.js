const csv = [
  'ism,ball,viloyat',
  'Ali,87,Toshkent',
  'Malika,94,Samarqand',
  "O'ktam,71,Buxoro",
].join('\n');

const qatorlar = csv.trim().split('\n').map(q => q.split(','));
const kenglik = qatorlar[0].map((_, c) => Math.max(...qatorlar.map(q => q[c].length)));

for (const q of qatorlar) {
  console.log(q.map((katak, c) => katak.padEnd(kenglik[c])).join(' | '));
}
