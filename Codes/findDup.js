const a = [1, 2, 3, 4, 2, 5, 5];

function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const num of arr) {
    if (seen.has(num)) {
      duplicates.add(num);
    } else {
      seen.add(num);
    }
  }
  
  return [...duplicates, ...[...seen].filter(num => !duplicates.has(num))];
}

console.log(findDuplicates(a));

function removeDuplicate(arr) {
    return [...new Set(arr)];
}
console.log(removeDuplicate(a));


function removeDupWithoutSet(arr) {
    const result = []

    for(let i = 0; i < arr.length; i++) {
        if(!result.includes(arr[i])) {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log(removeDupWithoutSet(a));