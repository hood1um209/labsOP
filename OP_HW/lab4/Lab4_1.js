function sumFor(...args) {
  let total = 0;
  for (let i = 0; i < args.length; i++) {
    total += args[i];
  }
  return total;
}

const a = sumFor(1, 2, 3);
const b = sumFor(0);
const c = sumFor();
const d = sumFor(1, -1, 1);
const e = sumFor(10, -1, -1, -1);

console.log(a); //  6
console.log(b); //  0
console.log(c); //  0
console.log(d); //  1
console.log(e); //  7