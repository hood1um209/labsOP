function sumWhile(...args) {
  let total = 0;
  let i = 0;
  while (i < args.length) {
    total += args[i];
    i++;
  }
  return total;
}

const a = sumWhile(1, 2, 3);
const b = sumWhile(0);
const c = sumWhile();
const d = sumWhile(1, -1, 1);
const e = sumWhile(10, -1, -1, -1);

console.log(a); //  6
console.log(b); //  0
console.log(c); //  0
console.log(d); //  1
console.log(e); //  7