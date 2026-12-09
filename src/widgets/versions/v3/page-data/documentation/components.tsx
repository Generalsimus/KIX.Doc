import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    function Greeting() {
        const time = new Date().toLocaleTimeString();
        return <p>Hello! This component ran once, at {time}.</p>;
    }

    return <Greeting />;
};

const emitCode2 = () => {
    class Greeting {
        time = new Date().toLocaleTimeString();

        render() {
            return <p>Hello from a class! It ran once, at {this.time}.</p>;
        }
    }

    return <Greeting />;
};

export const componentsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_10"]
    }, {
        type: ObjectTypes.description,
        text: ["Text_11"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "function.jsx",
        code: `import kix from "kix";

function Greeting() {
  const time = new Date().toLocaleTimeString();
  return <p>Hello! This component ran once, at {time}.</p>;
}

kix(document.body, <Greeting />);`,
        emitCode: emitCode1,
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_12"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "class.jsx",
        code: `import kix from "kix";

class Greeting {
  time = new Date().toLocaleTimeString();

  render() {
    return <p>Hello from a class! It ran once, at {this.time}.</p>;
  }
}

kix(document.body, <Greeting />);`,
        emitCode: emitCode2,
    },
]
