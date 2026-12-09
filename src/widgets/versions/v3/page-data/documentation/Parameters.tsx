import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
import { demoRouter, matches } from "./demo-router";

// Demos use the stand-in router (see demo-router.tsx); the shown code uses the real one.

const emitCode1 = () => {
    const { route, Link } = demoRouter("/page/1");
    return <>
        <Link href="/page/1">Page 1</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        {matches("/page", route.url) ? <h1>Page {route.url.split("/")[2]}</h1> : null}
    </>;
};

const emitCode2 = () => {
    const { route, Link } = demoRouter("/user/Naomi");
    return <>
        <Link href="/user/Naomi">Naomi</Link> · <Link href="/user/Perry">Perry</Link> · <Link href="/user/Daphne">Daphne</Link>
        {matches("/user", route.url) ? <h1>User: {route.url.split("/")[2]}</h1> : null}
    </>;
};

export const parametersDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_21"]
    }, {
        type: ObjectTypes.description,
        text: ["Text_22"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "params.jsx",
        code: `import kix, { Router } from "kix";

function App() {
  const path = "/page/:id";
  const params = Router.getPathParams(path); // live: updates on navigation

  return <>
    <route-link href="/page/1">Page 1</route-link>
    <route-link href="/page/2">Page 2</route-link>
    <route-link href="/page/3">Page 3</route-link>

    <route-switch path={path} component={<h1>Page {params.id}</h1>} />
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode1
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_62"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "global-params.jsx",
        code: `import kix, { Router } from "kix";

function App() {
  const params = Router.getGlobalParams(); // the params of every route that matches now

  return <>
    <route-link href="/user/Naomi">Naomi</route-link>
    <route-link href="/user/Perry">Perry</route-link>
    <route-link href="/user/Daphne">Daphne</route-link>

    <route-switch path="/user/:name" component={<h1>User: {params.name}</h1>} />
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode2
    },
]
