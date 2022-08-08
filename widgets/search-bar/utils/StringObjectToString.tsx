import { languageState } from "../../language-switch"
import { StringType } from "../../objects-to-jsx/string-to-jsx"

export const StringObjectToString = (stringObject: StringType | string): string => {
    // console.log("🚀 --> file: StringObjectToString.tsx --> line 13 --> StringObjectToString --> languageState", languageState);
    if (typeof stringObject === 'string') {
        return languageState[stringObject] || stringObject
    }
    return stringObject.map(item => {
        if (typeof item === "string") {
            // return languageState[element] || element
            return languageState[item] || item
        }
        if (item instanceof Array) {
            return StringObjectToString(item)
        }
        const urlText = StringObjectToString(item.text)
        return languageState[urlText] || urlText
    }).join("")
}