import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    let busy = false;
    let size = 16;

    return <>
        <button onClick={() => (busy = !busy)}>toggle busy</button>
        <button onClick={() => (size += 4)}>bigger</button>
        <button disabled={busy}>{busy ? "disabled" : "enabled"}</button>
        <p style={{ color: busy ? "gray" : "green", "font-size": size + "px" }}>
            Styled text
        </p>
    </>;
};

export const attributesDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_93"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_94", [], [], "Text_95", [], [], "Text_96"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "attributes.jsx",
        code: `import kix from "kix";

let busy = false;
let size = 16;

kix(document.body, <>
  <button onClick={() => (busy = !busy)}>toggle busy</button>
  <button onClick={() => (size += 4)}>bigger</button>
  <button disabled={busy}>{busy ? "disabled" : "enabled"}</button>
  <p style={{ color: busy ? "gray" : "green", "font-size": size + "px" }}>
    Styled text
  </p>
</>);`,
        emitCode: emitCode1,
    },
]
