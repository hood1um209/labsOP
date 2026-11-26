function sumForOf(...args) {
  let total = 0;
  for (const num of args) {
    total += num;
  }
  return total;
}

const a = sumForOf(1, 2, 3);
const b = sumForOf(0);
const c = sumForOf();
const d = sumForOf(1, -1, 1);
const e = sumForOf(10, -1, -1, -1);

console.log(a); //  6
console.log(b); //  0
console.log(c); //  0
console.log(d); //  1
console.log(e); //  7