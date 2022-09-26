import { useObjectListener } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";
const emitCode = () => {

    const Component = (props: { index: number }) => {
        let increment = 0
        useObjectListener(props, (object, propertyName, value) => {
            increment++
        });
        return <h1>{increment}</h1>;
    };


    let index = 0;
    const onClick = () => {
        index++;
    };
    return <>
        <strong onClick={onClick}>Click</strong>
        <Component index={index} />
    </>
}
const emitCode1 = () => {

    const Component = () => {
        const state = { index: 0 }
        let increment = 0
        useObjectListener(state, (object, propertyName, value) => {
            increment++
        });
        const onClick = () => {
            state.index++;
        };
        return <>
            <strong onClick={onClick}>Click</strong>
            <h1>{increment}</h1>
        </>
    };


    return <Component />
}
// useObjectListener
export const useObjectListenerDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: [".useObjectListener() ფუნქცია KIX ში"]
    }, {
        type: ObjectTypes.description,
        text: [`useObjectListener() ფუნქცია ახდენს მასში ჩაწოდებული ომიექტის ფროფერთების ცვლილების მოსმენას`]
    }, [], [], {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: "import kix, { useObjectListener } from \"kix\";\r\n\r\nconst Component = (props) => {\r\n    let increment = 0\r\n    useObjectListener(props, (object, propertyName, value) => {\r\n        increment++\r\n    });\r\n    return <h1>{increment}<\/h1>;\r\n};\r\n\r\n\r\nlet index = 0;\r\nconst onClick = () => {\r\n    index++;\r\n};\r\nvar HTML = <>\r\n    <strong onClick={onClick}>Click<\/strong>\r\n    <Component index={index} \/>\r\n<\/>\r\n\r\nkix(document.body, HTML);",
        emitCode: emitCode,
    }, [], [], {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: "import kix, { useObjectListener } from \"kix\";\r\n\r\nconst Component = () => {\r\n    const state = { index: 0 }\r\n    let increment = 0\r\n    useObjectListener(state, (object, propertyName, value) => {\r\n        increment++\r\n    });\r\n    const onClick = () => {\r\n        state.index++;\r\n    };\r\n    return <>\r\n        <strong onClick={onClick}>Click<\/strong>\r\n        <h1>{increment}<\/h1>\r\n    <\/>\r\n};\r\n\r\n\r\nkix(document.body, <Component \/>);",
        emitCode: emitCode1,
    },
]