// Example: Primitive data types in JavaScript
let num = 42; // number
let str = "Hello"; // string
let bool = true; // boolean
let n = null; // null
let u = undefined; // undefined
let sym = Symbol("id"); // symbol
let bigIntNum = BigInt(123); // bigint

console.log(typeof num);
console.log(typeof str);
console.log(typeof bool);
console.log(typeof n);
console.log(typeof u);
console.log(typeof sym);
console.log(typeof bigIntNum); // bigint

// Note: typeof null returns "object" due to a historical bug in JavaScript.


// Non primitive data types in JavaScript are objects, arrays, and functions.
let obj = { name: "Alice" }; // object
let arr = [1, 2, 3]; // array
let func = function () { console.log("Hello"); }; // function

console.log(typeof obj);
console.log(typeof arr);
console.log(typeof func);

// Note: typeof array returns "object" because arrays are objects in JavaScript.


// Non primitive will be sharing the same reference when assigned to another variable.
let obj2 = obj
obj2.name = "Bob";
console.log(obj.name); // Should print "Bob" because obj and obj2 reference the same object.

let arr2 = arr;
arr2.push(4);
console.log(arr); // Should print [1, 2, 3, 4] because arr and arr2 reference the same array.

// Primitive data types are copied by value
let num2 = num;
num2 = 100;
console.log(num); // Should print 42 because num and num2 are independent.

// console.log({} === {}); // Should print false because two different object literals are not the same reference.
// console.log([] === []); // Should print false because two different array literals are not the same reference.