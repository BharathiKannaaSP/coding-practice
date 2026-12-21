function findPeakElement(arr) {
  if (arr.length === 0) return -1;

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] > arr[mid + 1]) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}

console.log(findPeakElement([1, 3, 20, 4, 1, 0]));
console.log(findPeakElement([1, 2, 1, 3, 5, 6, 4]));
console.log(findPeakElement([1, 2, 3, 4]));
console.log(findPeakElement([]));
