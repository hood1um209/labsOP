'use strict'

function pipe(...fns)  {
  if (!fns.every(fn => typeof fn === 'function')) {
    throw new TypeError('pipe: all arguments must be functions');
  }
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

console.log(pipe(inc, twice, cube)(5)); // 1728
console.log(pipe(inc, inc)(7));         // 9

pipe(inc, 7, cube); // TypeError: