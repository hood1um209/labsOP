function sumDoWhile(...args) {
  let total = 0;
  let i = 0;
  if (args.length > 0) {
    do {
      total += args[i];
      i++;
    } while (i < args.length);
  }
  return total;
}
const a = sumDoWhile(1, 2, 3);
const b = sumDoWhile(0);
const c = sumDoWhile();
const d = sumDoWhile(1, -1, 1);
const e = sumDoWhile(10, -1, -1, -1);

console.log(a); //  6
console.log(b); //  0
console.log(c); //  0
console.log(d); //  1
console.log(e); //  7