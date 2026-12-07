// Step 5: Final Smart Calculator

const calculatorName = "Smart Calculator";
let firstNumber = 20;
let secondNumber = 10;

// Call addition before its function declaration
var additionResult = add(firstNumber, secondNumber);

// Function expressions using const for subtraction, multiplication, division
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
};

// Call function expressions only after initialization
let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);
let divisionResult = divide(firstNumber, secondNumber);

console.log("Calculator:", calculatorName);
console.log("");
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("");
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Function declaration for addition
function add(a, b) {
  return a + b;
}
