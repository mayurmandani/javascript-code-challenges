// What is the output of the following code?

const numbers = [100, 20, 3, 40, 5];

console.log(numbers.sort()); // [ 100, 20, 3, 40, 5 ]

console.log(numbers.sort((a, b) => a - b)); // [ 3, 5, 20, 40, 100 ]