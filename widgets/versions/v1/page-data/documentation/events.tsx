import { ObjectMultiItemsTypes, ObjectTypes } from "../../../../objects-to-jsx";

// import kix from "kix";

// let value = "value"

// const HTML = <>
//     <h3>{value}</h3>
//     <input type="text" value={value} onInput={(event, element) => {
//         value = element.value
//     }} />
// </>

// kix(document.body, HTML);
const emitCode1 = () => {
    return (
        <div
            onClick={(event, element) => {
                alert(event.type + ":" + element.tagName);
            }}
        >
            Click Element
        </div>
    );
};
const emitCode2 = () => {
    let value = "value"
    return <>
        <h3>{value}</h3>
        <input type="text" value={value} onInput={(event, element) => {
            value = element.value
        }} />
    </>

};
export const eventsDocs: ObjectMultiItemsTypes = [
    {
        type: ObjectTypes.title,
        text: ["HTML ევენთები KIX ში"],
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [`აპლიკაციაში ჩვეულებრივ ევენთთის არგუმენტთან ერთად შემოდის HTML ელემენტიც რომელზეც განხორიელდა ევენთი`],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix from \"kix\";\r\n\r\nconst HTML = <div onClick={(event, element) => {\r\n    alert(event.type + \":\" + element.tagName);\r\n}}>\r\n    Click Element\r\n<\/div>\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode1,
    },
    [],
    [],
    {
        type: ObjectTypes.description,
        text: [`აპლიკაცია გთავაზობთ მაქსიმალურად მარტივ სტრუქტურას ევენთების საკონტროლებლად`],
    },
    {
        type: ObjectTypes.codeView,
        fileName: "1.tsx",
        code: 'import kix from \"kix\";\r\n\r\nlet value = \"value\"\r\n\r\nconst HTML = <>\r\n    <h3>{value}<\/h3>\r\n    <input type=\"text\" value={value} onInput={(event, element) => {\r\n        value = element.value\r\n    }} \/>\r\n<\/>\r\n\r\nkix(document.body, HTML);',
        emitCode: emitCode2,
    },
];
