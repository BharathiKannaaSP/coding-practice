const user = {
  name: "Bharathi",
};

function greet(city, country) {
  return `${this.name} from ${city}, ${country}`;
}

Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;

  const fn = Symbol();
  context[fn] = this;

  const result = context[fn](...args);

  delete context[fn];

  return result;
};

Function.prototype.myApply = function (context, args = []) {
  context = context || globalThis;

  const fn = Symbol();
  context[fn] = this;

  const result = context[fn](...args);

  delete context[fn];

  return result;
};

Function.prototype.myBind = function (context, ...args1) {
  let fn = this;

  return function (...args2) {
    return fn.apply(context, [...args1, ...args2]);
  };
};

console.log(greet.myCall(user, "Chennai", "India"));
console.log(greet.myApply(user, ["Bangalore", "India"]));
const myBound = greet.myBind(user, "Delhi", "India");
console.log(myBound());
