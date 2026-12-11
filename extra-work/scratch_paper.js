const temperaturesF = [32, 68, 77, 104];
/*
You have an array of temperatures in Fahrenheit. Use the 
.map() method inside a function to convert each temperature to Celsius 
and store the result in a new array. 
Then, print the new array.
*/

function newarr(newtemp){
    return newtemp.map(function(eq){
        return (eq-32)*(5/9);
    });
};

console.log(newarr(temperaturesF));



// const variable with the number parameter
const double = number => {
    //
    number = 180;
    doubled = number * 2;

    function multiply(number, doubled){
        return doubled * number;
    };

    let total = doubled + multiply;
    console.log(total);
}

double();

