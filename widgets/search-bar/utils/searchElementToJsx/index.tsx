import { SearchElementsEnum, SearchElementType } from "../getSearchElements"
import "./style.scss"
import ArrowSVG from "../../../../icons/Arrow.svg.jsx"
import { cutStringTOMaxChars } from "./cutStringTOMaxChars"

export const searchElementToJsx = (
    searchElements: SearchElementType,
    titleExecs: RegExpExecArray[],
    contentExecs: RegExpExecArray[],
    routePath: string,
) => {
    const { parentRouteNames, type } = searchElements
    const titleRouteJsx = <div class="search-route-titles flex items-center">{
        parentRouteNames.map(routeName => {
            return <route-link href={routePath} autofocus onMousedown={(e) => {
                e.preventDefault();
                e.stopPropagation()
            }}>{routeName}</route-link>
        }).reduce((element1, element2) => {
            return <>{element1}{ArrowSVG}{element2}</>
        })
    } </div>

    const searchItemsJsx = Object.values([...titleExecs, ...contentExecs].sort((item1, item2) => {
        return item2.length - item1.length
    }).slice(0, 2).reduce((a, b) => {
        a[getPositionOfLine(b.index, b.input)] = b
        return a
    }, {} as Record<number, RegExpExecArray>)).map((execItem) => {
        switch (type) {
            case SearchElementsEnum.code:
                return cutStringTOMaxChars(execItem)
            case SearchElementsEnum.command:
                return cutStringTOMaxChars(execItem)
            case SearchElementsEnum.text:
                return cutStringTOMaxChars(execItem)
        }
    }).map(item => {
        return <div class="search-result-text flex direction-column">{item}</div>
    })


    return searchItemsJsx.length > 0 ? <div class="flex direction-column">{titleRouteJsx}{searchItemsJsx}</div> : <></>
}
const getPositionOfLine = (position: number, content: string) => {
    return content.substring(0, position).split("\n").length
}