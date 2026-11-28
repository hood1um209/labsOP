function contract(fn, ...types) {
    return function(...args) {
        if (args.length !== types.length) {
            throw new Error(`Expected ${types.length} arguments, but got ${args.length}`);
        }
        for (let i = 0; i < args.length; i++) {
            if (typeof args[i] !== types[i].name.toLowerCase()) {
                throw new Error(`Argument ${i + 1} should be of type ${types[i].name}`);
            }
        }
        const result = fn(...args);
        if (typeof result !== types[types.length - 1].name.toLowerCase()) {
            throw new Error(`Return value should be of type ${types[types.length - 1].name}`);
        }
        return result;
    };
}


const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1); // Output: 5

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2); // Output: Hello world!      
