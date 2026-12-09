// import { DocPageSideBarRouts } from "../../.."
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx"
import { componentsDocs } from "./components"
import { createAttributeDocs } from "./createAttribute"
import { createElementDocs } from "./createElement"
import { routeEventsDocs } from "./routeEvents"
import { introductionDocs } from "./introduction"
import { parametersDocs } from "./Parameters"
import { propsDocs } from "./props"
import { quickStartDocs } from "./quick-start"
import { routeToolsDocs } from "./routeTools"
import { routingDocs } from "./routing"
import { useListenerDocs } from "./useListener"
import { eventsDocs } from "./events"
import { goodToKnowDocs } from "./good-to-know"
import { listsDocs } from "./lists"
import { attributesDocs } from "./attributes"
import { useObjectListenerDocs } from "./useObjectListener"





export type DocPageSideBarRouts = {
    [pageName: string]: Omit<DocPageSideBarRouts, "component"> | {
        component: ObjectMultiItemsTypes
    } | undefined
}


export const docPageData: DocPageSideBarRouts = {
    "Getting Started": {
        "Quick Start": {
            component: quickStartDocs
        },
        "Introduction": {
            component: introductionDocs
        },
        "Good to Know": {
            component: goodToKnowDocs
        }
    },
    "Structure": {
        "Components": {
            component: componentsDocs,
        },
        "Props": {
            component: propsDocs,
        },
        "Events": {
            component: eventsDocs,
        },
        "Lists": {
            component: listsDocs,
        },
        "Attributes": {
            component: attributesDocs,
        }
    },
    "Routing and Navigation": {
        "Routing": {
            component: routingDocs,
        },
        "Parameters": {
            component: parametersDocs,
        },
        "Route Events": {
            component: routeEventsDocs,
        },
        "Tools": {
            component: routeToolsDocs,
        }
    },
    "API Reference": {
        "useListener()": {
            component: useListenerDocs
        },
        "useObjectListener()": {
            component: useObjectListenerDocs
        },
        "createElement()": {
            component: createElementDocs
        },
        "createAttribute()": {
            component: createAttributeDocs
        }
    }

}
// createAttribute("size", (node, attributeName, value, setAttribute) => {
//     console.log({
//         node, attributeName, value, setAttribute
//     })
//     return value
// }, true);

// let inc = 0
// createElement