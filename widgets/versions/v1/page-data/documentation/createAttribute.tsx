import kix, { createAttribute } from "kix";
import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

// import kix, { createAttribute } from "kix";

// createAttribute("font-size", (
//     element,
//     attributeName,
//     value,
//     setAttribute
// ) => {
//     element.style.fontSize = value + "em";
// });

// let value = false;

// setInterval(() => {
//     value = !value;
// }, 1000);

// const HTML = <h3 font-size={value ? 1 : 2}>Element</h3>;

// kix(document.body, HTML);

const emitCode1 = () => {
    createAttribute(
        "attribute",
        (element, attributeName, value, setAttribute) => {
            element.style.color = value ? "red" : "blue";
        }
    );
    let value = false;
    setInterval(() => {
        value = !value;
    }, 1000);
    return <h3 attribute={value}>Element</h3>;
};
const emitCode2 = () => {
    createAttribute(
        "style",
        (element, attributeName, value, setAttribute) => {
            return value;
        },
        true
    );
    let value = false;
    setInterval(() => {
        value = !value;
    }, 1000);
    return <h3 style={`background-color:${value ? "red" : "blue"};`}>Element</h3>;
};
const emitCode3 = () => {
    createAttribute(
        "font-size",
        (element, attributeName, value, setAttribute) => {
            element.style.fontSize = value + "em";
        }
    );
    let value = false;
    setInterval(() => {
        value = !value;
    }, 1000);
    return <h3 font-size={value ? 1 : 2}>Element</h3>;
};
export const createAttributeDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: [".createAttribute() ფუნქცია KIX ში"],
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [
            `აპლიკაცია გთავაზობთ შესაძლებლობას შექმნათ გლობალური აბსტარაქტული ატრიბუტები`,
        ],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix, { createAttribute } from "kix";\r\n\r\n\r\ncreateAttribute("attribute", (\r\n    element,\r\n    attributeName,\r\n    value,\r\n    setAttribute\r\n) => {\r\n    element.style.color = value ? "red" : "blue";\r\n});\r\n\r\nlet value = false;\r\n\r\nsetInterval(() => {\r\n    value = !value;\r\n}, 1000);\r\n\r\nconst HTML = <h3 attribute={value}>Element</h3>;\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode1,
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [
            `createAttribute ის true არგუმნეტი მიუთითებს დაბრუნებული მნიშვნელობის ავტომატურ განახლებას ელემენტზე`,
        ],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix, { createAttribute } from "kix";\r\n\r\ncreateAttribute("style", (\r\n    element,\r\n    attributeName,\r\n    value,\r\n    setAttribute\r\n) => {\r\n    return value;\r\n}, true);\r\n\r\nlet value = false;\r\n\r\nsetInterval(() => {\r\n    value = !value;\r\n}, 1000);\r\n\r\nconst HTML = <h3 style={`background-color:${value ? "red" : "blue"};`}>\r\n    Element\r\n</h3>\r\n\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode2,
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [
            `მნშნველობის ყოველი ცლილება ავტომატურად უშვებს ატრიბუტის კონტროლერის ფუნციას`,
        ],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix, { createAttribute } from \"kix\";\r\n\r\ncreateAttribute(\"font-size\", (\r\n    element,\r\n    attributeName,\r\n    value,\r\n    setAttribute\r\n) => {\r\n    element.style.fontSize = value + \"em\";\r\n});\r\n\r\nlet value = false;\r\n\r\nsetInterval(() => {\r\n    value = !value;\r\n}, 1000);\r\n\r\nconst HTML = <h3 font-size={value ? 1 : 2}>Element<\/h3>;\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode3,
    },
];
