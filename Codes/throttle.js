function throttle(fn, delay) {
  let lastTime = 0;

  return function (...args) {
    let currentTime = Date.now();
    if (currentTime - lastTime >= delay) {
      lastTime = currentTime;
      fn.apply(this, args);
    }
  };
}

const throttledHello = throttle(() => {
  console.log("hello");
}, 2000);

throttledHello(); // Hello!
throttledHello(); // No output
throttledHello(); // No output

// After 2 seconds:
setTimeout(() => {
  throttledHello(); // hello
}, 2000);
