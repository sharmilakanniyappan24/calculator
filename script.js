// Gets the display element
const display = document.getElementById("display");


// Adds numbers and symbols to display
function appendValue(value){

    // Appends clicked value
    display.value += value;
}


// Clears everything
function clearDisplay(){

    // Makes display empty
    display.value = "";
}


// Removes last character
function deleteLast(){

    // Removes one character from right side
    display.value = display.value.slice(0,-1);
}


// Performs calculation
function calculate(){

    try{

        // Evaluates the expression
        display.value = eval(display.value);

    }

    catch{

        // If expression is invalid
        display.value = "Error";
    }
}