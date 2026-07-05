/*this is my first javascript comment.
(`) This is called in back tick. Using it in your strings makes your work programable.
"Refer to line 19"
*/

console.log(1 + 1);
//console.log("My name is Leone");

/* We have Primitive Datatypes- Fundamental dataTypes
numbers, strings, bullions, null, and undefined. Primitive datatypes take in only one variable.
and 
None Primitive Datatypes
Objects, Arrays and Functions.
Dissect projects into dataTypes 
*/

//Srings
let name = "Leone";//This is a variable that holds a string.
let age = 21;
console.log('My name is Leone');
console.log(`My name is ${name}. I am ${15 + 6}years old`);

//Numbers
let num1 = 5;
let num2 = 10;
let sum = num1 + num2;
console.log(sum);
const PI = Math.PI;
console.log(PI);
let randomNumber = Math.random();
console.log(randomNumber);

//Bullions
/*Eveything behind your work is Bullions
Instead of 1 and 0, we use true or false */
let serviceCompleted = true;
let paymentMade = false;
let technicianAvailabe = true;
let isLoggedIn = false;
let isLightOn = true;

let trueValue1 = 4 > 3;
console.log(trueValue1);
let trueValue2 = 3 < 4;
console.log(trueValue2);

//Undefined
let height;
console.log(height);

//Null
//Null is used when no data has been assigned or data is intentionally not assigned.
let serviceBay = null;

//Non-Primitive Datatypes
//Objects.
let customerProfile = {
    name: "Jonathan",
    years: 22,
    isMarried: false,
    phoneNumber: "0772345687",
    carNumber: "UA 236D"
}

let technician = {
    id: 1,
    name: Mary,

}

// (), {}, []
let customer = {}; // this is an empty object.
let customers = []; //This is an array. They ALWAYS have to be in PLURAL.
let addCustomer = function () {

}
function calculateBill() {

}
// Line 74(let addCustomer= function()) and line 77 (function calculateBill()) do the same thing. You always jhus have to pick whats easier easier for you.
