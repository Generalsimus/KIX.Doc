import { Component } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
const emitCode1 = () => {
    let state = {
        stateValue: 0
    };
    let variableValue = 0;
    setInterval(() => {
        variableValue++
        state.stateValue++
    }, 1000)
    return <>
        <h3>{variableValue}</h3>
        <h3>{state.stateValue}</h3>
    </>
}

const emitCode2 = () => {
    function FuncComponent(props: { value: number }) {
        return <h3>Value: {props.value}</h3>
    }

    let variableValue = 0;

    setInterval(() => {
        variableValue++
    }, 1000);

    return <FuncComponent value={variableValue} />
}


const emitCode3 = () => {

    class ClassComponent extends Component<{ value: number }> {
        render() {
            return <h3>Value: {this.value}</h3>
        }
    }

    let variableValue = 0;

    setInterval(() => {
        variableValue++
    }, 1000);

    return <ClassComponent value={variableValue} />

}






export const introductionDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["Text_58"],
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [
            `Text_53`,
            [], [],
            `Text_54`,
            [], [],
            `Text_55`
        ],
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: [
            `Text_56`
        ],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "3.tsx",
        code: "import kix from \"kix\";\r\n\r\nlet variableValue = 0;\r\nlet state = {\r\n    stateValue: 0\r\n};\r\n\r\n\r\n\r\nsetInterval(() => {\r\n    variableValue++\r\n    state.stateValue++\r\n}, 1000);\r\n\r\n\r\nconst HTMl = <>\r\n    <h3>{variableValue}<\/h3>\r\n    <h3>{state.stateValue}<\/h3>\r\n<\/>;\r\n\r\nkix(document.body, HTMl);",
        emitCode: emitCode1
    },
    [], [],
    {
        type: ObjectTypes.description,
        text: [
            `Text_57`
        ],
    },
    {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: "1.jsx",
                        code: "import kix from \"kix\"\r\n\r\nfunction FuncComponent(props) {\r\n    return <h3>Value: {props.value}<\/h3>\r\n}\r\n\r\nlet variableValue = 0;\r\n\r\nsetInterval(() => {\r\n    variableValue++\r\n}, 1000);\r\n\r\nkix(document.body, <FuncComponent value={variableValue} \/>);",
                        emitCode: emitCode2
                    }
                ]
            },
            {
                typeName: "Typescript",
                files: [
                    {
                        fileName: "2.tsx",
                        code: "import kix from \"kix\"\r\n\r\nfunction FuncComponent(props: { value: number }) {\r\n    return <h3>Value: {props.value}<\/h3>\r\n}\r\n\r\nlet variableValue = 0;\r\n\r\nsetInterval(() => {\r\n    variableValue++\r\n}, 1000);\r\n\r\nkix(document.body, <FuncComponent value={variableValue} \/>);",
                        emitCode: emitCode2
                    }
                ]
            }
        ]
    }, [], [],
    {
        type: ObjectTypes.codeViewTabs,
        codes: [
            {
                typeName: "JavaScript",
                files: [
                    {
                        fileName: "1.jsx",
                        code: "import kix, { Component } from \"kix\";\r\n\r\nclass ClassComponent {\r\n    render() {\r\n        return <h3>Value: {this.value}<\/h3>\r\n    }\r\n}\r\n\r\nlet variableValue = 0;\r\n\r\nsetInterval(() => {\r\n    variableValue++\r\n}, 1000);\r\n\r\nkix(document.body, <ClassComponent value={variableValue} \/>);",
                        emitCode: emitCode3
                    }
                ]
            },
            {
                typeName: "Typescript",
                files: [
                    {
                        fileName: "2.tsx",
                        code: "import kix, { Component } from \"kix\";\r\n\r\nclass ClassComponent extends Component<{ value: number }> {\r\n    render() {\r\n        return <h3>Value: {this.value}<\/h3>\r\n    }\r\n}\r\n\r\nlet variableValue = 0;\r\n\r\nsetInterval(() => {\r\n    variableValue++\r\n}, 1000);\r\n\r\nkix(document.body, <ClassComponent value={variableValue} \/>);",
                        emitCode: emitCode3
                    }
                ]
            }
        ]
    }
]