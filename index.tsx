import kix from "kix";
// import kix from "./web/index";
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
// const innerState = { inner: 0 }
// const state = { value: innerState } as any
// setInterval(() => {
//     innerState.inner++
// })

// const HTML = <h1>{state.value.inner} | {state.value.inner + state.value.inner} </h1>


// kix(document.body, HTML);