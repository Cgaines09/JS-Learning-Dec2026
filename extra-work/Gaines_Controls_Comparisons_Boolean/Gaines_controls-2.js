// Developer: Christian Gaines

// "isLarger" function that compares two numbers as parameters then returns larger number. Or returns either one if numbers are equal.
function isLarger(num1, num2){
    if (num1 > num2){
        console.log(num1 +" is larger then " + num2);
        return num1;
    }
    else if(num2 > num1){
        console.log(num2 +" is larger then " + num1);
        return num2;
    }
    else{
        console.log("numbers are equal!!");
        return (num1 || num2);
    }
}
isLarger(10, 11);
isLarger(7,7);
isLarger(9, 8);


// "isSafeAirspeed" function that takes one parameter and compares it to two conditions 
function isSafeAirspeed(airspeed){
    if (airspeed >= 184 && airspeed <= 583){
        console.log("Airspeed is safe!!");
        return true;
    }
    else{
        console.log("Airspeed is NOT safe!!!!")
        return false;
    }
}
isSafeAirspeed(2000);
isSafeAirspeed(200);
isSafeAirspeed(100);

//function takes one parameter, then compares the number to conditions, then display meet condition's result.
function confirmAge(num){

    if (num <= 0){
        console.log("invalid age.");
        return("invalid age.");
    }
    else if(num < 13){
        console.log("Too young to participate");
        return ("Too young to particiapte");
    }
    else if(num >= 13 && num <=17){
        console.log("You are allowed to participate.");
        return ("You are allowed to participate.");
    }
    else{
        console.log("Too old to participate.");
        return ("Too old to participate.");
    }
}
confirmAge(13);
confirmAge(16);
confirmAge(19);
confirmAge(0);
confirmAge(9);
