import { Component } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    let count = 0;
    const user = { name: "Naomi", visits: 0 };

    setInterval(() => {
        count++;
        user.visits++;
    }, 1000);

    return <>
        <h3>Count: {count}</h3>
        <h3>{user.name} visited {user.visits} times</h3>
    </>;
};

const emitCode2 = () => {
    function Clock(props: { seconds: number }) {
        return <h3>Seconds: {props.seconds}</h3>;
    }

    let seconds = 0;
    setInterval(() => seconds++, 1000);

    return <Clock seconds={seconds} />;
};

const emitCode3 = () => {
    class Clock extends Component<{ seconds: number }> {
        render() {
            return <h3>Seconds: {this.seconds}</h3>;
        }
    }

    let seconds = 0;
    setInterval(() => seconds++, 1000);

    return <Clock seconds={seconds} />;
};

export const introductionDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_58"],
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: ["Text_53", [], [], "Text_54", [], [], "Text_55"],
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_56"],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "state.jsx",
        code: `import kix from "kix";

let count = 0;
const user = { name: "Naomi", visits: 0 };

setInterval(() => {
  count++;        // updates the first <h3>
  user.visits++;  // updates the second <h3>
}, 1000);

kix(document.body, <>
  <h3>Count: {count}</h3>
  <h3>{user.name} visited {user.visits} times</h3>
</>);`,
        emitCode: emitCode1
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_57"],
    },
    {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: "props.jsx",
                        code: `import kix from "kix";

function Clock(props) {
  return <h3>Seconds: {props.seconds}</h3>;
}

let seconds = 0;
setInterval(() => seconds++, 1000);

kix(document.body, <Clock seconds={seconds} />);`,
                        emitCode: emitCode2
                    }
                ]
            },
            {
                typeName: "TypeScript",
                files: [
                    {
                        fileName: "props.tsx",
                        code: `import kix from "kix";

function Clock(props: { seconds: number }) {
  return <h3>Seconds: {props.seconds}</h3>;
}

let seconds = 0;
setInterval(() => seconds++, 1000);

kix(document.body, <Clock seconds={seconds} />);`,
                        emitCode: emitCode2
                    }
                ]
            }
        ]
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_80"],
    },
    {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: "class.jsx",
                        code: `import kix from "kix";

class Clock {
  render() {
    return <h3>Seconds: {this.seconds}</h3>;
  }
}

let seconds = 0;
setInterval(() => seconds++, 1000);

kix(document.body, <Clock seconds={seconds} />);`,
                        emitCode: emitCode3
                    }
                ]
            },
            {
                typeName: "TypeScript",
                files: [
                    {
                        fileName: "class.tsx",
                        code: `import kix, { Component } from "kix";

class Clock extends Component<{ seconds: number }> {
  render() {
    return <h3>Seconds: {this.seconds}</h3>;
  }
}

let seconds = 0;
setInterval(() => seconds++, 1000);

kix(document.body, <Clock seconds={seconds} />);`,
                        emitCode: emitCode3
                    }
                ]
            }
        ]
    }
]
