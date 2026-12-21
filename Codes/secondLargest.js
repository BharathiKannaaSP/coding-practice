function secondLargest(arr) {
  let largest;
  let second = undefined;

  for (const value of arr) {
    if (largest === undefined || value > largest) {
      second = largest;
      largest = value;
    } else if (value !== largest && (second === undefined || value > second)) {
      second = value;
    }
  }

  return second === undefined ? null : second;
}

console.log(secondLargest([1, 2, 3, 4]));
console.log(secondLargest([-5, -2, -9]));
console.log(secondLargest([4, 4, 2]));
console.log(secondLargest([7]));
