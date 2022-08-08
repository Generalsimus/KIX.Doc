import { ObjectItemsTypes, ObjectMultiItemsTypes, ObjectTypes } from "../objects-to-jsx";
import { StringType } from "../objects-to-jsx/string-to-jsx";
import { currentVersionState } from "../versions";
import { DocPageSideBarRouts } from "../versions/v1/page-data/documentation";
import { searchDocsToJsx } from "./serchDocsToJsx";





// export enum searchItemsEnum {
//     text,
//     code,
//     command
// }
// interface SearchObjectsGenericType<T extends searchItemsEnum> {
//     type: T,
//     parentRouteNames: string[]
//     content: string | StringType
//     contentToString: string
//     execsContentString: RegExpExecArray[]
//     sortIndex: number
// }
// export type SearchObjectsTypes = SearchObjectsGenericType<searchItemsEnum.text>
//     | SearchObjectsGenericType<searchItemsEnum.code>
//     | SearchObjectsGenericType<searchItemsEnum.command>

// export const searchToJsx = (searchQuery: string) => {
//     if (!searchQuery) return undefined;

//     const searchTerms = searchQuery
//         .trim()
//         .replace(/\s+/g, " ")
//         .toLowerCase()
//         .split(/\s+/g);
//     const searchRegExp = new RegExp(
//         searchTerms.reduce(
//             (acc, term) => (acc ? `${acc}|(?:${term})` : `(?:${term})`),
//             ""
//         ),
//         "gi"
//     );
//     const items = searchObjectToPreJsxObjectData(
//         getSearchElements(currentVersionState.pagesData.doc, [], searchRegExp),
//         searchRegExp,
//     ).sort((item1, item2) => {
//         return item2.sortIndex - item1.sortIndex
//     }).slice(0, 5)

//     return <div>{searchDocsToJsx(items)}</div>;
// }
// const searchObjectToPreJsxObjectData = (
//     item: SearchItemType | SearchItemType[],
//     searchRegExp: RegExp,
//     returnValue: SearchObjectsTypes[] = []
// ) => {
//     if (item instanceof Array) {
//         item.forEach((element) => {
//             searchObjectToPreJsxObjectData(element, searchRegExp, returnValue)
//         });

//         return returnValue
//     }


//     // SearchObjectsTypes
//     const { docItem } = item
//     switch (docItem.type) {
//         case ObjectTypes.title:
//             returnValue.push(getSearchObjectToPreJsxObject(
//                 searchItemsEnum.text,
//                 docItem.text,
//                 item.parentRouteNames,
//                 searchRegExp,
//             ))
//             break;
//         case ObjectTypes.command:
//             returnValue.push(getSearchObjectToPreJsxObject(
//                 searchItemsEnum.command,
//                 docItem.command,
//                 item.parentRouteNames,
//                 searchRegExp,
//             ))
//             break;
//         // return command(source);
//         case ObjectTypes.description:
//             returnValue.push(getSearchObjectToPreJsxObject(
//                 searchItemsEnum.text,
//                 docItem.text,
//                 item.parentRouteNames,
//                 searchRegExp,
//             ))
//             break;
//         case ObjectTypes.codeView:
//             returnValue.push(getSearchObjectToPreJsxObject(
//                 searchItemsEnum.code,
//                 docItem.code,
//                 item.parentRouteNames,
//                 searchRegExp,
//             ))
//             break;
//         case ObjectTypes.codeViewTabs:
//             for (const codeType of docItem.codes) {
//                 for (const { code } of codeType.files) {
//                     returnValue.push(getSearchObjectToPreJsxObject(
//                         searchItemsEnum.code,
//                         code,
//                         item.parentRouteNames,
//                         searchRegExp,
//                     ));
//                 }

//             }
//             break;
//         // არრაა სერჩში საჭირო
//         // case ObjectTypes.jsx:
//         // break;

//     }

//     return returnValue
// }
// const getSearchObjectToPreJsxObject = (
//     type: searchItemsEnum,
//     content: SearchObjectsTypes["content"],
//     parentRouteNames: SearchObjectsTypes["parentRouteNames"],
//     searchRegExp: RegExp
// ): SearchObjectsGenericType<searchItemsEnum> => {
//     const routeNamesSortIndex = getAllExecs(parentRouteNames.join(" "), searchRegExp).length * 2
//     // console.log("🚀 --> file: utils.tsx --> line 125 --> routeNamesSortIndex", getAllExecs(parentRouteNames.join(" "), searchRegExp), routeNamesSortIndex);
//     const contentToString = StringObjectToString(content);
//     const matchContentString = getAllExecs(contentToString, searchRegExp);


//     return {
//         type: type,
//         parentRouteNames: parentRouteNames,
//         contentToString: contentToString,
//         sortIndex: routeNamesSortIndex + matchContentString.length,
//         execsContentString: matchContentString,
//         content: content,
//     }
// }

// const getAllExecs = (text: string, regex: RegExp): RegExpExecArray[] => {
//     let re = new RegExp(regex),
//         str = text,
//         returnValue: RegExpExecArray[] = [],
//         match: RegExpExecArray | null = null;
//     while (match = re.exec(str)) {
//         if (match) {
//             returnValue.push(match);
//         }
//     }
//     return returnValue
// }

// const StringObjectToString = (stringObject: StringType | string): string => {
//     if (typeof stringObject === 'string') {
//         return stringObject
//     }
//     return stringObject.map(item => {
//         if (typeof item === "string") {
//             return item
//         }
//         if (item instanceof Array) {
//             return StringObjectToString(item)
//         }
//         return item.text
//     }).join("")
// }
// interface SearchItemType {
//     parentRouteNames: string[],
//     docItem: ObjectItemsTypes
// }
// const getSearchElements = (
//     documentation: DocPageSideBarRouts,
//     parentRouteNames: string[] = [],
//     searchRegExp: RegExp,
//     returnValue: SearchItemType[] = []
// ) => {
//     for (const routeName in documentation) {
//         const docItem = documentation[routeName];
//         if (!docItem) continue

//         if ("component" in docItem) {
//             const { component } = docItem
//             docItemsToSearchObject(component, [routeName, ...parentRouteNames], returnValue)
//         } else {
//             getSearchElements(
//                 docItem,
//                 [routeName, ...parentRouteNames],
//                 searchRegExp,
//                 returnValue
//             )
//         }

//     }
//     return returnValue
// }


// const docItemsToSearchObject = (
//     sources: ObjectMultiItemsTypes,
//     parentRouteNames: string[] = [],
//     returnValue: SearchItemType[] = []
// ) => {
//     for (const docItem of sources) {
//         if (docItem instanceof Array) {
//             docItemsToSearchObject(docItem, parentRouteNames, returnValue)
//         } else {
//             returnValue.push({
//                 parentRouteNames,
//                 docItem
//             })
//         }
//     }

//     return returnValue
// }
