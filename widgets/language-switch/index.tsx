import { DropDownSmallInput } from "../../ui/dropdown-input";
import ka from "../../lang/ka.json"
import en from "../../lang/en.json"
console.log("🚀 --> file: index.tsx --> line 4 --> en", en);
import { ObjectKeys } from "../../utils/ObjectKeys";
const languageOptions = {
    "EN": en,
    "KA": ka
}

const getAndUpdateLang = (): languageStateType => {
    let localStorageValue = (localStorage.getItem("lang") || "EN") as languageStateType["currentLanguage"];
    if (!(localStorageValue in languageOptions)) {
        localStorageValue = "EN";
    }
    const currentLanguageState = languageState || {}
    for (const key in currentLanguageState) {
        languageState[key] = undefined
    }

// return {...currentLanguageState,...languageOptions[localStorageValue]}
    return Object.assign(currentLanguageState, {
        currentLanguage: localStorageValue,
        ...languageOptions[localStorageValue]
    });
}

interface languageStateType {
    currentLanguage: keyof typeof languageOptions
    [key: string]: string | undefined
}

export const languageState: languageStateType = getAndUpdateLang()

export const LanguageSwitch = () => {


    return <DropDownSmallInput
        value={languageState.currentLanguage}
        options={ObjectKeys(languageOptions).map(lang => {
            return {
                label: lang,
                value: lang
            }
        })}
        onChange={({ value }) => {
            localStorage.setItem("lang", value);
            getAndUpdateLang();
        }} />
}