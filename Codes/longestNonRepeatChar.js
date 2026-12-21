function longNonRepeatChar(str) {
    if(!str) throw new Error('Provide str')

    let left = 0
    let maxStr = ''
    let seen = new Set()

    for(let right = 0; right < str.length; right++) {
        while(seen.has(str[right])) {
            seen.delete(str[left])
            left++
        }

        seen.add(str[right])

        if(right - left + 1 > maxStr.length) {
            maxStr = str.slice(left, right + 1)
        }
    }

    return maxStr
}

console.log(longNonRepeatChar('abcabcd'))
console.log(longNonRepeatChar('bbbbbbbbbb'))
console.log(longNonRepeatChar("abba"));
// console.log(longNonRepeatChar(""));