export function isValidLatin(input) {
    return (isInputValid(input, 0x0000, 0x007F));
}

export function isValidKatakana(input) {
    return (isInputValid(input, 0x30A0, 0x30FF)) || isWhiteSpace(input);
}

export function isValidHiragana(input) {
    return (isInputValid(input, 0x3040, 0x309F)) || isWhiteSpace(input);
}

export function isValidFullWidth(input) {
    return (isInputValid(input, 0xFF00, 0xFFEF));
}

export function isInputValid(input, min, max) {
    const code = input.codePointAt(0);
    return code <= max && code >= min; 
}

export function isWhiteSpace(input) {
    return input.codePointAt(0) === 0x0020;
}

export function handleError() {
    console.log('Invalid script');
}
