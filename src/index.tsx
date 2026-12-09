import kix, { useListener } from "kix";
import { Footer } from "./widgets/footer";
import { Header } from "./widgets/header";
import "./style.scss";
import { NotFound } from "./widgets/not-found";
import { updatePageMeta } from "./seo";
import { languageState } from "./widgets/language-switch";
import { ObjectKeys } from "./utils/ObjectKeys";
import { currentVersionState } from "./widgets/versions";
import { stringToRoutePath } from "./utils/stringToRoutePath";
import { withBase } from "./utils/base";
import { HomePage } from "./widgets/versions/v3/pages/home";

var HTML = (
    <>
        <Header />
        <div class="route-box flex direction-column">
            <route-block ifEmptyComponent={<NotFound />}>
                <route-switch
                    path={withBase("/")}
                    unique={true}
                    component={<HomePage path={"/"} />}
                />
                {ObjectKeys(currentVersionState.pages).map((routeName) => {
                    const routePath = stringToRoutePath(routeName);
                    const RouteComponent = currentVersionState.pages[routeName];

                    if (RouteComponent) {
                        return (
                            <route-switch
                                path={withBase(routePath)}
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
// A prerendered page (scripts/prerender.mjs) already has this HTML: replace it with the live app.
document.body.textContent = "";
kix(document.body, HTML);
updatePageMeta();
window.addEventListener("popstate", updatePageMeta);
useListener(languageState, "currentLanguage", updatePageMeta);
