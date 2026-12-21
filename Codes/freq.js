function findFrequency(str) {
    const freq = {}

    for (const char of str) {
        if (char === " ") continue;
        freq[char] = (freq[char] || 0) + 1
    }

    return Object.fromEntries(Object.entries(freq).sort(([, a], [, b]) => b - a))
}

console.log(findFrequency("hello world"));