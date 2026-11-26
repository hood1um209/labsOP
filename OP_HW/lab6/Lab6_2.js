'use strict';

const compose = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('compose: all arguments must be functions');
    }
  }

  const handlers = [];

  const f = (x) => {
    try {
      return fns.reduceRight((acc, fn) => fn(acc), x);
    } catch (error) {
      for (const handler of handlers) {
        try { handler(error); } catch { }
      }
      return undefined;
    }
  };

  f.on = (event, handler) => {
    if (event === 'error') {
      if (typeof handler !== 'function') {
        throw new TypeError("compose: on('error') requires a function");
      }
      handlers.push(handler);
    }
    return f;
  };

  return f;
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;
const fail = () => { throw new Error('Boom!'); };

const f = compose(cube, twice, inc);
console.log(f(5)); // 1728

const g = compose(cube, fail, inc);
g.on('error', (e) => console.log('Caught:', e.message));

console.log(g(5));