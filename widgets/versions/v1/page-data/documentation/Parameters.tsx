import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";



const emitCode4 = () => {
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
const emitCode5 = () => {
    let currentIndex: number | undefined = undefined
    let names = ["Naomi", "Perry", "Daphne"]
    const HTML = <>
        {names.map((name, index) => {
            return <><a href={`/page/${name}/user`} onClick={(e) => {
                e.preventDefault();
                currentIndex = index
            }}>PAGE {name}</a><br /></>
        })}
        {currentIndex !== undefined && <h1>User: {names[currentIndex]}</h1>}
    </>

    return HTML
}
const emitCode6 = emitCode5
export const parametersDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_21"]
    }, [], {
        type: ObjectTypes.description,
        text: [`Text_22`]
    }, {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n  const { getPathParams } = Router;\r\n  const routePath = \"\/page\/:id\";\r\n  const params = getPathParams(routePath);\r\n\r\n  return <>\r\n    <route-link href=\"\/page\/1\">PADE 1<\/route-link>\r\n    <route-link href=\"\/page\/2\">PADE 2<\/route-link>\r\n    <route-link href=\"\/page\/3\">PADE 3<\/route-link>\r\n\r\n    <route-switch path={routePath} component={<h1>PAGE {params.id} <\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
        emitCode: emitCode4
    }, [], [], {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n\r\n  const { getPathParams } = Router;\r\n  const routePath = \"\/page\/:name\/user\";\r\n  const params = getPathParams(routePath);\r\n\r\n  return <>\r\n    <route-link href=\"\/page\/Naomi\/user\">PAGE Naomi<\/route-link>\r\n    <route-link href=\"\/page\/Perry\/user\">PAGE Perry<\/route-link>\r\n    <route-link href=\"\/page\/Daphne\/user\">PAGE Daphne<\/route-link>\r\n\r\n    <route-switch path={routePath} component={<h1>User: {params.name}<\/h1>} \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
        emitCode: emitCode5
    }, [], [], {
        type: ObjectTypes.description,
        text: [`getGlobalParams() ფუნქცია შესაძლებლობას გაძლევთ აწარმოოთ გლობალური როუტინგის პარამეტრების კონტროლი`]
    }, {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: "import kix, { Router } from \"kix\";\r\n\r\nfunction Routing() {\r\n  const { getGlobalParams } = Router;\r\n  const globalParams = getGlobalParams();\r\n\r\n  return <>\r\n    <route-link href=\"\/page\/Naomi\/user\">PAGE Naomi<\/route-link>\r\n    <route-link href=\"\/page\/Perry\/user\">PAGE Perry<\/route-link>\r\n    <route-link href=\"\/page\/Daphne\/user\">PAGE Daphne<\/route-link>\r\n\r\n    <route-switch\r\n      path={\"\/page\/:name\/user\"}\r\n      component={<h1>User: {globalParams.name}<\/h1>}\r\n    \/>\r\n  <\/>\r\n}\r\n\r\nkix(document.body, <Routing \/>);",
        emitCode: emitCode6
    },
] 