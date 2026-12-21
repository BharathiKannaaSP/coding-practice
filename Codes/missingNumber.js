function missingNumber(arr, n) {
  let total = (n * (n + 1)) / 2;
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return total - sum;
}

console.log(missingNumber([1, 2, 4, 5], 5));
console.log(missingNumber([1, 2, 3, 5, 6], 6));

function findAllMissingNumbers(arr, n) {
  const numbers = new Set(arr);
  const missing = [];

  for (let value = 1; value <= n; value++) {
    if (!numbers.has(value)) {
      missing.push(value);
    }
  }

  return missing;
}

console.log(findAllMissingNumbers([1, 2, 4, 5], 7));

