
import { currentVersionState, RoutePageComponent } from "../../.."
import { DescriptionContainer } from "../../../../description-container"
import { objectsToJsx } from "../../../../objects-to-jsx"
import "./style.scss"

export const AboutPage: RoutePageComponent = () => {
    console.log("🚀 --> file: index.tsx --> line 14 --> AboutPage", AboutPage);
    return <DescriptionContainer>
        <div class="about-page w100 h100">
            {objectsToJsx(currentVersionState.pagesData.about)}
        </div>
    </DescriptionContainer>
}
