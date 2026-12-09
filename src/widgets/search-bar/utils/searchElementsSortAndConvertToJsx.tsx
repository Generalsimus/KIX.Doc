import { withBase } from "../../../utils/base";
import { stringToRoutePath } from "../../../utils/stringToRoutePath";
import { getAllExecs } from "./getAllExecs";
import { SearchElementType } from "./getSearchElements";
import { searchElementToJsx } from "./searchElementToJsx";

export const searchElementsSortAndConvertToJsx = (
    searchQuery: string,
    searchElements: SearchElementType[]
) => {

    const filterQuery = searchQuery
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
    const searchTerms = filterQuery
        .split(/\s+/g)
        .map(el => el.replace(/(?=\W)/g, '\\'));
    const searchRegExp = new RegExp(
        searchTerms.reduce(
            (acc, term) => (acc ? `${acc}|(?:${term})` : `(?:${term})`),
            ""
        ),
        "gi"
    );
    const sortElements: { sortIndex: number, searchJsxElement: JSX.Element }[] = []
    // let basePath = ""
    for (const element of searchElements) {
        const { type, joinedParentRouteNames, parentRouteNames, contentToString, content } = element
        const titleExecs = getAllExecs(joinedParentRouteNames[0], searchRegExp);
        const titleSortIndex = titleExecs.length * 2
        const contentExecs = getAllExecs(contentToString, searchRegExp);
        const contentSortIndex = contentExecs.length
        let sortIndex = titleSortIndex + contentSortIndex


        if (sortIndex) {
            sortElements.push({
                sortIndex: sortIndex,
                get searchJsxElement() {
                    const routePath = element.pageIndex ? parentRouteNames.reduce((name1, name2) => {
                        return stringToRoutePath(`${name1}/${name2}`);
                    }, "docs") : stringToRoutePath("docs") 


                    return searchElementToJsx(element, titleExecs, contentExecs, withBase(routePath));
                }
            })
        }
    }
    const sortedElements = sortElements.sort((item1, item2) => {
        return item2.sortIndex - item1.sortIndex
    });
    if (!sortedElements.length) return null



    return <div class="w100">{
        sortedElements.slice(0, 5).map(item => item.searchJsxElement)
    }</div>

}