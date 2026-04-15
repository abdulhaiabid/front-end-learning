let arr = [2, 3, 4, 2, 2, 5, 6, 7, 8, 9];
let arr2 = "Hello World!";
let squareFunc = (n) => {
    console.log(n*n);
}

arr.forEach((el) => {
    squareFunc(el);
})

let count = arr2.split("l").length - 1;

console.log(count);

// for (let i = 0; i < (arr.length); ++i) {
//     console.log(arr[i] + ", ");
// }