// What is the output of the following code?

const numbers = [10, 20, 30];

const result = numbers.reduce((acc, value) => {
    return acc + value;
});

console.log(result);  // 60