//STRINGS IN JAVASCRIPT
/*What is a string?
A string is any text put under singlequotes, doublequotes, or backticks
"" - these are doublequotes
'' - these are singlequotes
`` - these are backticks*/
let salutations = "Hey"; //this is a string
console.log(salutations);
let identification = 'Jonathan Leone Mutebi'; // string
console.log(identification);
let age = `I am 21 years old`; // same
console.log(age);
const pin = 1234;//not a sting. no quotes
console.log(pin);
let number = "123";// string coz of quotes.
console.log(number);
let name = "Murungi";

const string4 = new String("A String object"); //This a string object.
/*String primitives and String objects.
Note that JavaScript distinguishes between String objects 
and primitive string values. (The same is true of Boolean and Numbers.)

String literals (denoted by double or single quotes) and strings returned from String
 calls in a non-constructor context (that is, called without using the new keyword)
  are primitive strings. In contexts where a method is to be invoked on a primitive 
  string or a property lookup occurs, JavaScript will automatically wrap the string
   primitive and call the method or perform the property lookup on the wrapper object instead.
 */
const strPrim = "foo"; // A literal is a string primitive
const strPrim2 = String(1); // Coerced into the string primitive "1"
const strPrim3 = String(true); // Coerced into the string primitive "true"
const strObj = new String(strPrim); // String with new returns a string wrapper object.

console.log(typeof strPrim); // "string"
console.log(typeof strPrim2); // "string"
console.log(typeof strPrim3); // "string"
console.log(typeof strObj); // "object"

//Declaration of variables.
// We use (let) and (const)
//Const - Once a variable is declared as a constant, it cant be reassigned, forexample
const maxscore = 100;
console.log(maxscore);
/*maxscore=200;
console.log(maxscore);*/ //Gives an error.
//let - Once a variable is assigned, it can be reassigned for future use. forexample,
let score = 90;
console.log(score);
score = 80;
console.log(80);
//CONCATENATION or Joining text.
// We use the plus sign (+) to join strings.
// Using operator concat()
let str1 = "Hello, ";
let str2 = "World!";
let greetings = str1.concat(" ", str2);
console.log(greetings);
// Method two
// Using (+" "+) operator
let firstName = "Mwesigwa";
let lastName = "Joshua";
let fullName = firstName + " " + lastName;
console.log(fullName);
//Method three
// Using the (+=) operator.
let greeting = "How are you";
greeting += " Sabra";
console.log(greeting);
//Method four
// straight from the console.
let names = "Emma Omara";
console.log("My name is " + names + "!");

let text = "ABCDEFG";
console.log(text.length);
//Spaces count to. if there were to be space btn C and D. The new length would be 8 not 7
// We can also get the length straight from the console. eg
console.log("Ballerina".length);

//Quotes inside quotes.
/*If you want to put quotes in double quotes, make sure the quotes you use are different.
If you use double outsinde, use single inside.*/
let quote = "Life is 'too short' my people, take time to enjoy it."
console.log(quote);
/*But if you want double quotes in double quotes,
the try the back slash method*/

//Escape characters
//Backslash
//Backslash enables javascript to read special characters as a text in our atrings
//  \" - Enables you to include the quotes as a special character.
text = 'Jonah is a \"quiet\" person';
console.log(text);

//  \n - when you want part of your string on a new line.
let intro = 'Mutebi \nJonathan';
console.log(intro);

// 3rd person
//templates
/*Templates use backticks(``) instead of quotes("",'') and there superpower is the dollar
sign and curly brackets( ${} ). They can help you insert math variables directly 
inside your string. ``+${}=calculator inside your string. */
let price = 10;
let VAT = 0.25;
let total = `Total: ${price * (1 + VAT)}`;
console.log(total);
//They can also let you insert other declared variables directly into your string.
let carNumber = "UA 476GD"
let carDetails = `My car number plate is ${carNumber}.`;
console.log(carDetails);

// 4th person
//String Splitting and slicing
//Splitting
let fruits = "mangoes,apples,grapes";
console.log(fruits.split(','));
//Slicing
//In slicing, we are able to extract part of a string without altering the original string.
// Splicing deals with indices (index) which start from 0 onwards. The first letter of any word has the index 0.
// eg. JAVASCRIPT indices= 0123456789
let code = "JAVASCRIPT"
console.log(code.slice(0, 4));
let script = "JAV ASCRIPT"; // This shows that space is also given an index.
console.log(script.slice(0, 4));

//Conversion to upper or lower case.
let day = "mOnDay";
console.log(day.toUpperCase());
console.log(day.toLowerCase());

//trim- Removes spaces.
let lock = "hello !";
console.log(lock.trim(" "));

//.includes(name); checks if what your trying to add exists in the memory then includes it.
console.log("My name is Sabra".includes("name"));

//Replace
console.log("Shamillah".replace("h", "a"));




