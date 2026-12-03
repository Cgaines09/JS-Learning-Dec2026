let accountBalance = 1000;

    function updateBalance() {
        let deposit = 500;

            {
                let bonus = 200;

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



2.  Explain why accountBalance can be changed inside the function.



3.  Explain why deposit can be accessed inside the function but not globally.



4.  Explain why bonus cannot be accessed outside its block.



5.  Correct the code without removing the function.



6.  Make sure the final balance is correctly calculated.

*/