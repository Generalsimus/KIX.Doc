import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
import { demoRouter, matches } from "./demo-router";

// The demos below use a stand-in for <route-link> (see demo-router.tsx): a real one would
// change this site's URL. They follow the same rules as the code shown next to them.

const emitCode1 = () => {
    const { route, Link } = demoRouter("/");
    return <>
        <Link href="/">Home</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        {matches("/", route.url) ? <h1>Home</h1> : null}
        {matches("/page/2", route.url) ? <h1>Page 2</h1> : null}
        {matches("/page/3", route.url) ? <h1>Page 3</h1> : null}
    </>;
};

const emitCode2 = () => {
    const { route, Link } = demoRouter("/");
    return <>
        <Link href="/">Home</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        {matches("/", route.url, true) ? <h1>Home</h1> : null}
        {matches("/page/2", route.url) ? <h1>Page 2</h1> : null}
        {matches("/page/3", route.url) ? <h1>Page 3</h1> : null}
    </>;
};

const emitCode3 = () => {
    const { route, Link } = demoRouter("/page/2");
    return <>
        <Link href="/page/1">Page 1</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        {matches("/page/2", route.url) ? <h1>Page 2</h1> : matches("/page/3", route.url) ? <h1>Page 3</h1> : <div>Not found</div>}
    </>;
};

const links = `    <route-link href="/">Home</route-link>
    <route-link href="/page/2">Page 2</route-link>
    <route-link href="/page/3">Page 3</route-link>`;

export const routingDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_17"]
    }, {
        type: ObjectTypes.description,
        text: ["Text_18"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "routing.jsx",
        code: `import kix from "kix";

function App() {
  return <>
${links}

    <route-switch path="/" component={<h1>Home</h1>} />
    <route-switch path="/page/2" component={<h1>Page 2</h1>} />
    <route-switch path="/page/3" component={<h1>Page 3</h1>} />
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode1
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_19"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "unique.jsx",
        code: `import kix from "kix";

function App() {
  return <>
${links}

    <route-switch path="/" unique={true} component={<h1>Home</h1>} />
    <route-switch path="/page/2" component={<h1>Page 2</h1>} />
    <route-switch path="/page/3" component={<h1>Page 3</h1>} />
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode2
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_20"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "not-found.jsx",
        code: `import kix from "kix";

function App() {
  return <>
    <route-link href="/page/1">Page 1</route-link>
    <route-link href="/page/2">Page 2</route-link>
    <route-link href="/page/3">Page 3</route-link>

    <route-block ifEmptyComponent={<div>Not found</div>}>
      <route-switch path="/page/2" component={<h1>Page 2</h1>} />
      <route-switch path="/page/3" component={<h1>Page 3</h1>} />
    </route-block>
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode3
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_97"]
    },
]
