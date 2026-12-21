// prototype → the object a constructor's instances inherit from.
// __proto__ → an object's prototype link.
// Object.create(parent) → creates an object that inherits from parent.
// Prototype chain → the path JavaScript follows to find inherited properties and methods.


// Simple inheritance example using Object.create
const parent = {
    greet (name) {
        console.log('Good morning ' + name)
    }
}

const child = Object.create(parent)
child.greet('Bharathi') // This will log 'Good morning Bharathi' because child inherits from parent

console.log(child.hasOwnProperty("greet")); // false
console.log(Object.getPrototypeOf(child) === parent); // true


function Person (name) {
    this.name = name
}

Person.prototype.sayHello = function() {
    console.log('Hello ' + this.name)
}


// 3. What is __proto__?
// __proto__ lets you access an object's prototype. For understanding, think of it as the link between an object and the object it inherits from.
const p3 = new Person('Bharathi')
p3.sayHello() // This will log 'Hello Bharathi' because p3 is an instance of Person

function Person() {}

Person.prototype.greet = function () {
  console.log("Hi!");
};

const p4 = new Person();

console.log(p4.__proto__ === Person.prototype); // true


// 4. Difference between prototype and __proto__
// This is the most important part to understand for interviews.
// prototype	__proto__
// Belongs to constructor functions such as Person	Accesses the prototype of an object such as p1
// Used to define methods for instances to inherit	Used to inspect the inheritance link
// Example: Person.prototype	Example: p1.__proto__
// Used during new Person()	Reflects the resulting object's prototype

// Look at these three lines:
// function Person() {}

// const p1 = new Person();

// console.log(Person.prototype);          // The prototype object
// console.log(p1.__proto__);               // Same prototype object
// console.log(p1.__proto__ === Person.prototype); // true



// Class syntax is a more modern way to create constructor functions and handle inheritance.

class PersonClass {
    constructor(name) {
        this.name = name
    }

    sayHello() {
        console.log('Hello ' + this.name)
    }
}

class ChildClass extends PersonClass{}

const childEx = new ChildClass('Bharathi')
childEx.sayHello() // This will log 'Hello Bharathi' because childEx inherits from PersonClass