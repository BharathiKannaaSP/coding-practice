function twoSum(arr, target) {
  let map = new Map();

  for (let i = 0; i < arr.length; i++) {
    let complement = target - arr[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(arr[i], i);
  }
  return -1;
}

console.log(twoSum([1, 2, 34, 10], 44));
console.log(twoSum([1, 2, 34, 10], 3));
