// What is the output of the following code?

const user = {
    name: "Mayur",
    address: {
        city: "Surat"
    }
};

Object.freeze(user);

user.name = "John";
user.address.city = "Mumbai";

console.log(user.name);  // Mayur
console.log(user.address.city); // Mumbai