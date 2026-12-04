// What is the output of the following code?

const map = new Map();

const obj1 = { id: 1 };
const obj2 = { id: 1 };

map.set(obj1, "First");
map.set(obj2, "Second");

console.log(map.size);   // 2
console.log(map.get(obj1));  // First
console.log(map.get({ id: 1 })); // undefined