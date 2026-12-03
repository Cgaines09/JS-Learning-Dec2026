/* Developer: Christian Gaines */

// Scopes within JavaScript

//Types of Scope

//1. Global Scope ***
//Global scope refers to vaiables that are accessible from anywhere in the code.
// Example:

var globalVar = "I am global";
//beginning of a Blcok Function
function checkGlobalScope(){
    console.log(globalVar); // accessible here
}

console.log(globalVar); // accessible here also (outside the block function)

//2. Block Scope ***
//Block scope refers to variables that are accessible only within the block (encloed by {}) where they are defined.
//This is typically used with **let** and **const**.
// Example:

{
    let blockVar = "I am block scoped";
    console.log(blockVar); // accessible here
}

console.log(blockVar); // not accessible here (outside the block) - This will throw an error in the output

//3. Function Scope ***
//Function scope refers to variables that are accessible only within the function where they are defined.
// Example:

function checkLocalScope(){
    var localVar = "I am local";
    console.log(localVar); // accessible here
}

console.log(localVar); // not accessible here (outside the function) - This will throw an error in the output
