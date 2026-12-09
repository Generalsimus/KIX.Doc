import { useListener } from "kix";
import { languageState } from "../language-switch";
import { currentVersionState } from "../versions";
import { DocPageSideBarRouts } from "../versions/v3/page-data/documentation";
import "./style.scss";
import { getSearchElements } from "./utils/getSearchElements";
import { searchElementsSortAndConvertToJsx } from "./utils/searchElementsSortAndConvertToJsx";
// import { sortSearchElementsWithSearchQuery } from "./utils/sortSearchElementsWithSearchQuery";


export const SearchBar: JSX.EL<{ searchDocs: DocPageSideBarRouts }> = (props) => {
    let searchIsActive = false;
    let searchQuery = "";
    let searchElements = getSearchElements(props.searchDocs);
    let searchResults: JSX.Element | null = null
    useListener(props, "searchDocs", () => {
        searchElements = getSearchElements(props.searchDocs);
    })
    useListener(languageState, "currentLanguage", () => {
        setTimeout(() => {
            searchElements = getSearchElements(props.searchDocs);
        })
    })
    const searchOn = () => {
        if (!searchIsActive) {
            searchIsActive = true;
        }
    }
    const searchOff = () => {
        searchIsActive = false;
    }
    let searchTimeout: ReturnType<typeof setTimeout> | null = null;
    const onChangeSearch = (e: Event, inputElement: HTMLInputElement) => {
        const value = inputElement.value.trim();
        searchQuery = value
        if (typeof searchTimeout === "number") {
            clearTimeout(searchTimeout)
        }

        if (searchQuery.length < 3) {
            searchResults = null;
            return;
        }
        searchTimeout = setTimeout(() => {
            searchResults = searchElementsSortAndConvertToJsx(value, searchElements)
        }, 250)
    }

    return <div
        onFocusin={searchOn}
        onFocusout={searchOff}
        tabindex="0"
        class={`search-bar rltv h100 w100 flex items-center ${searchQuery.length > 2 && searchIsActive && "active"}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="1.2" />
            <path d="M11 8C10.606 8 10.2159 8.0776 9.85195 8.22836C9.48797 8.37913 9.15726 8.6001 8.87868 8.87868C8.6001 9.15726 8.37913 9.48797 8.22836 9.85195C8.0776 10.2159 8 10.606 8 11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
            <path d="M20 20L17 17" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
        </svg>
        <input value={searchQuery} onInput={onChangeSearch} onChange={onChangeSearch} onFocusin={searchOn} onFocusout={searchOff} class="h100 w100" type="text" placeholder="Search" />
        <div class="search-content w100">
            {

                searchResults ||
                <div class="search-empty w100">No results found for query “{searchQuery}”</div>

            }
        </div>
    </div>
}