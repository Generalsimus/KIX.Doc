import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    let todos = [{ text: "Learn KIX" }, { text: "Build an app" }];
    let next = 1;

    return <>
        <button onClick={() => (todos = [...todos, { text: "New todo " + next++ }])}>add</button>
        <button onClick={() => (todos = todos.slice(1))}>remove first</button>
        <button onClick={() => (todos = todos.slice().reverse())}>reverse</button>
        <button onClick={() => todos.length && (todos[0].text += "!")}>change first</button>
        <ul>{todos.map((todo) => <li>{todo.text}</li>)}</ul>
    </>;
};

export const listsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_90"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_91", [], [], "Text_92"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "todos.jsx",
        code: `import kix from "kix";

let todos = [{ text: "Learn KIX" }, { text: "Build an app" }];
let next = 1;

kix(document.body, <>
  <button onClick={() => (todos = [...todos, { text: "New todo " + next++ }])}>add</button>
  <button onClick={() => (todos = todos.slice(1))}>remove first</button>
  <button onClick={() => (todos = todos.slice().reverse())}>reverse</button>
  <button onClick={() => todos.length && (todos[0].text += "!")}>change first</button>
  <ul>{todos.map((todo) => <li>{todo.text}</li>)}</ul>
</>);`,
        emitCode: emitCode1,
    },
]
