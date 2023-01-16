import { StringType } from "../../objects-to-jsx/string-to-jsx";
import { DocPageSideBarRouts } from "../../versions/v3/page-data/documentation";
import { getDocComponentItems } from "./getDocComponentItems";

export enum SearchElementsEnum {
    text,
    code,
    command
}

export interface SearchElementType {
    type: SearchElementsEnum,
    parentRouteNames: string[],
    joinedParentRouteNames: string,
    contentToString: string;
    pageIndex: number;
    splitContentToString: string[];
    content: string | StringType;
}

export const getSearchElements = (
    documentation: DocPageSideBarRouts,
    parentRouteNames: string[] = [],
    returnValue: SearchElementType[] = [],
    pageIndex = 0
) => {
    for (const routeName in documentation) {
        const docItem = documentation[routeName];
        if (!docItem) continue

        if ("component" in docItem) {
            const { component } = docItem
            getDocComponentItems(component, [...parentRouteNames, routeName], returnValue, pageIndex);
        } else {
            getSearchElements(
                docItem,
                [...parentRouteNames, routeName],
                returnValue,
                pageIndex
            )
        }
        pageIndex++;
    }
    return returnValue
}