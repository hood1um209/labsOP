function sumReduce(...args) {
  return args.reduce((acc, n) => acc + n, 0);
}

const a = sumReduce(1, 2, 3);
const b = sumReduce(0);
const c = sumReduce();
const d = sumReduce(1, -1, 1);
const e = sumReduce(10, -1, -1, -1);

console.log(a); //  6
console.log(b); //  0
console.log(c); //  0
console.log(d); //  1
console.log(e); //  7