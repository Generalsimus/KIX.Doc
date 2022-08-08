import { StringType } from "../../objects-to-jsx/string-to-jsx";
import { DocPageSideBarRouts } from "../../versions/v1/page-data/documentation";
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
    splitContentToString: string[];
    content: string | StringType;
}

export const getSearchElements = (
    documentation: DocPageSideBarRouts,
    parentRouteNames: string[] = [],
    returnValue: SearchElementType[] = []
) => {
    for (const routeName in documentation) {
        const docItem = documentation[routeName];
        if (!docItem) continue

        if ("component" in docItem) {
            const { component } = docItem
            getDocComponentItems(component, [routeName, ...parentRouteNames], returnValue)
        } else {
            getSearchElements(
                docItem,
                [routeName, ...parentRouteNames],
                returnValue
            )
        }

    }
    return returnValue
}