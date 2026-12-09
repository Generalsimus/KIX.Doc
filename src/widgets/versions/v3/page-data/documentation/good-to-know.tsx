import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    let items = ["a", "b"];

    return <>
        <button onClick={() => {
            items.push("x"); // not assigned: no update
        }}>push only</button>
        <button onClick={() => {
            items = [...items, "y"]; // assigned: updates
        }}>assign</button>
        <p>{items.join(", ")}</p>
    </>;
};

const emitCode2 = () => {
    const user = { name: "Naomi", profile: undefined as { city: string } | undefined };

    return <>
        <button onClick={() => (user.profile = { city: "Tbilisi" })}>add profile</button>
        <p>{user.name}: {user.profile?.city ?? "no profile yet"}</p>
    </>;
};

export const goodToKnowDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_81"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_82"],
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_83"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "assign.jsx",
        code: `import kix from "kix";

let items = ["a", "b"];

kix(document.body, <>
  <button onClick={() => {
    items.push("x"); // not assigned: no update
  }}>push only</button>
  <button onClick={() => {
    items = [...items, "y"]; // assigned: updates
  }}>assign</button>
  <p>{items.join(", ")}</p>
</>);`,
        emitCode: emitCode1
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_84"],
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_85", [], [], "Text_86"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "missing.jsx",
        code: `import kix from "kix";

// profile exists from the start
const user = { name: "Naomi", profile: undefined };

kix(document.body, <>
  <button onClick={() => (user.profile = { city: "Tbilisi" })}>add profile</button>
  <p>{user.name}: {user.profile?.city ?? "no profile yet"}</p>
</>);`,
        emitCode: emitCode2
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_87", [], [], "Text_88", [], [], "Text_89"],
    },
]
