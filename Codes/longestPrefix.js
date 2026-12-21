function longestPrefix(arr) {
    let prefix = arr[0]

    for(let i = 1; i < arr.length; i++) {
        while(prefix !== arr[i].slice(0, prefix.length)) {
            prefix = prefix.slice(0, -1)
        }
    }

    return prefix
}

console.log(longestPrefix(['flower', 'flow', 'flight']))
console.log(longestPrefix(['Anthology', 'Anthology USA']))
