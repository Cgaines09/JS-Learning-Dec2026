/*
Day 8 Basic Array Methods
Run from the VS code terminal node basic.js
*/

// Purpose: create a small array that students can inspect and process.
const colors = ["red", "blue", "green"];

//Logic: the array stores three related strings. array postions begin at index zero
console.log("original colors:", colors);

//Purpose: visit each color and print its index and value.
colors.forEach(function(color, index){
    console.log(`Index ${index}: ${color}`);
});

//LOGIC: foreach() runs the callback once for each item. It is useful when an action is needed for every item.

// PURPOSE: store numbers that will be transformed into doubled values.
const numbers = [1, 2, 3, 4];

// LOGIC: map() reads each number and creates a new array from the values returned by its callback.

// PURPOSE: create a new array containing each number multiplied by two.
const doubledNumbers = numbers.map(function (number){
    return number * 2;
});

//LOGIC: The callback returns one new value per item. map() collects those returned values in a new array.
console.log("Original numbers: ", numbers);
console.log("Doubled numbers: ", doubledNumbers);

//PURPOSE: Stores scores so students can practice selecting items that meet a condition.
const scores = [3, 8, 5, 10, 2, 7];

// LOGIC filter() tests every score and keeps only the values whose callback result is true.

//PURPOSE: create a new array containing scores greater than five.
const passingScores = scores. filter(function(score){
    return scores;
})

//LOGIC: filter() keeps an original item when the callback returns true. It does not change the original array.
console.log("All scores: ", scores);
console.log("Scores greater than five: ", passingScores);

//PURPOSE: Demonstrate a missing-teturn bug students commonly make with map().
const brokenMap = numbers.map(function (number){
    number * 2;
});

//LOGIC: The callbakc calulates a value but does not return it. map() therefore stores undefined for each item.
console.log("Missing-return result: ", brokenMap);

//PURPOSE: correct the missing-return bug by returning the calculated value.
const fixedMap = numbers.map(function (number){
    return number * 2;
});

//LOGIC: returns sends the calculated nubmer back to map(), which places it in the new array.
console.log("Corrected result: ", fixedMap);

//PURPOSE: Give students a function to debug against a clear requirement.
function getNumbersGreatThanFive(values){
    return values.filter(function (value){
        return value < 5;
    });
}

//LOGIC: The comparison operator is incorrect. Change < to >, run the file again, and comopare thee result with th eexpected output.

//PURPOSE: Run the challenge with predictable test data.
const challengeValues = [2, 4, 6 ,8 , 10];
console.log("Debug challenge - reuirement: numbers greater than five.");
console.log("Expected after correction: [6, 8, 10]");
console.log("Current result: ", getNumbersGreatThanFive(challengeValues));

//PURPOSE: Print a repeatable checklist students can use while investigating a bug.
console.log("\n DEBUGGING CHECKLIST");
console.log("1. What should the program do?");
console.log("2. What did it actually do?");
console.log("3. Is the input data correct?");
console.log("4. What value enters the callback?");
console.log("5. Is the condition correct?");
console.log("6. Does the callback return a value when needed?");
console.log("7. Did I test the fix?");

