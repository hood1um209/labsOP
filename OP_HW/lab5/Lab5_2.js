function array() {
    const data = [];

    function get(index) {
        return data[index];
    }
    get.push = function (value) {
        return data.push(value);
    };

    get.pop = function () {
        return data.pop();
    };

    return get;
}

const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); // Выводит: first
console.log(arr(1)); // Выводит: second
console.log(arr(2)); // Выводит: third

console.log(arr.pop()); // Выводит: third
console.log(arr.pop()); // Выводит: second
console.log(arr.pop()); // Выводит: first

console.log(arr.pop()); // Выводит: undefined