import { DropDownSmallInput } from "../../ui/dropdown-input";
import ka from "../../lang/ka.json"
import en from "../../lang/en.json"
import { ObjectKeys } from "../../utils/ObjectKeys";
const languageOptions = {
    "EN": en,
    "KA": ka,
    // "GE": {}
}

/** The one language object (kept so a language switch updates the same object). */
let current: languageStateType | undefined;

const getAndUpdateLang = (): languageStateType => {
    let localStorageValue = (localStorage.getItem("lang") || "EN") as languageStateType["currentLanguage"];
    if (!(localStorageValue in languageOptions)) {
        localStorageValue = "EN";
    }
    const currentLanguageState: Record<string, unknown> = current || {}
    for (const key in currentLanguageState) {
        currentLanguageState[key] = undefined
    }

    return current = Object.assign(currentLanguageState, {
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