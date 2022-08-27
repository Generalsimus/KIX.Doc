import { ObjectMultiItemsTypes, ObjectTypes } from "../../objects-to-jsx";
import { SearchElementsEnum, SearchElementType } from "./getSearchElements";
import { StringObjectToString } from "./StringObjectToString";

export const getDocComponentItems = (
    component: ObjectMultiItemsTypes,
    parentRouteNames: string[] = [],
    returnValue: SearchElementType[] = [],
    pageIndex: number
) => {
    const pusher = (
        addLIst: SearchElementType[],
        element: Omit<SearchElementType, "pageIndex" | "splitContentToString" | "joinedParentRouteNames" | "contentToString">
    ) => {
        const { content, parentRouteNames } = element
        const contentToString = StringObjectToString(content);

        addLIst.push({
            ...element,
            joinedParentRouteNames: parentRouteNames.join(" "),
            contentToString: contentToString,
            splitContentToString: contentToString.split("\n"),
            pageIndex
        })
    }
    for (const element of component) {
        if (element instanceof Array) {
            getDocComponentItems(element, parentRouteNames, returnValue, pageIndex);
        } else {

            switch (element.type) {
                case ObjectTypes.title:
                    pusher(returnValue, {
                        type: SearchElementsEnum.text,
                        parentRouteNames: parentRouteNames,
                        content: element.text
                    })
                    break;
                case ObjectTypes.command:
                    pusher(returnValue, {
                        type: SearchElementsEnum.command,
                        parentRouteNames: parentRouteNames,
                        content: element.command
                    })
                    break;
                case ObjectTypes.description:
                    pusher(returnValue, {
                        type: SearchElementsEnum.text,
                        parentRouteNames: parentRouteNames,
                        content: element.text
                    })
                    break;
                case ObjectTypes.codeView:
                    pusher(returnValue, {
                        type: SearchElementsEnum.code,
                        parentRouteNames: parentRouteNames,
                        content: element.code
                    })

                    break;
                case ObjectTypes.codeViewTabs:
                    for (const codeType of element.codes) {
                        for (const { code } of codeType.files) {
                            pusher(returnValue, {
                                type: SearchElementsEnum.code,
                                parentRouteNames: parentRouteNames,
                                content: code
                            })
                        }

                    }
                    break;

            }

        }
    }

    return returnValue
}

