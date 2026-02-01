function calculate() {
    const operation = document.getElementById("operation").value;
    const value1 = document.getElementById("value1").value;
    const value2 = document.getElementById("value2").value;
    const steps = document.getElementById("steps");

    // Clear previous output
    steps.innerHTML = "";

    // Validation
    if (operation === "" || value1 === "" || value2 === "") {
        steps.innerHTML = "<b>Please select operation and enter both values</b>";
        return;
    }

    const num1 = parseFloat(value1);
    const num2 = parseFloat(value2);
    let result;

    // Calculation logic
    if (operation === "+") {
        result = num1 + num2;
    } 
    else if (operation === "-") {
        result = num1 - num2;
    } 
    else if (operation === "*") {
        result = num1 * num2;
    } 
    else if (operation === "/") {
        if (num2 === 0) {
            steps.innerHTML = "<b>Error: Division by zero</b>";
            return;
        }
        result = num1 / num2;
    }
    else if (operation === "%") {
        if (num2 === 0) {
            steps.innerHTML = "<b>Error: Modulo by zero</b>";
            return;
        }
        result = num1 % num2;
    }

    // STEP-BY-STEP OUTPUT (VERTICAL)
    steps.innerHTML =
        "<p><b>STEP 1:</b> First Value = " + num1 + "</p>" +
        "<p><b>STEP 2:</b> Second Value = " + num2 + "</p>" +
        "<p><b>STEP 3:</b> Selected Operation = " + operation + "</p>" +
        "<p><b>STEP 4:</b> Final Result = <b>" + result + "</b></p>";
}