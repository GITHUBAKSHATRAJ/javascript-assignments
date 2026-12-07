// Step 1: Function Declarations

const sum = add(20, 10);
const diff = subtract(20, 10);
const prod = multiply(20, 10);
const quot = divide(20, 10);

console.log("Addition:", sum);
console.log("Subtraction:", diff);
console.log("Multiplication:", prod);
console.log("Division:", quot);

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

/*
Explanation:
Function declarations are fully hoisted during the creation phase of the
execution context. JavaScript stores both the function name and its body
in memory before executing line 1, so calling them above their definition works.
*/
