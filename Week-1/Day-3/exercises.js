// 1) Write a function sayHello that logs "Hello, world!" to the console. Call it.
function sayHello(){
  console.log("Hello, world!");
}
sayHello();


// 2) Write a function greet(name) that takes one parameter and logs "Hello, <name>!".
function greet(name){
  console.log(name);
}
greet("Christian");

// 3) Write a function add(a, b) that returns the sum of two numbers.
//    Call it with arguments 5 and 7, and log the result.
function add(a, b){
  console.log(a + b);
}

add(5, 7);

// 4) Write a function square(num) that returns the square of a number.
//    Test it with 4 and log the result.
function square(num){
  let sqroot = Math.sqrt(num);
  return sqroot; 
}
console.log(square(4));


// 5) Write a function getLength(arr) that takes an array and returns its length.
{
  //            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
function getLength(arr){
  console.log(arr.length);
}


  let users = [
    "Betty",
    "Dave",
    "Clarence",
    "Lucile",
    "Robert"
  ]

  let numbers = [
    8,
    9,
    10,
    11,
    13,
    20,
  ]; 
  // Length of this array is 8. Due to index starting at 0, last item is 7. Therefore, last item will always be 1 less than entire length of array.
  let state = "North Dakota";

  getLength(users);
  getLength(numbers);
  getLength(state);
}

// 6) Write a function getFullName(firstName, lastName) that returns a full name string.
//    Example: getFullName("Alice", "Smith") → "Alice Smith"

function getFullName(firstName, lastName){
  let fullname = (firstName + " " + lastName);
  console.log(fullname);
  return fullname;
}

getFullName("Alice", "Smith");

// 7) Write a function multiply(x, y, z) that multiplies three numbers and returns the product.
function multiply(x, y, z){
  let product = (x * y * z);
  console.log(product);
  return product;
}

multiply(5, 5, 6);

// 8) Fix the code:

function showMessage(msg){

   console.log(msg);

  }

  showMessage("Hello there");


// 9) Write a function statement called favoriteColor that
//      accepts one parameter (color) and logs "My favorite color is X".
function favoriteColor(color){
  let myColor = color;
  console.log(myColor);
  return myColor;
}

favoriteColor("X");


// 10) Create a function called double that accepts a number and
//      returns that number multiplied by 2. Save the result to a variable and log it.
function double(number){
  let product = (number * 2);
  console.log(product);
  return product;
}

double(3);
