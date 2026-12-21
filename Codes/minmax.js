function findMinMax(arr) {
  if (arr.length === 0) return null;

  let min = arr[0];
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }

    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return { min, max };
}

console.log(findMinMax([1, 2, 3, 4, 5, 10, 8]));
console.log(findMinMax([-5, -2, -9]));
console.log(findMinMax([7]));
console.log(findMinMax([]));
