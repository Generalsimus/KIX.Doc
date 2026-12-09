import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
import { StringTypeEnum } from "../../../../objects-to-jsx/string-to-jsx";
import { demoRouter, matches } from "./demo-router";

// Demos use the stand-in router (see demo-router.tsx), with its own history; the shown code
// uses the real Router.history and route tags.

const pages = (url: string) => <>
    {matches("/page/1", url) ? <h1>Page 1</h1> : null}
    {matches("/page/2", url) ? <h1>Page 2</h1> : null}
    {matches("/page/3", url) ? <h1>Page 3</h1> : null}
</>;

const emitCode1 = () => {
    const { route, Link } = demoRouter("/page/1");
    return <>
        <Link href="/page/1">Page 1</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        {pages(route.url)}
    </>;
};

const emitCode2 = () => {
    const { route, Link } = demoRouter("/page/1");
    return <>
        <Link href="/page/1" replace={true}>Page 1</Link> · <Link href="/page/2" replace={true}>Page 2</Link> · <Link href="/page/3" replace={true}>Page 3</Link>
        {pages(route.url)}
    </>;
};

const emitCode3 = () => {
    const { route, Link, back, forward } = demoRouter("/page/1");
    return <>
        <button onClick={back}>Back</button> <button onClick={forward}>Forward</button>
        <br />
        <Link href="/page/1">Page 1</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        {pages(route.url)}
    </>;
};

const routes = `    <route-switch path="/page/1" component={<h1>Page 1</h1>} />
    <route-switch path="/page/2" component={<h1>Page 2</h1>} />
    <route-switch path="/page/3" component={<h1>Page 3</h1>} />`;

/** The shown code for a link handler that navigates with `method` (pushState / replaceState). */
const linkCode = (method: string, ts: boolean) => `import kix, { Router } from "kix";

const go = (event${ts ? ": MouseEvent" : ""}, element${ts ? ": HTMLElement" : ""}) => {
  event.preventDefault();
  Router.history.${method}(undefined, "", element.getAttribute("href"));
  window.dispatchEvent(new PopStateEvent("popstate")); // tell KIX the URL changed
};

function App() {
  return <>
    <a href="/page/1" onClick={go}>Page 1</a>
    <a href="/page/2" onClick={go}>Page 2</a>
    <a href="/page/3" onClick={go}>Page 3</a>

${routes}
  </>;
}

kix(document.body, <App />);`;

const tabs = (method: string, emitCode: () => unknown) => ({
    type: ObjectTypes.codeViewTabs as const,
    codes: [
        { typeName: "JavaScript", files: [{ fileName: method + ".jsx", code: linkCode(method, false), emitCode }] },
        { typeName: "TypeScript", files: [{ fileName: method + ".tsx", code: linkCode(method, true), emitCode }] },
    ],
});

const mdn = (name: string) => ({
    type: StringTypeEnum.url as const,
    url: "https://developer.mozilla.org/en-US/docs/Web/API/History/" + name,
    text: ["Router.history." + name + "()"],
});

export const routeToolsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_25"]
    }, {
        type: ObjectTypes.description,
        text: [
            "Text_26",
            {
                type: StringTypeEnum.url,
                url: "https://developer.mozilla.org/en-US/docs/Web/API/History",
                text: ["Text_27"]
            },
            "."
        ]
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: [mdn("pushState"), "Text_28"]
    },
    tabs("pushState", emitCode1),
    [], [],
    {
        type: ObjectTypes.description,
        text: [mdn("replaceState"), "Text_31"]
    },
    tabs("replaceState", emitCode2),
    [], [],
    {
        type: ObjectTypes.description,
        text: [mdn("back"), "Text_34", [], mdn("forward"), "Text_36"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "back-forward.jsx",
        code: `import kix, { Router } from "kix";

function App() {
  return <>
    <button onClick={() => Router.history.back()}>Back</button>
    <button onClick={() => Router.history.forward()}>Forward</button>

    <route-link href="/page/1">Page 1</route-link>
    <route-link href="/page/2">Page 2</route-link>
    <route-link href="/page/3">Page 3</route-link>

${routes}
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode3
    },
]
