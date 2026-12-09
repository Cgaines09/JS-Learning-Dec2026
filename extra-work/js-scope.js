/* Developer: Chris Foderingham */

// Scopes within JavaScript

//Types of Scope

//1. Global Scope ***
//Global scope refers to variables that are accessible from anywhere in the code.
//Exmaple:

var globalVar = "I am global";
// beginning of a Block Function
function checkGlobalScope() {
    console.log(globalVar);   // accessible here
}
//End of a Block function
console.log(globalVar); // accessible here also  (outside of the block function)

//2. Block Scope ***
//Block scope refers to variables that are accessible only within the block (enclosed by {}) where they are defined. 
//This is typically used with **let** and **const**.
//Example:

{
    let blockVar = "I am block scoped";
    console.log(blockVar); // Accessible here
}
console.log(blockVar); // Not accessible here, will throw an error in the output.


//3. Function/Local Scope
//Function scope refers to variables that are accessible only within the function or block where they are defined.
//Example:

function checkLocalScope() {
    var localVar = "I am local";
    console.log(localVar); // Accessible here
}
console.log(localVar); // Not accessible here, will throw an error

/*
┌───────────────────────────────────────────────────────────┐
│ GLOBAL SCOPE (Accessible everywhere)                      │
│   const globalVar = "Everyone can see me";                │
│                                                           │
│   ┌───────────────────────────────────────────────────┐   │
│   │ FUNCTION SCOPE (Accessible only inside function)  │   │
│   │   function myFunc() {                             │   │
│   │     var funcVar = "Only inside myFunc";           │   │
│   │                                                   │   │
│   │     ┌─────────────────────────────────────────┐   │   │
│   │     │ BLOCK SCOPE (Accessible only inside {}) │   │   │
│   │     │   if (true) {                           │   │   │
│   │     │     let blockVar = "Only inside if";    │   │   │
│   │     │     const alsoBlock = "Me too";         │   │   │
│   │     │   }                                     │   │   │
│   │     └─────────────────────────────────────────┘   │   │
│   │   }                                               │   │
│   └───────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
*/