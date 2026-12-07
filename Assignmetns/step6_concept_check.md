# JavaScript Practical Challenge — Notes & Concept Check

## Step 3 Comparison Table

| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| **Redeclare in same scope** | Yes | No (`SyntaxError`) | No (`SyntaxError`) |
| **Reassign value** | Yes | Yes | No (`TypeError`) |
| **Access before initialization** | Returns `undefined` | `ReferenceError` (TDZ) | `ReferenceError` (TDZ) |
| **Hoisted?** | Yes (initialized as `undefined`) | Yes (uninitialized in TDZ) | Yes (uninitialized in TDZ) |

---

## Step 6 — Concept Check Answers

1. **Difference between a Function Declaration and a Function Expression:**
   A function declaration starts with `function name(...) { ... }` as a standalone statement and is fully hoisted. A function expression assigns a function to a variable (like `const add = function(a, b) { ... }`) and follows that variable's hoisting rules.

2. **Why a Function Declaration can be called before its definition:**
   During the creation phase before code runs, JavaScript stores the entire function declaration (both name and body) in memory, so it is already ready when the call executes.

3. **Are Function Expressions hoisted?**
   Only the variable binding is hoisted, not the function body. If declared with `const` or `let`, the variable stays in the TDZ until the assignment line (`ReferenceError`). If declared with `var`, it is `undefined` until assigned (`TypeError: ... is not a function`).

4. **How hoisting differs for `var`, `let`, and `const`:**
   All three are hoisted, but `var` is initialized with `undefined` right away, whereas `let` and `const` are left uninitialized in the TDZ until their declaration line is reached.

5. **What is the Temporal Dead Zone (TDZ)?**
   The TDZ is the span between entering a block/scope and reaching the `let` or `const` declaration line. Any read or write to the variable inside that zone throws a `ReferenceError`.

6. **Why `var` returns `undefined` before initialization while `let`/`const` throw an error:**
   JavaScript assigns `undefined` to `var` bindings during memory setup, so reading them early returns `undefined`. `let` and `const` bindings are created without a default value to catch use-before-declaration bugs, so reading them early throws a `ReferenceError`.

7. **Difference between `ReferenceError` and `TypeError`:**
   `ReferenceError` happens when you access a variable that does not exist in scope or is still in the TDZ. `TypeError` happens when a variable exists, but you perform an invalid operation on its value or binding—such as reassigning a `const` variable or calling `undefined` as a function.
