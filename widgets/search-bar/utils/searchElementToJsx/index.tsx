import { SearchElementsEnum, SearchElementType } from "../getSearchElements"
import "./style.scss"
import ArrowSVG from "../../../../icons/Arrow.svg"
import { cutStringTOMaxLines } from "./cutStringTOMaxLines"

export const searchElementToJsx = (
    searchElements: SearchElementType,
    titleExecs: RegExpExecArray[],
    contentExecs: RegExpExecArray[]
) => {
    const { parentRouteNames, type } = searchElements
    const titleRouteJsx = <div class="search-route-titles flex items-center">{
        parentRouteNames.map(routeName => {
            return <route-link href={'/'} >{routeName}</route-link>
        }).reduce((element1, element2) => {
            return <>{element1}{ArrowSVG}{element2}</>
        })
    } </div>

    const searchItemsJsx = [...titleExecs, ...contentExecs].slice(0, 2).map((execItem) => {
        return <div class="search-result-text flex direction-column">{() => {
            switch (type) {
                case SearchElementsEnum.code:
                    return cutStringTOMaxLines(execItem)
                case SearchElementsEnum.command:
                    return cutStringTOMaxLines(execItem)
                case SearchElementsEnum.text:
                    return cutStringTOMaxLines(execItem)
            }
        }}</div>
    })

    return searchItemsJsx.length > 0 ? <div class="flex direction-column">{titleRouteJsx}{searchItemsJsx}</div> : <></>
}