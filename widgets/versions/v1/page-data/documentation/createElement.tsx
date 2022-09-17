import { createElement } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

// import kix, { useListener } from "kix";

// createElement("abstract", (state, tagName) => {
//     return <h1>INDEX: {state.index}</h1>;
// });

// let index = 0;
// setInterval(() => {
//     index++;
// }, 1000);

// const HTML = <abstract index={index}></abstract>;

// kix(document.body, HTML);

const emitCode1 = () => {
    createElement("abstract1", (tagState, tagName) => {
        return <h1>{tagState[tagName]}</h1>;
    });
    return <abstract1>NEW NODE</abstract1>;
};

const emitCode2 = () => {
    createElement("abstract2", (tagState, tagName) => {
        return <h1>INDEX: {tagState.index}</h1>;
    });
    let index = 0;
    setInterval(() => {
        index++;
    }, 1000);
    return <abstract2 index={index}></abstract2>;
};
export const createElementDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: [".createElement() ფუნქცია KIX ში"],
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [`აპლიკაცია გთავაზობთ შესაძლებლობას შექმნათ გლობალური აბსტარაქტული JSX ელემენტები`]
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix, { createElement } from "kix";\r\n\r\ncreateElement("abstract", (state, tagName) => {\r\n    const children = state[tagName];\r\n    return <h1>{children}</h1>;\r\n});\r\n\r\nconst HTML = <abstract>NEW NODE</abstract>;\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode1,
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [`აბსტრაქტულ ელემენტში შემოსული ატრიბუტები ისეთივე დინამიურია როგორც ნებისმიერ ტეგში არსებული ატრიბუტი`]
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix, { createElement } from \"kix\";\r\n\r\ncreateElement(\"abstract\", (state, tagName) => {\r\n    return <h1>INDEX: {state.index}<\/h1>;\r\n});\r\n\r\nlet index = 0;\r\nsetInterval(() => {\r\n    index++;\r\n}, 1000);\r\n\r\nconst HTML = <abstract index={index}><\/abstract>;\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode2,
    },
];
