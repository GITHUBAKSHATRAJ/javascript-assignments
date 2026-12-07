// Step 2: Function Expressions

// 1. Calling before initialization throws ReferenceError (TDZ for const)
try {
  console.log(add(20, 10));
} catch (err) {
  console.log("add error:", err.name, "-", err.message);
}

try {
  console.log(subtract(20, 10));
} catch (err) {
  console.log("subtract error:", err.name, "-", err.message);
}

try {
  console.log(multiply(20, 10));
} catch (err) {
  console.log("multiply error:", err.name, "-", err.message);
}

try {
  console.log(divide(20, 10));
} catch (err) {
  console.log("divide error:", err.name, "-", err.message);
}

const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  return a / b;
};

// 2. Calling after initialization works as expected
console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));

/*
Explanation:
Here add, subtract, multiply and divide are declared with const, not as
function declarations. The variable names are hoisted into the Temporal Dead Zone
(TDZ) without a value, so accessing them before the assignment line throws a
ReferenceError.
*/
