// Screennario: A developer is trying to print the value of num3, but the console displays an error
// Developer: Christian Gaines

//troube the code:

let num1 = 10;      //Battalion/global level
let num2 = 20;
let num3 = 30;
    {
   //Company level
    console.log(num1);
    console.log(num2); // This will print 30, as num3 is accessible within this block
    }

console.log(num3);

/*
Why does console.log(num3) produce an error?

Why can num1 and num2 be accessed inside the curly-braces?

How would you correct the code so that all three variables can be printed?
*/

//console.log(explain all your logic process);