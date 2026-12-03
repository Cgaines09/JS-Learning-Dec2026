let accountBalance = 1000;
let bonus = 200;
let deposit = 500;

    function updateBalance() {

            {
               

                accountBalance = accountBalance + deposit + bonus;

                console.log("Inside Block:", accountBalance);
                console.log("Bonus:", bonus);
            }

        console.log("Inside Function:", accountBalance);
        console.log("Deposit:", deposit);
        console.log("Bonus:", bonus);
    }

updateBalance();

console.log("Global Balance:", accountBalance);
console.log("Deposit:", deposit);

/* Questions:

1.  Identify every line that causes a ReferenceError.
line 17: console.log("Bonus:", bonus); // ReferenceError: bonus is not defined


2.  Explain why accountBalance can be changed inside the function.
because accountBalance is declared in the global scope, it can be accessed and modified within the function. The function has access to variables in its outer scope, which includes global variables.



3.  Explain why deposit can be accessed inside the function but not globally.
because deposit is declared with let inside the function updateBalance, it has block scope and is only accessible within that function. It cannot be accessed outside of the function, which is why it causes a ReferenceError when trying to log it globally.


4.  Explain why bonus cannot be accessed outside its block.
because bonus is declared with let inside the inner block of the function updateBalance, it has block scope and is only accessible within that specific block. It cannot be accessed outside of that block, which is why it causes a ReferenceError when trying to log it outside of the block.


5.  Correct the code without removing the function.



6.  Make sure the final balance is correctly calculated.

*/