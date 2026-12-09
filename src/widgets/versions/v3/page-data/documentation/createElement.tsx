import { createElement } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    createElement("fancy-title", (state, tagName) => {
        return <h1>✨ {state[tagName]} ✨</h1>;
    });

    return <fancy-title>Hello KIX</fancy-title>;
};

const emitCode2 = () => {
    createElement("counter-view", (state) => {
        return <h2>Index: {state.index}</h2>;
    });

    let index = 0;
    setInterval(() => index++, 1000);

    return <counter-view index={index} />;
};

export const createElementDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_63"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_64"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "children.jsx",
        code: `import kix, { createElement } from "kix";

createElement("fancy-title", (state, tagName) => {
  // the children are under the tag name
  return <h1>✨ {state[tagName]} ✨</h1>;
});

kix(document.body, <fancy-title>Hello KIX</fancy-title>);`,
        emitCode: emitCode1,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_65"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "attributes.jsx",
        code: `import kix, { createElement } from "kix";

createElement("counter-view", (state) => {
  return <h2>Index: {state.index}</h2>;
});

let index = 0;
setInterval(() => index++, 1000);

kix(document.body, <counter-view index={index} />);`,
        emitCode: emitCode2,
    },
]
