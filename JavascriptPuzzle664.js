// What is the output of the following code?

const values = [
    NaN,
    NaN,
    1,
    1,
    0,
    -0
];

const result = [...new Set(values)];

console.log(result);  // [ NaN, 1, 0 ]