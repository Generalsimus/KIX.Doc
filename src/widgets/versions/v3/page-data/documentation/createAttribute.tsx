import { createAttribute } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    createAttribute("is-error", (element, attributeName, value) => {
        (element as HTMLElement).style.color = value ? "red" : "blue";
    });

    let error = false;
    setInterval(() => (error = !error), 1000);

    return <h3 is-error={error}>{error ? "Something went wrong" : "All good"}</h3>;
};

const emitCode2 = () => {
    createAttribute("upper", (element, attributeName, value) => String(value).toUpperCase(), true);

    let name = "naomi";
    return <>
        <input value={name} onInput={(event, element) => (name = (element as HTMLInputElement).value)} />
        <h3 upper={name}>The upper attribute: look at the element in the inspector</h3>
    </>;
};

export const createAttributeDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_66"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_67", [], [], "Text_69"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "is-error.jsx",
        code: `import kix, { createAttribute } from "kix";

createAttribute("is-error", (element, attributeName, value) => {
  element.style.color = value ? "red" : "blue";
});

let error = false;
setInterval(() => (error = !error), 1000);

kix(document.body, <h3 is-error={error}>{error ? "Something went wrong" : "All good"}</h3>);`,
        emitCode: emitCode1,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_68"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "upper.jsx",
        code: `import kix, { createAttribute } from "kix";

// true: what the handler returns is set as the attribute
createAttribute("upper", (element, attributeName, value) => String(value).toUpperCase(), true);

let name = "naomi";

kix(document.body, <>
  <input value={name} onInput={(event, element) => (name = element.value)} />
  <h3 upper={name}>The upper attribute: look at the element in the inspector</h3>
</>);`,
        emitCode: emitCode2,
    },
]
