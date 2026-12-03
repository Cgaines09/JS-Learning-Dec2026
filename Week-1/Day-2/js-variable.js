/* 
Developer: Christian Gaines
(multi-line comment) 
*/
// This is a single line comment (Day-2 Variables)


/*  In JavaScript, variables are used to store data values. you can declare variables using var, let, or const.

let is used to declare variables that have a block scope. let can be reassigned within its block scope. An example of this would be:
*/

let myVariable = 10;       // this is a changeable variable, that I can insert different value as I code.
myVariable = 20; // This is allowed


//Explain why? // this is a changeable variable, that I can insert different value as I code.

/*
const is used to declare variables that have a block scope and cannot be reassigned.
const is preferred when you want to create a variable that should not be changed.
const can be reassigned only if it is an object or array, but the reference itself cannot be changed. 
An example of this would be
*/

const myArray = [1, 2, 3]; //An Array has Brackets *hint*
    //index: 0 1 2 .....
myArray.push(4); // This is allowed. ".push" allows you to insert a new value into the end of the array.
myArry = [5, 6, 7]; //This will throw an error .. but why?

//using const in a basic variable

const HRPlatoon = 23;

// A const declares a variable the same way as let, but it doesn't allow you to reassign it to another value.

/* 
var is used to declare variables that have a function scope or global scope if declared outside a function.
var is deprecated in modern JavaScript in favor of let and const.
The reason is that var can lead to unexpected behavior due to its fucntion/global scope.

An example of this would be:
*/

var myVar = 30;
myVar = 22; //This is allowed but why?

// Variable declaration examples:

var name = "John";
let age = 35;
const country = "USA";

function ageAccess() {
    Access = myVar - currentYear;
    console.log(ageAccess);
}
function nameVerify(){
    verification = name2(user.input) // user.input is only (0-5) use index as ID#
    console.log(nameVerify)
}