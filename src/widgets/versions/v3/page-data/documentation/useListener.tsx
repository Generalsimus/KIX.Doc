import { useListener } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    function Clicks() {
        const state = { clicks: 0 };
        let log = "No clicks yet";

        useListener(state, "clicks", (value, propertyName, object) => {
            log = propertyName + " changed to " + value;
        });

        return <>
            <button onClick={() => state.clicks++}>Click</button>
            <h2>Clicks: {state.clicks}</h2>
            <p>{log}</p>
        </>;
    }

    return <Clicks />;
};

const emitCode2 = () => {
    function Ticks() {
        const state = { ticks: 0 };
        setInterval(() => state.ticks++, 500);

        let even = 0;
        useListener(state, "ticks", (value) => {
            if (value % 2 === 0) even++;
        });

        return <>
            <h2>Ticks: {state.ticks}</h2>
            <h2>Even ticks: {even}</h2>
        </>;
    }

    return <Ticks />;
};

const emitCode3 = () => {
    let last: unknown = "";

    function Ticks() {
        const state = { ticks: 0 };
        setInterval(() => state.ticks++, 500);

        let heard = 0;
        const listener = useListener(state, "ticks", () => {
            heard++;
        });

        return <>
            <button onClick={() => listener.close()}>Pause</button>
            <button onClick={() => listener.open()}>Resume</button>
            <h2>Ticks: {state.ticks}</h2>
            <h2>Heard by the listener: {heard}</h2>
            <button onClick={() => (last = listener.getValue())}>getValue()</button> {last}
        </>;
    }

    return <Ticks />;
};

export const useListenerDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_38"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_98"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "clicks.jsx",
        code: `import kix, { useListener } from "kix";

function Clicks() {
  const state = { clicks: 0 };
  let log = "No clicks yet";

  useListener(state, "clicks", (value, propertyName, object) => {
    log = propertyName + " changed to " + value;
  });

  return <>
    <button onClick={() => state.clicks++}>Click</button>
    <h2>Clicks: {state.clicks}</h2>
    <p>{log}</p>
  </>;
}

kix(document.body, <Clicks />);`,
        emitCode: emitCode1,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_99"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "even.jsx",
        code: `import kix, { useListener } from "kix";

function Ticks() {
  const state = { ticks: 0 };
  setInterval(() => state.ticks++, 500);

  let even = 0;
  useListener(state, "ticks", (value) => {
    if (value % 2 === 0) even++;
  });

  return <>
    <h2>Ticks: {state.ticks}</h2>
    <h2>Even ticks: {even}</h2>
  </>;
}

kix(document.body, <Ticks />);`,
        emitCode: emitCode2,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_100"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "pause.jsx",
        code: `import kix, { useListener } from "kix";

let last = "";

function Ticks() {
  const state = { ticks: 0 };
  setInterval(() => state.ticks++, 500);

  let heard = 0;
  const listener = useListener(state, "ticks", () => {
    heard++;
  });

  return <>
    <button onClick={() => listener.close()}>Pause</button>
    <button onClick={() => listener.open()}>Resume</button>
    <h2>Ticks: {state.ticks}</h2>
    <h2>Heard by the listener: {heard}</h2>
    <button onClick={() => (last = listener.getValue())}>getValue()</button> {last}
  </>;
}

kix(document.body, <Ticks />);`,
        emitCode: emitCode3,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_101"],
    },
]
