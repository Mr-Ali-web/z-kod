const JAMI = 40;

function korsat(qadam) {
  const toldi = Math.round((qadam / JAMI) * 24);
  const chiziq = '#'.repeat(toldi) + '.'.repeat(24 - toldi);
  process.stdout.write('\r[' + chiziq + '] ' + Math.round((qadam / JAMI) * 100) + '%');
}

for (let i = 0; i <= JAMI; i++) korsat(i);
process.stdout.write('\n Tayyor.\n');
