function fibonacci(n) {
  const result = [];

  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    const next = a + b;
    a = b;
    b = next;
  }

  return result;
}

console.log(fibonacci(7));

// Recursive method
function fibonacciRecursive(n) {
  if (n <= 1) return n;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

for (let i = 0; i < 10; i++) {
  console.log(fibonacciRecursive(i));
}
