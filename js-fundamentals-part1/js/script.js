// User profile variables

let fullName = "Krystal Joe";           //String
let age = 24;
let isEmployed = true;
let height = 1.65;
let hobbies = ["Singing", "Skating", "Coding"];
let favouriteFood = null;
let favouriteColour = "Black";


//typeof 

console.log(typeof fullName);               // string
console.log(typeof age);                   // number
console.log(typeof isEmployed);           // boolean
console.log(typeof height);              // number
console.log(typeof hobbies);            // object (arrays are a type of object in JavaScript) 
console.log(typeof favouriteFood);     // object (null is considered an object in JavaScript)
console.log(typeof favouriteColour);  

// Type coercion examples so type coercion has to do with converting one data type to another 
let result1 = "5" + 2;
console.log(result1);         // for + converts 2 to a string so it becomes 52, here 

let result2 = "5" - 2;
console.log(result2);    // for - converts 5 to a number and gives 3

let result = true + 1;
console.log(result);         // in JS true is 1 and false is 0 so 1+1=2

console.log(5 == "5");


// Create Template literals
let profileMessage = `My name is ${fullName}, I am ${age} years old.
It is ${isEmployed} that I am employed.
I do not have a favourite food.
My favorite color is Black.`

console.log(profileMessage);