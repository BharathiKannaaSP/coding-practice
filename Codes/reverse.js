// Array reverse
// let arr = [1,2,3,4]
// console.log(arr.reverse())

// for loop reverse
// let str = 'hello bharathi'
// let reverse = ''
// for(let i = str.length - 1; i >= 0; i--) {
//     reverse += str[i]
// }
// console.log(reverse)

// Two pointer method
let str = "hello";
let chars = str.split("");
let left = 0;
let right = chars.length - 1;

while (left < right) {
  [chars[left], chars[right]] = [chars[right], chars[left]];
  left++;
  right--;
}
console.log(chars.join(""));

// Reverse a number

function reverseNumber(num) {
  let reversed = 0

  while(num > 0) {
    let digit = num % 10
    reversed = reversed * 10 + digit
    num = Math.floor(num / 10)
  }

  return reversed
}

console.log(reverseNumber(1234));
console.log(reverseNumber(987));
