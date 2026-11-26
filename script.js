// Given code: leave these lines in place. You use them in exercise 6.
function show(id, text) {
    document.getElementById(id).textContent = text;
}
const name = "Sam";
let age = 18;
const city = "Eindhoven";
console.log(name);
console.log(age);
age = 19;
console.log(age);
//name = "Alex";

console.log("5" + 3);
console.log("5" - 3);
console.log(Number("5") + 3);


const basePrice = 12;
let isStudent = true;
let price;
if (isStudent) {
    price = basePrice - 4;
} else {
    price = basePrice;
}
console.log("You pay: €" + price);
console.log(typeof isStudent)
show("title", `Profile card of ${name}`);
show("line1", `the age for example Age: 19;` );
show("line2", `the city` );
show("line3",`Status: student or Status: not a student, depending on isStudent (use if and else);` );
show("line4",`the ticket price, for example Ticket price: €8`);