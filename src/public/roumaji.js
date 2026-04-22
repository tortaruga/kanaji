import { roumajiToHiraganaMap, roumajiToKatakanaMap, kanaToRoumajiMap } from "../maps/roumaji.js";
import { roumajiToKana, kanaToRoumaji } from "../core/roumajiConversion.js";

export function toHiragana(input) {
    return roumajiToKana(input, roumajiToHiraganaMap, 'hiragana');
}

export function toKatakana(input) {
    return roumajiToKana(input, roumajiToKatakanaMap, 'katakana');
}

export function toRoumaji(input) {
    return kanaToRoumaji(input, kanaToRoumajiMap);
}
