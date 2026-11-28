/*
function unique(arr) { 
    return arr.filter((element, index) => arr.indexOf(element) === index);
}
*/
function unique(arr) {
    const uniqueArr = [];
    for (const element of arr) {
        if (!uniqueArr.includes(element)) {
            uniqueArr.push(element);
        }
    }
    return uniqueArr;
}

const result1 = unique([2, 1, 1, 3, 2]);
console.log(result1);
// Result: [2, 1, 3]

const result2 = unique(['top', 'bottom', 'top', 'left']);
console.log(result2);
// Result: ['top', 'bottom', 'left']