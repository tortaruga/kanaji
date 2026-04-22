import { ALTERNATIVE_SPELLINGS_HIRAGANA, ALTERNATIVE_SPELLINGS_KATAKANA, DIGITS, DIGITS_FULL_WIDTH, PUNCTUATION, PUNCTUATION_FULL_WIDTH } from "../constants.js";
import hiragana from "../data-files/katakana.js";
import { hiraganaArray, katakanaArray } from "./kana.js";
import { addWhiteSpace, createScriptArray, populateMap, addAlternativeSpelling } from "./utils.js";

// create array of valid syllables
export const roumajiArray = [];
createScriptArray(hiragana, roumajiArray, 'roumaji');

// create maps for script conversions
export const roumajiToHiraganaMap = new Map();
export const hiraganaToRoumajiMap = new Map();

export const katakanaToRoumajiMap = new Map();
export const roumajiToKatakanaMap = new Map();

export const kanaToRoumajiMap = new Map();

// populate maps with correct pairs of characters:
populateMap(roumajiArray, hiraganaArray, roumajiToHiraganaMap); // roumaji to hiragana
populateMap(hiraganaArray, roumajiArray, hiraganaToRoumajiMap); // hiragana to roumaji
populateMap(roumajiArray, katakanaArray, roumajiToKatakanaMap); // roumaji to katakana
populateMap(katakanaArray, roumajiArray, katakanaToRoumajiMap); // katakana to roumaji
populateMap(hiraganaArray, roumajiArray, kanaToRoumajiMap); // add hiragana to mixed kana-roumaji map
populateMap(katakanaArray, roumajiArray, kanaToRoumajiMap); // add katakana to mixed kana-roumaji map

addWhiteSpace(kanaToRoumajiMap); // support white space

// support alternative romanization spellings

addAlternativeSpelling(roumajiToHiraganaMap, ALTERNATIVE_SPELLINGS_HIRAGANA);
addAlternativeSpelling(roumajiToKatakanaMap, ALTERNATIVE_SPELLINGS_KATAKANA);
// add them to the array of valid syllables because we'll need it for the conversion
Object.keys(ALTERNATIVE_SPELLINGS_HIRAGANA).forEach(key => roumajiArray.push(key)); 

// support basic punctuation
populateMap(PUNCTUATION, PUNCTUATION_FULL_WIDTH, roumajiToHiraganaMap)
populateMap(PUNCTUATION, PUNCTUATION_FULL_WIDTH, roumajiToKatakanaMap);
populateMap(PUNCTUATION_FULL_WIDTH, PUNCTUATION, hiraganaToRoumajiMap);
populateMap(PUNCTUATION_FULL_WIDTH, PUNCTUATION, katakanaToRoumajiMap);
populateMap(PUNCTUATION_FULL_WIDTH, PUNCTUATION, kanaToRoumajiMap);

// support numbers
populateMap(DIGITS, DIGITS_FULL_WIDTH, roumajiToHiraganaMap);
populateMap(DIGITS, DIGITS_FULL_WIDTH, roumajiToKatakanaMap);
populateMap(DIGITS_FULL_WIDTH, DIGITS, kanaToRoumajiMap);
populateMap(DIGITS_FULL_WIDTH, DIGITS, hiraganaToRoumajiMap);
populateMap(DIGITS_FULL_WIDTH, DIGITS, katakanaToRoumajiMap);
