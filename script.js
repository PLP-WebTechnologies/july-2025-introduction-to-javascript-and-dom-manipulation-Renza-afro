//output
// Capture user input and display on console
        const ageString = prompt("Please enter your age:");
        const age = parseInt(ageString); // Convert string to integer

        // Make decision using if/else
        let message;
        if (isNaN(age) || age <= 0) {
            message = "Invalid age entered.";
        } else if (age >= 18) {
            message = "You are an adult.";
        } else {
            message = "You are a minor.";
        }

        // Output results to console
        console.log("Age Check Result:", message);

        // Display on the website
        document.getElementById("output").textContent = message;
// form button
function callMe(){
    if (condition) {
        
    }
        alert("Thank you for submitting your details!");
    
}
document.getElementById("myH2").textContent = "This is the personal information form of PLP student!";
// calculator
const outputDisplay = document.getElementById('outputDisplay');

// method to append to display
function appendTodisplay(input) {
    
    outputDisplay.value += input;
 
}

// method to clear 
function Clear(){
    outputDisplay.value = "";
}


//method to calculate/ equal
function equal(){
    try {
        outputDisplay.value = eval(outputDisplay.value);

    } catch (error) {
        outputDisplay.value = "Syntax Error";
    }
    
}
// for loop
let i;
for (let i = 0; i < 5; i++); {
  console.log('Hello! Am a PLP student now', i);
}
