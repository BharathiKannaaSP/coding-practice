
---
## Contents

1. [`var` vs `let` vs `const](#1-var-vs-let-vs-const)
2. [Hoisting](#2-hoisting)
3. [Temporal Dead Zone (TDZ)](#3-temporal-dead-zone-tdz)
4. [Tricky output-based examples](#4-tricky-output-based-examples)
5. [Output-based interview quiz](#5-output-based-interview-quiz)
6. [Senior interview quick revision](#6-senior-interview-quick-revision)

## 1. `var` vs `let` vs `const`

All three declare variables, but they differ in scope, reassignment, redeclaration, and initialization.

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function-scoped | Block-scoped | Block-scoped |
| Reassignment | Allowed | Allowed | Not allowed |
| Redeclaration in the same scope | Allowed | Not allowed | Not allowed |
| Hoisted | Yes | Yes | Yes |
| Access before declaration | `undefined` within its scope | `ReferenceError` in the TDZ | `ReferenceError` in the TDZ |
| Must initialize at declaration | No | No | Yes |

### Example 1: Reassignment

```javascript
var a = 10;
a = 20;
console.log(a);

let b = 30;
b = 40;
console.log(b);

const c = 50;
c = 60; // Error
console.log(c);
```

**Output**

```text
20
40
TypeError: Assignment to constant variable.
```

The `const` reassignment throws an error, so the final `console.log(c)` is not executed.

### Example 2: Block scope

```javascript
if (true) {
  var x = 10;
  let y = 20;
  const z = 30;
}

console.log(x);
console.log(y);
console.log(z);
```

**Output**

```text
10
ReferenceError: y is not defined
```

`var` is not limited to the `if` block. `let` and `const` are block-scoped. Execution stops at `console.log(y)`, so `console.log(z)` is not reached.

**Best practice:** Use `const` by default, use `let` when reassignment is required, and generally avoid `var` in modern JavaScript.

---

## 2. Hoisting

Hoisting describes how JavaScript creates bindings for declarations before executing statements in a scope. It does not mean every variable can be accessed before its declaration.

### Example 3: `var` hoisting

```javascript
console.log(a);
var a = 10;
console.log(a);
```

**Output**

```text
undefined
10
```

The `var` binding is initialized to `undefined` when the scope is set up. The assignment to `10` happens when execution reaches that line.

Conceptually, this is similar to:

```javascript
var a;
console.log(a); // undefined
a = 10;
console.log(a); // 10
```

### Example 4: `let` hoisting

```javascript
console.log(a);
let a = 10;
console.log(a);
```

**Output**

```text
ReferenceError: Cannot access 'a' before initialization
```

The `let` binding exists but remains uninitialized until its declaration executes. The same principle applies to `const`.

### Example 5: Function declaration hoisting

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

**Output**

```text
Hello
```

Function declarations can be called before their textual position because their bindings are initialized during scope setup.

### Example 5B: Function expression with `var`

```javascript
sayHello();

var sayHello = function () {
  console.log("Hello");
};
```

**Output**

```text
TypeError: sayHello is not a function
```

The `var` binding exists but is initially `undefined`. The function assignment has not executed when `sayHello()` is called.

---

## 3. Temporal Dead Zone (TDZ)

The **Temporal Dead Zone** is the period from entering a scope until a `let` or `const` binding is initialized. Accessing the binding during this period throws a `ReferenceError`.

### Example 6: Basic TDZ

```javascript
{
  console.log(name); // Error
  let name = "Bharathi";
  console.log(name);
}
```

**Output**

```text
ReferenceError: Cannot access 'name' before initialization
```

Execution stops at the first `console.log`, so the second one is never reached.

### Example 7: `typeof` and TDZ

```javascript
console.log(typeof a);
console.log(typeof b);

let b = 10;
```

**Output**

```text
"undefined"
ReferenceError: Cannot access 'b' before initialization
```

`typeof` on an undeclared identifier returns the string `"undefined"`. A `let` binding that exists but is still in the TDZ causes a `ReferenceError`.

### Example 8: Local binding shadows an outer binding

```javascript
let value = 100;

function test() {
  console.log(value);
  let value = 200;
}

test();
```

**Output**

```text
ReferenceError: Cannot access 'value' before initialization
```

The local `let value` shadows the outer variable throughout the function scope. The first `console.log` refers to the uninitialized local binding, not the outer variable.

---

## 4. Tricky output-based examples

### Example 9: `var` in a loop

```javascript
for (var i = 0; i < 3; i++) {
  // Loop runs three times
}
console.log(i);
```

**Output**

```text
3
```

`var` is not block-scoped. The loop ends when `i` becomes `3`, and `i` remains accessible.

### Example 10: `let` in a loop

```javascript
for (let i = 0; i < 3; i++) {
  // Loop runs three times
}
console.log(i);
```

**Output**

```text
ReferenceError: i is not defined
```

The loop's `let` binding is not accessible outside the loop.

### Example 11A: `setTimeout` with `var`

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

**Output after approximately one second**

```text
3
3
3
```

All callbacks share the same `var` binding. By the time they execute, the loop has finished and `i` is `3`.

### Example 11B: `setTimeout` with `let`

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

**Output after approximately one second**

```text
0
1
2
```

`let` provides a separate binding for each loop iteration.

### Example 12: `const` with objects

```javascript
const user = { name: "Ram" };
user.name = "Sam";
console.log(user.name);
```

**Output**

```text
Sam
```

`const` prevents reassignment of the variable binding, not mutation of the object it references.

Reassigning the variable itself throws a `TypeError`:

```javascript
user = { name: "Alex" }; // TypeError
```

---

## 5. Output-based interview quiz

Try to predict each result before reading the answer. Each question is independent.

### Question 1

```javascript
console.log(a);
var a = 5;
```

**Answer:** `undefined`

**Explanation:** The `var` binding is initialized to `undefined` before execution; assignment happens afterward.

### Question 2

```javascript
console.log(a);
let a = 5;
```

**Answer:** `ReferenceError: Cannot access 'a' before initialization`

**Explanation:** The `let` binding is in the TDZ.

### Question 3

```javascript
var x = 1;
var x = 2;
console.log(x);
```

**Answer:** `2`

**Explanation:** `var` can be redeclared in the same scope.

### Question 4

```javascript
let x = 1;
let x = 2;
console.log(x);
```

**Answer:** `SyntaxError: Identifier 'x' has already been declared`

**Explanation:** Redeclaring `let` in the same scope is a syntax error; the script fails before execution.

### Question 5

```javascript
const x = 10;
{
  const x = 20;
}
console.log(x);
```

**Answer:** `10`

**Explanation:** The inner `const` belongs to a separate block scope.

### Question 6

```javascript
const x;
x = 10;
```

**Answer:** `SyntaxError: Missing initializer in const declaration`

**Explanation:** A `const` declaration must have an initializer.

### Question 7

```javascript
foo();
var foo = function () {
  console.log("Hi");
};
```

**Answer:** `TypeError: foo is not a function`

**Explanation:** `foo` is initially `undefined`; the function assignment has not run.

### Question 8

```javascript
let a = 10;
function test() {
  console.log(a);
}
test();
```

**Answer:** `10`

**Explanation:** There is no local `a` binding, so the outer variable is used.

### Question 9

```javascript
for (let i = 0; i < 2; i++) {
  setTimeout(() => console.log(i), 0);
}
```

**Answer**

```text
0
1
```

**Explanation:** Each iteration has its own `let` binding.

### Question 10

```javascript
console.log(typeof missing);
```

**Answer:** `"undefined"`

**Explanation:** `typeof` on an undeclared identifier returns the string `"undefined"`.

---

## 6. Senior interview quick revision

- **`var`:** Function-scoped, initialized to `undefined`, and can be redeclared.
- **`let`:** Block-scoped, can be reassigned, but cannot be redeclared in the same scope.
- **`const`:** Block-scoped, must be initialized, and its binding cannot be reassigned.
- **Hoisting:** Declarations are processed during scope setup; this does not guarantee access before declaration.
- **TDZ:** Accessing a `let` or `const` binding before initialization causes a `ReferenceError`.

### Know the error types

| Error | Typical example |
|---|---|
| `SyntaxError` | Redeclaring `let` in the same scope; `const` without an initializer |
| `ReferenceError` | Accessing a TDZ binding or a variable unavailable in the current scope |
| `TypeError` | Calling `undefined` as a function or assigning to a `const` binding |

**Interview tip:** Explain both the output and the reason. For output questions, state where execution stops when an error is thrown.
"""
path = Path("/mnt/data/JavaScript_Variables_Hoisting_TDZ_README.md")
path.write_text(readme, encoding="utf-8")
print(path)
