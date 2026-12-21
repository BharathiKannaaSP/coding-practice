Array.prototype.myFlat = function (depth = 1) {
  let result = [];

  for (let i = 0; i < this.length; i++) {
    if (Array.isArray(this[i]) && depth > 0) {
      result.push(...flattenArray(this[i], depth - 1));
    } else {
      result.push(this[i]);
    }
  }

  return result;
};

function flattenArray(arr, depth = 1) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i]) && depth > 0) {
      result.push(...flattenArray(arr[i], depth - 1));
    } else {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log([1, 2, 3, [4, 5], 6, [7, [8]]].flat(2));
console.log([1, 2, 3, [4, 5], 6, [7, [8]]].myFlat(2));
console.log([1, 2, 3, [4, 5], 6, [7, [8]]].myFlat());

console.log(flattenArray([1, 2, 3, [4, 5], 6, [7, [8]]], 2));
