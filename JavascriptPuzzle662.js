// What is the output of the following code?

const a = 0;
const b = null;
const c = "";

console.log(a || 10);  // 10
console.log(a ?? 10);  // 0

console.log(b || 20);  // 20
console.log(b ?? 20);  // 20

console.log(c || "Default");  // Default
console.log(c ?? "Default");  // 