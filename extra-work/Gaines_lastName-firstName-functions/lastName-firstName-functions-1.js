// Developer: Christian Gaines

//declared function with name "greet", with the parameter of "name"
function greet(name){
// white print the message "Hello (name)!" when function is called    
console.log("Hello " + name + "!");
}

//calling the function using my name.
greet("Christian");

// delcared function with the name "add" with the parameters of "num1 and num2"
function add(num1, num2){
    let sum = num1 + num2;
    console.log(sum);
    return sum;
}

add(8, 9);