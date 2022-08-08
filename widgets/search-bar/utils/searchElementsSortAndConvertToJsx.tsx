import { getAllExecs } from "./getAllExecs";
import { SearchElementsEnum, SearchElementType } from "./getSearchElements";
import ArrowSVG from "../../../icons/Arrow.svg"
// import "../serchDocsToJsx/style.scss"
import { searchElementToJsx } from "./searchElementToJsx";
// import { cutStringTOMaxLines } from "../serchDocsToJsx/cutStringTOMaxLines";

// let searchTimeout: number | undefined
export const searchElementsSortAndConvertToJsx = (
    searchQuery: string,
    searchElements: SearchElementType[]
) => {
    let searchElementsResult: undefined | JSX.Element
    // if (typeof searchTimeout === "number") {
    //     console.log("🚀 --> file: searchElementsSortAndConvertToJsx.tsx --> line 15 --> searchTimeout", searchTimeout);
    //     clearTimeout(searchTimeout);
    // }
    // searchTimeout = setTimeout(() => {
    const searchTerms = searchQuery
        .trim()
        .replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g, "\\$&")
        .replace(/\s+/g, " ")
        .toLowerCase()
        .split(/\s+/g);
    console.log("🚀 --> file: searchElementsSortAndConvertToJsx.tsx --> line 24 --> searchTimeout=setTimeout --> searchTerms", searchTerms);
    const searchRegExp = new RegExp(
        searchTerms.reduce(
            (acc, term) => (acc ? `${acc}|(?:${term})` : `(?:${term})`),
            ""
        ),
        "gi"
    );
    const sortElements: { sortIndex: number, searchJsxElement: JSX.Element }[] = []
    for (const element of searchElements) {
        const { type, joinedParentRouteNames, parentRouteNames, contentToString, content } = element
        const titleExecs = getAllExecs(joinedParentRouteNames[0], searchRegExp);
        const titleSortIndex = titleExecs.length * 2
        const contentExecs = getAllExecs(contentToString, searchRegExp);
        const contentSortIndex = contentExecs.length
        const sortIndex = titleSortIndex + contentSortIndex;
        if (sortIndex) {
            sortElements.push({
                sortIndex: sortIndex,
                get searchJsxElement() {
                    return searchElementToJsx(element, titleExecs, contentExecs);
                }
            })
        }

    }
    const sortedElements = sortElements.sort((item1, item2) => {
        return item2.sortIndex - item1.sortIndex
    });
    if (!sortedElements.length) return null
    searchElementsResult = <div class="w100">{sortedElements.slice(0, 5).map(item => item.searchJsxElement)}</div>
    // }, 250)

    return <>{searchElementsResult}</>
}
