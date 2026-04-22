export function createScriptArray(scriptObj, arr, value) {
    scriptObj.forEach(item => arr.push(item[value]));
}

export function populateMap(arrayFrom, arrayTo, map) {
    arrayFrom.forEach((value, index) => map.set(value, arrayTo[index]));
}

export function addAlternativeSpelling(map, charactersObject) {
   for (const [key, value] of Object.entries(charactersObject)) {
   map.set(key, value)
  }
}

export function addWhiteSpace(map) {
    map.set(' ', ' ');
}
