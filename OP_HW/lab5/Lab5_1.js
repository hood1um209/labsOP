'use strict';

function seq(...fns) {
  function next(arg) {
    if (typeof arg === 'number') {
      return fns.reduceRight((value, fn) => fn(value), arg);
    }
    return seq(...fns, arg);
  }
  return next;
}

console.log(seq(x => x + 7)(x => x * 2)(5));                         // 17
console.log(seq(x => x * 2)(x => x + 7)(5));                         // 24
console.log(seq(x => x + 1)(x => x * 2)(x => x / 3)(x => x - 4)(7)); // 3