const NAMUNA = /^[a-z0-9._-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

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
