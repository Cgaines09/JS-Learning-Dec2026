//Developer: Christian Gaines
// Function of JavaScript
/*
The normal way to define a function in JavaScript is by using the function keyword followed by the function name and parentheses ().
The code block inside the curly braces {} contains the statements that define the function's behavior. Parentheses () are used to enclose the arguments when calling a function. 
If a function does not require any arguments, you still need to include the parentheses when calling it. 
To call a function, you simply use the function name followed by parentheses (). If the function requires arguments, you pass them inside the parentheses.
*/
//Example of Function (simple)

function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("Christian"); // Output: Hello, Christian!

function currency(money){

    console.log("$" + money + " USD "); //library for Symbol and USD abbreviation are location js-function.js line 65(function currency(Fetch));
}
currency(3.99);

/*
Functions can take parameters and return values.
Parameters are inputs to the function, and the return value is the output of the function.
*/

//Example of Parameters and Return values

function add(a,b){
    return a + b;   // When you're using a return statement, you need to use console.log (*call function inside*)
}

function fullName(first, last){
    return first + " " + last;
}

console.log(add(7,8));

console.log(fullName("Buddy" , "Smith"));

function section(name){
    console.log("Good Morning, " + name + "!");
}

section("Bravo");

/* Difference between Parameters and Arugments are the location in which it's used. 

Parameters are used in the creation of the function itself i.e. function person(name) {}. // name being the parameter

Arugments are used when the function is being called and requires the user to unput a value for the parameters (see next line)
i.e console.log(person("John")); & person("John");  // Which "John" would be the arugment and use
*/

function person(name){
    console.log("Good Morning, " + name);

    // or

    return "Good Morning " + name;
}
/*
Arugments are used when the function is being called and requires the user to unput a value for the parameters (see next line)
i.e consol.log(person("John")); & person("John");  // Which "John" would be the arugment and used to plug into the parameter inside the function.
*/


//example

console.log(person("Buddy")); // The arugment is considered the word "Buddy" in both examples.
// console .log outside of a function, calls for the function to be printed inside the console / Output when there is a return value.
//or
person("Buddy");
// Use just the function will call the function that has a console.log inside of it, if you want to print it.

// using a fucntion then adding it to anoth function without having to print it , (Console.log in any matter for the first function)
//PEMDAS: 23** 2 + 16 -2 =? 

function pemdas(a, b, c, d){
    function exp(a, b){
        return a ** b;
    }
    function add(c){
        return exp(a,b) + c;
    }
    function sub(d){
        return add(c) - d;
    }
    console.log(sub(d));  // console.log will also
    return sub(d);
}

//pemdas(23, 2, 16, 2);

function check(){
    console.log(pemdas(23, 2, 16, 2));
}
check();


// function expression      use of operators to perform equations

// function expression creates a function and stores it in a variable
const multiply = function(a,b){
    return a * b;
}

console.log(multiply(2,3));

//Arrow function

// A arrow function is a shorter way to write a function expression

const divide = (b, d) => {
    return a / b
}

/*
As a quick comparison,

const multiply = function (a, b) { ... }

and 

const multipy = (a,b) => { ... } both store a function in a variable.

*/