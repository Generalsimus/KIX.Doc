
// import { RoutePageComponent } from "../page-types";
// import { currentCodeVersionExamples } from "../../widgets/versions"
// import { TabMenuItemType } from "../../widgets/versions/doc/v1/documentation-tabs"
import "./style.scss"
import { docRouteSwitchTabsToJsx } from "./utils";
import { docRouteComponentsToJsx } from "./utils";
import "./tabs.scss"
import { NotFound } from "../../../../not-found";
import { currentVersionState, RoutePageComponent } from "../../..";
import { Burger } from "../../../../../ui/burger";
// import { scrollState } from "../../../../header";


export const DocumentationPage: RoutePageComponent = (props) => {
    let burgerIsActive = false;
    const toggleBurger = () => {
        burgerIsActive = !burgerIsActive
    }


    return <div class={`documentation-page  w100 flex content-between rltv ${burgerIsActive && "active"}`}>
        <div class="menu-tabs " 
        // scrollMarker={(node) => {
        //     return "ALERS"
        //     // window.addEventListener("scroll", () => {
        //     //     const { top } = node.getBoundingClientRect()
        //     //     const { y } = scrollState
        //     //     if (y) {

        //     //     }
        //     //     // window.sc
        //     //     let value = top < 0 ? Math.abs(top) + Math.abs(scrollState.y) : 0
        //     //     console.log("🚀 --> file: index.tsx --> line 31 --> window.addEventListener --> value", { y, value });
        //     //     node.style.paddingTop = `${value}px`
        //     //     // console.log("🚀 --> file: index.tsx --> line 22 --> node", scrollState);

        //     // })
        //     // const intersectionObserver = new IntersectionObserver((entries) => {
        //     //     console.log("🚀 --> file: index.tsx --> line 24 --> intersectionObserver --> entries", entries);
        //     //     // If intersectionRatio is 0, the target is out of view
        //     //     // and we do not need to do anything.
        //     //     if (entries[0].intersectionRatio <= 0) return;

        //     //     // loadItems(10);
        //     //     // console.log('Loaded new items');
        //     // }, {
        //     //     rootMargin: '0px',
        //     //     threshold: 1.0
        //     // });
        //     // intersectionObserver.observe(node);
        // }}
        >

            {docRouteSwitchTabsToJsx(currentVersionState.pagesData.doc, props.path)}
        </div>
        <div class="menu-tab-content flex content-center w100">
            <route-block ifEmptyComponent={<NotFound />} >
                {docRouteComponentsToJsx(currentVersionState.pagesData.doc, props.path)}
            </route-block>
        </div>
        <div onClick={toggleBurger} class="tabs-burger-switch flex items-center direction-column content-center" >
            <Burger isActive={burgerIsActive} />
        </div>
    </div>
}
