const ismlar = ['Zilola', 'aziz', 'Malika', "O'ktam", 'zilola', 'Bobur', 'malika'];

const tozalandi = [...new Set(ismlar.map(i => i.trim()))];
const tartibli = tozalandi.sort((a, b) => a.localeCompare(b, 'uz'));

console.log('Jami:', ismlar.length, '| takrorsiz:', tartibli.length);
tartibli.forEach((ism, i) => console.log(String(i + 1).padStart(2) + '.', ism));
