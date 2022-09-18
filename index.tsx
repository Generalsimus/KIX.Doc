import kix, { useListener } from "kix";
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
                const RouteComponent = currentVersionState.pages[routeName];

                if (RouteComponent) {
                    return <route-switch path={routePath} component={<RouteComponent path={routePath} />} />
                }
            })}
        </route-block>
    </div>
    <Footer />
</>
// let ss = 0

// ss = "ss"
// import kix, { useListener } from "kix";

// function ShowIndex(props) {
//     const listener = useListener(props, "index", (value, propertyName, object) => {
//         localValue = value
//     });
//     let localValue = listener.getValue()


//     return <>
//         <button onClick={() => {
//             listener.open();
//         }}>open</button>
//         <button onClick={() => {
//             listener.close();
//         }}>close</button>

//         <h2> Index: {props.index}</h2>
//         <h2>local Index: {localValue}</h2>
//     </>
// }


// let increment = 0
// setInterval(() => {
//     increment++
// }, 100)
// kix(document.body, <ShowIndex index={increment} />);
// const time = "S_S_S_S_S_"
// console.time(time)
kix(document.body, HTML);
// console.timeEnd(time)
// const sss = /* javascript */ `
// const context = createContextInput()

// const ss = <div contextInput={context({
//     name:22
// })}></div>
// const ss = <div contextOutput={context((inputValue)=>{

// })}></div>
// `