const arr = [1, 2, 3];

let min = 0;
let max = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }

  if (arr[i] < min) {
    min = arr[i];
  }
}
console.log([max, min]);
