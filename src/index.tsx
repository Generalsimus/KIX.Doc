import kix from "kix"; 
import { Footer } from "./widgets/footer";
import { Header } from "./widgets/header";
import "./style.scss";
import { ObjectKeys } from "./utils/ObjectKeys";
import { currentVersionState } from "./widgets/versions";
import { stringToRoutePath } from "./utils/stringToRoutePath";
import { HomePage } from "./widgets/versions/v3/pages/home";

var HTML = (
    <>
        <Header />
        <div class="route-box flex direction-column">
            <route-block ifEmptyComponent={<div> Route Empty </div>}>
                <route-switch
                    path="/"
                    unique={true}
                    component={<HomePage path={"/"} />}
                />
                {ObjectKeys(currentVersionState.pages).map((routeName) => {
                    const routePath = stringToRoutePath(routeName);
                    const RouteComponent = currentVersionState.pages[routeName];

                    if (RouteComponent) {
                        return (
                            <route-switch
                                path={routePath}
                                component={<RouteComponent path={routePath} />}
                            />
                        );
                    }
                })}
            </route-block>
        </div>
        <Footer />
    </>
);
const time = "TIME";
console.time(time)
kix(document.body, HTML);
console.timeEnd(time) 
export default HTML
// const state = { value: [0, 4, 7, 4] }
// setTimeout(() => {
//     state.value = []
// }, 3000)


// const HTML1 = <h1>{state.value} </h1>

// kix(document.body, HTML1);


// function Routing() {
//     return <>
//         <route-link href="/page/1">PADE 1</route-link>
//         <route-link href="/page/2">PADE 2</route-link>
//         <route-link href="/page/3">PADE 3</route-link>

//         <route-switch path="/page/1" component={<h1>PAGE 1</h1>} />
//         <route-switch path="/page/2" component={<h1>PAGE 2</h1>} />
//         <route-switch path="/page/3" component={<h1>PAGE 3: {() => Math.random()})</h1>} />
//     </>
// }

// kix(document.body, <Routing />)