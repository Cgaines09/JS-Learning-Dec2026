/* Developer: Chris Foderingham
Concepts:
          if statements
          else-if statements

--- Conditions ---
Return either true or false

~ Comparison Operators ~

===   Strict Equal        Returns true if value AND type are identical
!==   Strict Not Equal    Returns true if value OR type are different
==    Loose Equal         Converts type before comparing
!=    Loose Not Equal     Converts type before checking if values differ
>     Greater Than        true if left is larger than right
<     Less Than           true if left is smaller than right
>=    Greater or Equal    true if left is larger or equal        
<=    Less or Equal       true if left is smaller or equal
! means NOT (ALWAYS has this meaning, never will change
!=  Not equal             true if left is not the same as right

*/
//Data Type is referring to: interger, string, boolean, etc..
{
  5 > 3 // true
  10 < 5 // false
  5 == "5" // true - Loose Equal will convert string "5" to an integer before comparing
  5 === "5" // false - With Strict Equal, since the data types are different, they are not equal
}
/*
--- "If" Statements ---
Basic Syntax:
if (condition) {
  code here runs if true
}
*/
{
  // Example
  let age = 20
  if (age > 18) {
    console.log("Adult")
  } 

  age = 12
  if (age > 18) {
    console.log("Adult");
  }
}


/* 

--- Adding Else to If Statements ---

if (condition) {
  code that is run if condition = true
} else {
  code that is run if condition != true  
}

--- Else If ---

if (condition 1) {
  code that is run if first condition is true
} else if (condition 2) {
  code that is run if preceding condition is false but this condition is true
} else {
  code that is run if no previous condition is true
}

NOTE: If statements do not require an else condition if there is no intent for something to happen 
      if the condition for the statement is not met

      truthy = anything that has value: 1, " ", true, {name: "Joe"}, [1,], []
      falsy = seven in total: null, false, 0, "", undefined, NaN, 0n
*/

{
  // If Else Example
  let isDarkMode = true
// if (condition = true)  {do this}
  if (isDarkMode) {
    console.log("Dark mode on")
  } else {
    console.log("Light mode on")
  }

  // Else If Example
  let score = 80

  if (score >= 90) {
    console.log("A")
  } else if (score >= 80) {
    console.log("B")
  } else if (score >= 70) {
    console.log("C")
  } else {
    console.log("Keep practicing.")
  }
}


// Switch Statements
{
  let fruit = 'orange'

  switch(fruit) {
    case 'apple':
      console.log('Apple')
      break

    case 'orange':
      console.log('Orange')
      break

    case 'banana':
      console.log('Banana')
      break

    default:
      console.log('Not a fruit')
      break
  }

  
}

function myfunc(a, b){
   return a+b;
  }
  console.log(myfunc(1,2));

// Instructions:
// 1. Declare a variable `password` and assign it a string (e.g., "12345").
// 2. Use an `if` statement to check if the password is "secure123".
// 3. If the password matches, print "Access granted."
// 4. If the password doesn't match, print "Access denied."

// Example Output:
// If password = "secure123": "Access granted."
// If password = "12345": "Access denied."

let password = "12345";

function PassCheck(password1){
if (password1 === "secure123"){
    console.log("Access granted");
}
else{
    console.log("Access denied");
}}

PassCheck(password);

// // Fill in the blanks with either a truthy or falsy value
let value1 = false; // Should evaluate to false 
let value2 = 0; // Should evaluate to true
 if (value1) {
     console.log("Value1 is truthy");
 } else if (value2) {
     console.log("Value2 is truthy");
 } else {
	console.log("Neither value1 or value2 have a true value")	
}

 //replace the _ with the correct comparison operator to get the
//desired result
let x = 10;
let y = 5;

console.log(x > y);   // true
console.log(x == 10); // true
console.log(x < y);  // false
console.log(x <= 10); // true
console.log(x >= y);  // true
console.log(x > 5); // true