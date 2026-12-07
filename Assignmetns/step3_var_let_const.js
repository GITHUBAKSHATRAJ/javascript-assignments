// Step 3: Experiment with var, let and const

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

console.log("result1:", result1);
console.log("result2:", result2);
console.log("result3:", result3);

// Redeclaration test
var result1 = 99; // Allowed: var can be redeclared in the same scope
console.log("result1 after var redeclare:", result1);

// let result2 = 50;   // SyntaxError: Identifier 'result2' has already been declared
// const result3 = 50; // SyntaxError: Identifier 'result3' has already been declared

// Reassignment test
result1 = 100; // Allowed
result2 = 25;  // Allowed
console.log("result1 reassigned:", result1);
console.log("result2 reassigned:", result2);

try {
  result3 = 500; // Throws TypeError: Assignment to constant variable
} catch (err) {
  console.log("result3 reassign error:", err.name, "-", err.message);
}
