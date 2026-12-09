import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    let info = "Click the box";

    return <>
        <div onClick={(event, element) => {
            info = event.type + " on <" + element.tagName.toLowerCase() + ">";
        }}>
            Click me
        </div>
        <p>{info}</p>
    </>;
};

const emitCode2 = () => {
    let value = "Type here";

    return <>
        <h3>{value}</h3>
        <input type="text" value={value} onInput={(event, element) => {
            value = (element as HTMLInputElement).value;
        }} />
    </>;
};

export const eventsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_59"],
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_60"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "click.jsx",
        code: `import kix from "kix";

let info = "Click the box";

kix(document.body, <>
  <div onClick={(event, element) => {
    info = event.type + " on <" + element.tagName.toLowerCase() + ">";
  }}>
    Click me
  </div>
  <p>{info}</p>
</>);`,
        emitCode: emitCode1,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_61"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "input.jsx",
        code: `import kix from "kix";

let value = "Type here";

kix(document.body, <>
  <h3>{value}</h3>
  <input type="text" value={value} onInput={(event, element) => {
    value = element.value;
  }} />
</>);`,
        emitCode: emitCode2,
    },
];
