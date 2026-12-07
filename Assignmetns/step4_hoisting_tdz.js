// Step 4: Variable Hoisting & TDZ

// Experiment A - var
console.log("Experiment A:", x); // Predicted: undefined
var x = 100;

// Experiment B - let (in a block scope so TDZ applies cleanly)
{
  try {
    console.log("Experiment B:", y); // Predicted: ReferenceError (TDZ)
  } catch (err) {
    console.log("Experiment B error:", err.name, "-", err.message);
  }
  let y = 200;
}

// Experiment C - const
{
  try {
    console.log("Experiment C:", z); // Predicted: ReferenceError (TDZ)
  } catch (err) {
    console.log("Experiment C error:", err.name, "-", err.message);
  }
  const z = 300;
}

/*
Explanation:
1. var x is hoisted and initialized to undefined at the start of the scope,
   so reading it before assignment prints undefined.
2. let y and const z are hoisted but remain uninitialized inside the Temporal
   Dead Zone (TDZ) until their declaration line runs, so reading them early
   throws a ReferenceError.
*/
