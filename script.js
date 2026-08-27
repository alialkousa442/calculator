let justCalculated = false;
function add(num1, num2) {
    return num1 + num2;
}
function subtract(num1, num2) {
    return num1 - num2;
}
function multiply(num1, num2) {
    return num1 * num2;
}
function divide(num1, num2) {
    return num1 / num2;
} console.log(add(2, 4));

function operate(operate, num1, num2) {
    switch (operate) {
        case "+":
            return add(num1, num2);

        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            if (num2 != 0) {
                return divide(num1, num2);}
                else return "Cannot be divided by 0";

        default:
            return "Error"
    }
}
let displayvalue = "";
const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll(".number");
function handleNumberClick(e) {
    if (justCalculated) {
        displayvalue="";
        firstNumber=null;
        operator=null;
         justCalculated=false
    }
    displayvalue = displayvalue + e.target.textContent
    display.textContent = displayvalue;
}
numberButtons.forEach(function (buttons) {
    buttons.addEventListener("click", handleNumberClick)

})
let firstNumber = null;
let operator = null;

const operatorButtons = document.querySelectorAll(".operator")
function handleOperatorClick(e) {
        if (justCalculated) {
        firstNumber = displayvalue;
        operator = e.target.dataset.operator;
        justCalculated = false;
        return;
    }
    if (firstNumber!=null&&operator!=null&&displayvalue!=null) {
        let result=operate(operator,Number(firstNumber),Number(displayvalue))
        displayvalue=result.toString()
        display.textContent=displayvalue;
    }

    firstNumber = displayvalue;
    operator = e.target.dataset.operator;
    displayvalue = "";
}
operatorButtons.forEach(function (buttons) {
    buttons.addEventListener("click", handleOperatorClick)
})
const equals = document.querySelector(".equals")
function handleEqualsClick() {
        if (firstNumber==null||operator==null||displayvalue=="") {
           return
        }

    let secondNumber = displayvalue;
    let result = operate(operator, Number(firstNumber), Number(secondNumber));
  if (typeof result === "number") {
    result = Math.round(result * 1000) / 1000;  
  }
    displayvalue = result.toString();
    display.textContent = displayvalue;
    justCalculated = true;   
}
equals.addEventListener("click", handleEqualsClick);
const clear = document.querySelector(".clear");
function handleCClick() {

    displayvalue = "";
    firstNumber = null;
    operator = null;
    display.textContent = displayvalue;
}
clear.addEventListener("click", handleCClick);