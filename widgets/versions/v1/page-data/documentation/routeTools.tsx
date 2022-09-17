import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
import { StringTypeEnum } from "../../../../objects-to-jsx/string-to-jsx";



const emitCode1 = () => {
    let currentIndex = 1
    const HTML = <>
        {[1, 2, 3].map((index) => {
            return <a href={"/page/" + index} onClick={(e) => {
                e.preventDefault();
                currentIndex = index
            }}> PAGE {index}</a>
        })}
        <h1>PAGE {currentIndex}</h1>
    </>
    return HTML
}
export const routeToolsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_25"]
    },
    {
        type: ObjectTypes.description,
        text: [`Text_26`,
            {
                type: StringTypeEnum.url,
                url: "https://developer.mozilla.org/en-US/docs/Web/API/History",
                text: ['Text_27']
            }
        ]
    }, [], [], {
        type: ObjectTypes.description,
        text: [`Text_28`,
            {
                type: StringTypeEnum.url,
                url: "https://developer.mozilla.org/en-US/docs/Web/API/History/pushState",
                text: ['.pushState()']
            },
            `Text_29`, [],
            `Text_30`
        ]
    }, {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: '1.tsx',
                        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n  const { history } = Router\r\n  const routePush = (event, element) => {\r\n    event.preventDefault();\r\n    history.pushState(undefined, \"\", element.getAttribute(\"href\"));\r\n    window.dispatchEvent(new CustomEvent(\"popstate\"));\r\n  };\r\n  return <>\r\n    <a href=\"\/page\/1\" onClick={routePush}>PADE 1<\/a>\r\n    <a href=\"\/page\/2\" onClick={routePush}>PADE 2<\/a>\r\n    <a href=\"\/page\/3\" onClick={routePush}>PADE 3<\/a>\r\n\r\n    <route-switch path=\"\/page\/1\" component={<h1>PAGE 1<\/h1>} \/>\r\n    <route-switch path=\"\/page\/2\" component={<h1>PAGE 2<\/h1>} \/>\r\n    <route-switch path=\"\/page\/3\" component={<h1>PAGE 3<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
                        emitCode: emitCode1

                    }
                ]
            },
            {
                typeName: "Typescript",
                files: [
                    {
                        fileName: '2.tsx',
                        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n  const { history } = Router\r\n  const routePush = (event: MouseEvent, element: HTMLElement) => {\r\n    event.preventDefault();\r\n    history.pushState(undefined, \"\", element.getAttribute(\"href\"));\r\n    window.dispatchEvent(new CustomEvent(\"popstate\"));\r\n  };\r\n  return <>\r\n    <a href=\"\/page\/1\" onClick={routePush}>PADE 1<\/a>\r\n    <a href=\"\/page\/2\" onClick={routePush}>PADE 2<\/a>\r\n    <a href=\"\/page\/3\" onClick={routePush}>PADE 3<\/a>\r\n\r\n    <route-switch path=\"\/page\/1\" component={<h1>PAGE 1<\/h1>} \/>\r\n    <route-switch path=\"\/page\/2\" component={<h1>PAGE 2<\/h1>} \/>\r\n    <route-switch path=\"\/page\/3\" component={<h1>PAGE 3<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
                        emitCode: emitCode1
                    }
                ]
            }
        ]
    }, [], [], {
        type: ObjectTypes.description,
        text: [`Text_31`,
            {
                type: StringTypeEnum.url,
                url: "https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState",
                text: ['.replaceState()']
            },
            `Text_32`, [],
            `Text_33`
        ]
    }, {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: '1.tsx',
                        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n  const { history } = Router\r\n  const routeReplace = (event, element) => {\r\n    event.preventDefault();\r\n    history.replaceState(undefined, \"\", element.getAttribute(\"href\"));\r\n    window.dispatchEvent(new CustomEvent(\"popstate\"));\r\n  };\r\n  return <>\r\n    <a href=\"\/page\/1\" onClick={routeReplace}>PADE 1<\/a>\r\n    <a href=\"\/page\/2\" onClick={routeReplace}>PADE 2<\/a>\r\n    <a href=\"\/page\/3\" onClick={routeReplace}>PADE 3<\/a>\r\n\r\n    <route-switch path=\"\/page\/1\" component={<h1>PAGE 1<\/h1>} \/>\r\n    <route-switch path=\"\/page\/2\" component={<h1>PAGE 2<\/h1>} \/>\r\n    <route-switch path=\"\/page\/3\" component={<h1>PAGE 3<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
                        emitCode: emitCode1

                    }
                ]
            },
            {
                typeName: "Typescript",
                files: [
                    {
                        fileName: '2.tsx',
                        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n  const { history } = Router\r\n  const routeReplace = (event: MouseEvent, element: HTMLElement) => {\r\n    event.preventDefault();\r\n    history.replaceState(undefined, \"\", element.getAttribute(\"href\"));\r\n    window.dispatchEvent(new CustomEvent(\"popstate\"));\r\n  };\r\n  return <>\r\n    <a href=\"\/page\/1\" onClick={routeReplace}>PADE 1<\/a>\r\n    <a href=\"\/page\/2\" onClick={routeReplace}>PADE 2<\/a>\r\n    <a href=\"\/page\/3\" onClick={routeReplace}>PADE 3<\/a>\r\n\r\n    <route-switch path=\"\/page\/1\" component={<h1>PAGE 1<\/h1>} \/>\r\n    <route-switch path=\"\/page\/2\" component={<h1>PAGE 2<\/h1>} \/>\r\n    <route-switch path=\"\/page\/3\" component={<h1>PAGE 3<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
                        emitCode: emitCode1
                    }
                ]
            }

        ]
    }, [], [], {
        type: ObjectTypes.description,
        text: [`Text_34`,
            {
                type: StringTypeEnum.url,
                url: "https://developer.mozilla.org/en-US/docs/Web/API/History/back",
                text: ['.back()']
            },
            `Text_35`,
        ]
    },
    {
        type: ObjectTypes.codeView,
        fileName: "3.tsx",
        code: "import kix, { Router } from \"kix\"\r\n\r\nfunction Routing() {\r\n  const { history } = Router\r\n\r\n  const routeBack = () => {\r\n    history.back();\r\n  }\r\n  return <>\r\n    <button onClick={routeBack}>Back History<\/button>\r\n    <br \/>\r\n    <route-link href=\"\/page\/1\" >PADE 1<\/route-link>\r\n    <route-link href=\"\/page\/2\" >PADE 2<\/route-link>\r\n    <route-link href=\"\/page\/3\" >PADE 3<\/route-link>\r\n\r\n\r\n    <route-switch path=\"\/page\/1\" component={<h1>PAGE 1<\/h1>} \/>\r\n    <route-switch path=\"\/page\/2\" component={<h1>PAGE 2<\/h1>} \/>\r\n    <route-switch path=\"\/page\/3\" component={<h1>PAGE 3<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",

    }, [], [], {
        type: ObjectTypes.description,
        text: [`Text_36`,
            {
                type: StringTypeEnum.url,
                url: "https://developer.mozilla.org/en-US/docs/Web/API/History/forward",
                text: ['.forward()']
            },
            `Text_37`,
        ]
    },
    {
        type: ObjectTypes.codeView,
        fileName: "3.tsx",
        code: "import kix, { Router } from \"kix\"\r\n\r\nfunction Routing() {\r\n  const { history } = Router\r\n\r\n  const routeForward = () => {\r\n    history.forward();\r\n  }\r\n  return <>\r\n    <button onClick={routeForward}>Forward History<\/button>\r\n    <br \/>\r\n    <route-link href=\"\/page\/1\" >PADE 1<\/route-link>\r\n    <route-link href=\"\/page\/2\" >PADE 2<\/route-link>\r\n    <route-link href=\"\/page\/3\" >PADE 3<\/route-link>\r\n\r\n\r\n    <route-switch path=\"\/page\/1\" component={<h1>PAGE 1<\/h1>} \/>\r\n    <route-switch path=\"\/page\/2\" component={<h1>PAGE 2<\/h1>} \/>\r\n    <route-switch path=\"\/page\/3\" component={<h1>PAGE 3<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);"

    },
]
