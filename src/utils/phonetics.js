export function isVowelLong(input) { 
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    return (vowels.includes(input[input.length - 1]) && input[input.length - 2] === input[input.length - 1]) 
}

export function isConsonantDouble(input) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    return (!vowels.includes(input[0]) && input[1] === input[0])
}
