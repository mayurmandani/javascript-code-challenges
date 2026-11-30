// What is the output of the following code?

const original = {
    name: "Mayur",
    details: {
        city: "Surat"
    }
};

const copy = { ...original };

copy.name = "John";
copy.details.city = "Mumbai";

console.log(original.name);  // Mayur
console.log(original.details.city);  // Mumbai