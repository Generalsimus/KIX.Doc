import kix, { Component } from "kix";
import { Footer } from "./widgets/footer";
import { Header } from "./widgets/header";
import "./style.scss";
import { ObjectKeys } from "./utils/ObjectKeys";
import { currentVersionState } from "./widgets/versions";
import { stringToRoutePath } from "./utils/stringToRoutePath";
import { HomePage } from "./widgets/versions/v1/pages/home";


var HTML = <>
    <Header />
    <div class="route-box flex direction-column">
        <route-block ifEmptyComponent={<div> Route Empty </div>}>
            <route-switch path="/" unique={true} component={<HomePage path={"/"} />} />
            {ObjectKeys(currentVersionState.pages).map((routeName) => {
                const routePath = stringToRoutePath(routeName)
                const RouteComponent = currentVersionState.pages[routeName]

                if (RouteComponent) {
                    return <route-switch path={routePath} component={<RouteComponent path={routePath} />} />
                }
            })}
        </route-block>
    </div>
    <Footer />
</>


kix(document.body, HTML);

// import kix, { useListener, createAttribute, createElement } from "kix"

// createAttribute("size", (node, attributeName, value, setAttribute) => {
//     console.log({
//         node, attributeName, value, setAttribute
//     })
//     return value
// }, true);

// let inc = 0
// createElement("node", (objectNode, tagName, kix, createElement, setAttribute, createObjectElement) => {
//     console.log("🚀 --> file: APP.tsx --> line 6 --> createElement --> objectNode", objectNode);
//     // console.log("🚀 --> file: APP.tsx --> line 6 --> createElement --> args", {
//     //   objectNode, tagName, kix, createElement, setAttribute, createObjectElement
//     // });
//     return <h1 inc={objectNode.inc} size={objectNode.inc} onClick={objectNode.onClick}>{objectNode[tagName]}...{objectNode.inc}</h1>
// })
// const HTML = <h3>
//     {inc}sssss
//     <node inc={inc} onClick={(e, el) => {
//         console.log("🚀 --> file: APP.tsx --> line 15 --> e,el", e, el);

//     }}>  1212</node>
// </h3 >
// setInterval(() => {
//     inc++
//     // console.log("🚀 --> III:"+  i,);
// }, 1000)
// kix(document.body, HTML)