import { hiraganaToKatakanaMap, katakanaToHiraganaMap } from "../maps/kana.js";
import { kanaToKana } from "../core/kanaConversion.js";

export function hiraganaToKatakana(input) {
    return kanaToKana(hiraganaToKatakanaMap, input, 'katakana');
}

export function katakanaToHiragana(input) {
    return kanaToKana(katakanaToHiraganaMap, input, 'hiragana');
}
