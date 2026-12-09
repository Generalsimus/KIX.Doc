import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
import { demoRouter } from "./demo-router";

// The demo uses the stand-in router (see demo-router.tsx): its onNavigate plays the popstate
// listener of the shown code.

const emitCode1 = () => {
    let changes = 0;
    const { Link } = demoRouter("/", () => {
        changes++;
    });

    return <>
        <Link href="/">Home</Link> · <Link href="/page/2">Page 2</Link> · <Link href="/page/3">Page 3</Link>
        <h1>Route changes: {changes}</h1>
    </>;
};

export const routeEventsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_23"]
    }, {
        type: ObjectTypes.description,
        text: ["Text_24"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "popstate.jsx",
        code: `import kix from "kix";

function App() {
  let changes = 0;
  window.addEventListener("popstate", () => {
    changes++;
  });

  return <>
    <route-link href="/">Home</route-link>
    <route-link href="/page/2">Page 2</route-link>
    <route-link href="/page/3">Page 3</route-link>

    <h1>Route changes: {changes}</h1>
  </>;
}

kix(document.body, <App />);`,
        emitCode: emitCode1
    },
]
