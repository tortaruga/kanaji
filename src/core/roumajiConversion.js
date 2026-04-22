import { SMALL_KANA, ONBIKI, SOKUON, PUNCTUATION, DIGITS } from "../constants.js";
import { isValidKatakana, isValidHiragana, isValidFullWidth, handleError, isValidLatin } from "../utils/inputValidation.js";
import { isConsonantDouble, isVowelLong } from "../utils/phonetics.js";
import { roumajiArray } from "../maps/roumaji.js";

// kana to roumaji conversion logic
export function kanaToRoumaji(input, map) {
    const tokens = input.split(''); // divide string into single characters

    const output = [];
    let double = false; // sokuon flag
    
    tokens.forEach((token, index) => {
        if (!isValidKatakana(token) && !isValidHiragana(token) && !isValidFullWidth(token)) { 
            handleError();
            return;
        } 
        // if white space, keep it in
        if (token === ' ') {
            output.push(token);
            return;
        }; 
      
        // if current token is sokuon, set flag double to true and process next token
        if (SOKUON.has(token)) {
            double = true; 
            return;
        }

        // if current token is a small kana, skip this token
        if (SMALL_KANA.has(token)) return; 

        let result; // result of each token's conversion

        // for each token, check the following characters (if they exists):
        const nextToken = tokens[index + 1] || '';
        const tokenAfterNext = tokens[index + 2] || '';

        // if next character is small kana, check if after small kana there is also onbiki 
        if (SMALL_KANA.has(nextToken)) {
            if (ONBIKI.has(tokenAfterNext)) {
                // if yes, lookup compound character in map and also double last letter
                let lastLetterIndex = map.get(token + nextToken).length - 1;
                result = map.get(token + nextToken) + map.get(token + nextToken).charAt(lastLetterIndex);
            } else {
                // else only lookup compound character
                result = map.get(token + nextToken);
            }
        } else if (ONBIKI.has(nextToken)) {
            // if next token is onbiki, double the last letter of current token
            let lastLetterIndex = map.get(token).length - 1;
            result = map.get(token) + map.get(token).charAt(lastLetterIndex);
        } else {
            // if next character is neither small or onbiki, lookup normal current token 
            result = map.get(token);
        }

        // if double flag was set as true, double the first letter of the result
        // then push result to output
        double ? output.push(result.charAt(0) + result) : output.push(result);
        // set flag back to false for next character evaluation
        double = false; 
        }
    ) 

    return output.join(''); // return converted string;
}

// roumaji to kana conversion logic
const validSyllables = new Set([... roumajiArray]); // built set of valid roumaji syllables

// add also punctuation and digits
PUNCTUATION.forEach(symbol => validSyllables.add(symbol)); 
DIGITS.forEach(symbol => validSyllables.add(symbol));

export function roumajiToKana(input, map, script = 'hiragana') {
    const letters = input.split('');
    letters.forEach(letter => {
        if (!isValidLatin(letter)) {
            handleError();
            return;
        }
    })

    let output = '';

    const words = input.toLowerCase().split(' '); // split sentence into words

    words.forEach(word => {
        // if 'wa' is alone, treat it as particle
        if (word === 'wa') {
            output += 'は';
            return;
        }

        // method: 
        // consider chunks of 4 letters and check whether they form a valid syllable (with double consonant)
        //  if not, consider chunks of 3 letters
        // if still not valid, check chunk of 2 letters
        // if still not valid, use chunk of 1 letter

        while (word.length > 0) {
            
            // if there's a double consonant at the beginning of a 4 letter chunk, 
            // add a small tsu character + the last 3 letters of the chunk
            // u-ta-tte-ru
            if (isConsonantDouble(word.substring(0, 4)) && validSyllables.has(word.substring(1, 4)) && !PUNCTUATION.includes(word.substring(0, 1)) && !DIGITS.includes(word.substring(0, 1))) {
                let lastThreeLettersOfSyllable = map.get(word.substring(0, 4).slice(1)) || ''; 
                output += map.get("(pause)") + lastThreeLettersOfSyllable;
                word = word.slice(4); // eliminate the 4 letters from word and continue checking
                continue; 
            }
            
            // if 3 letter chunk is valid sillable, check if there's a long vowel after (only for katakana since hiragana doesnt use onbiki)
            if (validSyllables.has(word.substring(0, 3))) {
                if (isVowelLong(word.substring(0, 4), map) && script === 'katakana') {
                    // if so, add onbiki, remove considered letters from word, and continue checking
                    output += map.get(word.substring(0, 4).slice(0, -1)) + "ー";
                    word = word.slice(4);
                    continue;
                }
                // else, lookup normal syllable and update word
                output += map.get(word.substring(0, 3));
                word = word.slice(3);
                continue;
            } else if (isConsonantDouble(word.substring(0, 3)) && validSyllables.has(word.substring(1, 3)) && !DIGITS.includes(word.substring(0, 1)) && !PUNCTUATION.includes(word.substring(0, 1))) {
                // handle double consonant if present
                const syllable = map.get(word.substring(1, 3)) || ''; // to handle cases like "tt", "dd" etc
                output += map.get("(pause)") + syllable;
                word = word.slice(3); 
                continue;
            } 

            // do same process for chunks of 2 letters
            if (validSyllables.has(word.substring(0, 2))) {
                if (isVowelLong(word.substring(0, 3), map) && script === 'katakana') {
                    output += map.get(word.substring(0, 3).slice(0, -1)) + "ー";
                    word = word.slice(3);
                    continue;
                } else { 
                    output += map.get(word.substring(0, 2));
                    word = word.slice(2);
                    continue;
                }
            } 

            // do same thing for chunks of 1 letter
            if (validSyllables.has(word.substring(0, 1))) {
                if (isVowelLong(word.substring(0, 2), map) && script === 'katakana') {
                    output += map.get(word.substring(0, 2).slice(0, -1)) + "ー";
                    word = word.slice(2);
                    continue;
                } else {
                    output += map.get(word.substring(0, 1));
                    word = word.slice(1);  
                }
            } else {
                word = word.slice(1);  // handle invalid characters in input to avoid infinite loop
                continue;
            }
        }
    })

    return output; 
}
