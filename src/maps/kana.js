import { DIGITS_FULL_WIDTH, PUNCTUATION_FULL_WIDTH, SMALL_HIRAGANA, SMALL_KATAKANA } from "../constants.js";
import hiragana from "../data-files/hiragana.js";
import katakana from "../data-files/katakana.js";
import { createScriptArray, populateMap, addWhiteSpace } from "./utils.js";

// create arrays of symbols for each script
const hiraganaArray = [];
const katakanaArray = [];

createScriptArray(hiragana, hiraganaArray, 'kana');
createScriptArray(katakana, katakanaArray, 'kana');

// create maps for script conversions
const katakanaToHiraganaMap = new Map();
const hiraganaToKatakanaMap = new Map();

populateMap(hiraganaArray, katakanaArray, hiraganaToKatakanaMap);
populateMap(katakanaArray, hiraganaArray, katakanaToHiraganaMap);

// support punctuation
populateMap(PUNCTUATION_FULL_WIDTH, PUNCTUATION_FULL_WIDTH, hiraganaToKatakanaMap);
populateMap(PUNCTUATION_FULL_WIDTH, PUNCTUATION_FULL_WIDTH, katakanaToHiraganaMap);

// support digits
populateMap(DIGITS_FULL_WIDTH, DIGITS_FULL_WIDTH, hiraganaToKatakanaMap);
populateMap(DIGITS_FULL_WIDTH, DIGITS_FULL_WIDTH, katakanaToHiraganaMap);

// add small kana
populateMap(SMALL_HIRAGANA, SMALL_KATAKANA, hiraganaToKatakanaMap);
populateMap(SMALL_KATAKANA, SMALL_HIRAGANA, katakanaToHiraganaMap);

// support whitespace
addWhiteSpace(hiraganaToKatakanaMap);
addWhiteSpace(katakanaToHiraganaMap);

export {katakanaToHiraganaMap, hiraganaToKatakanaMap, hiraganaArray, katakanaArray}