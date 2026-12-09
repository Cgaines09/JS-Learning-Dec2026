//Christian Gaines

// Arrays

/*Definition: What is an array?
An array is a data structure that can hold a fixed number of values of a single type.
It is a collection of elements, each identified by an indx or key.
Arrays are used to store multiple values in a single variable, making it earier to manage and manipulate data.
In most programming Languages, arrays are zero-indexed, meaning the first element is accessed with an index of 0.
*/

/*
Why arrays are useful? Arrays are useful for several reason:

    1. Efficient storage: arrays allow to store multiple values of the same type in a single variable, making it earier to manage and organize data.

    2. Fast Access: Elemetns in an array can be accessed directly using their index, which makes retrieving specific values very fast.

    3 Simplified Manipulation: Arrays provide builit-in methods for adding, removing, and modifying elements, making it easier to manipulate data.

    4. meory efficiency: Arrays use a contiguous block of memory, which can be more efficinet than other data structues for certain operations.
*/

let colors = ["red", "blue", "green", 12, true, {}];
//              0,      1,      2,     3,   4,   5,
{

const personnelInfo = [
    "Name", //String
    "Date of Birth", // Date(integer)
    "Serial Number", // integer
    "last 4", // integer
    "Unit Assigned", //String
    "Active-duty", // (True)
    "BAH" //False
]

console.log(personnelInfo);

personnelInfo.push("Rank");

console.log(personnelInfo);



  // Without arrays
  let color1 = "red";
  let color2 = "blue";
  let color3 = "green";
  // This is very inefficient and would create unnecessary clutter in code

  // Arrays use index numbers for each item contained within it
  // Indexes start at 0 
  console.log(colors[0])
  console.log(colors[1])
  console.log(colors[2])


  console.log(colors[0][1])
  console.log(colors[1][3])
  console.log(colors[2][2])
}

// Loop
{
  // Reapeats code automatically
  // Instead of using:
  console.log(colors[0]);
  console.log(colors[1]);
  console.log(colors[2]);

console.log(colors.length);
console.log(colors[1].length);
console.log(colors[1][2].length);

  // We use a loop to itereate over the array
  for (let i = 0; i < 3; i++) { //(initialization; condition; increment)
    console.log(i) // Demonstration of simple counting
    console.log(colors[i]) // Demonstration of simple iterating through the array
  }
}

// Increment and Decrement Operators
//  ++        1      --
// Loops
// while
// do...while
// for (general use)
// for...of (looping the iterables [arrays, strings, objects])
// for...in (loops through object keys)