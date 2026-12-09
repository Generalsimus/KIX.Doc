import { useObjectListener } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    function Form() {
        const user = { name: "Naomi", city: "Tbilisi" };
        let log = "Nothing changed yet";

        useObjectListener(user, (object, propertyName, value) => {
            log = propertyName + " changed to " + value;
        });

        return <>
            <input value={user.name} onInput={(event, element) => (user.name = (element as HTMLInputElement).value)} />
            <input value={user.city} onInput={(event, element) => (user.city = (element as HTMLInputElement).value)} />
            <p>{log}</p>
        </>;
    }

    return <Form />;
};

const emitCode2 = () => {
    function Form() {
        const user = { name: "Naomi", city: "Tbilisi" };
        let nameChanges = 0;

        useObjectListener(user, () => {
            nameChanges++;
        }, ["name"]);

        return <>
            <input value={user.name} onInput={(event, element) => (user.name = (element as HTMLInputElement).value)} />
            <input value={user.city} onInput={(event, element) => (user.city = (element as HTMLInputElement).value)} />
            <p>name changed {nameChanges} times (city is not watched)</p>
        </>;
    }

    return <Form />;
};

export const useObjectListenerDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_75"],
    },
    {
        type: ObjectTypes.description,
        text: ["Text_76"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "form.jsx",
        code: `import kix, { useObjectListener } from "kix";

function Form() {
  const user = { name: "Naomi", city: "Tbilisi" };
  let log = "Nothing changed yet";

  useObjectListener(user, (object, propertyName, value) => {
    log = propertyName + " changed to " + value;
  });

  return <>
    <input value={user.name} onInput={(event, element) => (user.name = element.value)} />
    <input value={user.city} onInput={(event, element) => (user.city = element.value)} />
    <p>{log}</p>
  </>;
}

kix(document.body, <Form />);`,
        emitCode: emitCode1,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_102"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "some-keys.jsx",
        code: `import kix, { useObjectListener } from "kix";

function Form() {
  const user = { name: "Naomi", city: "Tbilisi" };
  let nameChanges = 0;

  useObjectListener(user, () => {
    nameChanges++;
  }, ["name"]);

  return <>
    <input value={user.name} onInput={(event, element) => (user.name = element.value)} />
    <input value={user.city} onInput={(event, element) => (user.city = element.value)} />
    <p>name changed {nameChanges} times (city is not watched)</p>
  </>;
}

kix(document.body, <Form />);`,
        emitCode: emitCode2,
    },
]
