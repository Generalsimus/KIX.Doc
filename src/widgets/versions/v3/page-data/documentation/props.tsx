import { Component } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

const emitCode1 = () => {
    function ShowIndex(props: { index: number }) {
        return <h1>Index: {props.index}</h1>;
    }

    let index = 0;
    setInterval(() => index++, 1000);

    return <ShowIndex index={index} />;
};

const emitCode2 = () => {
    class ShowIndex extends Component<{ index: number }> {
        render() {
            return <h1>Index: {this.index}</h1>;
        }
    }

    let index = 0;
    setInterval(() => index++, 1000);

    return <ShowIndex index={index} />;
};

export const propsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_13"]
    }, {
        type: ObjectTypes.description,
        text: ["Text_14"]
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_15"]
    }, {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: "props.jsx",
                        code: `import kix from "kix";

function ShowIndex(props) {
  return <h1>Index: {props.index}</h1>;
}

let index = 0;
setInterval(() => index++, 1000);

kix(document.body, <ShowIndex index={index} />);`,
                        emitCode: emitCode1
                    }
                ]
            },
            {
                typeName: "TypeScript",
                files: [
                    {
                        fileName: "props.tsx",
                        code: `import kix from "kix";

interface Props {
  index: number;
}

function ShowIndex(props: Props) {
  return <h1>Index: {props.index}</h1>;
}

let index = 0;
setInterval(() => index++, 1000);

kix(document.body, <ShowIndex index={index} />);`,
                        emitCode: emitCode1
                    }
                ]
            }
        ]
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: ["Text_16"]
    }, {
        type: ObjectTypes.codeView,
        fileName: "class-props.tsx",
        code: `import kix, { Component } from "kix";

class ShowIndex extends Component<{ index: number }> {
  render() {
    return <h1>Index: {this.index}</h1>;
  }
}

let index = 0;
setInterval(() => index++, 1000);

kix(document.body, <ShowIndex index={index} />);`,
        emitCode: emitCode2
    },
]
