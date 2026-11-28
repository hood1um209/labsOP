function removeElements(arr, ...elements) {
    for (const element of elements) {
        const index = arr.indexOf(element);
        if (index !== -1) {
            arr.splice(index, 1);
        }
    }
}
const array1 = [1, 2, 3, 4, 5, 6, 7];
removeElements(array1, 5, 1, 6);
console.log(array1);
// Result: [2, 3, 4, 7]

const array2 = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElements(array2, 'Lima', 'Berlin', 'Kiev');
console.log(array2);
// Result: ['Beijing', 'Saratov']