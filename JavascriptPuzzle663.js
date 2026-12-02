// What is the output of the following code?

const user = {
    profile: {
        name: "Mayur"
    }
};

console.log(user.profile?.name); // Mayur
console.log(user.address?.city); // undefined
console.log(user.address?.city ?? "Unknown");  // Unknown