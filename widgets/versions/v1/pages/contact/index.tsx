
import { currentVersionState, RoutePageComponent } from "../../.."
import { ObjectKeys } from "../../../../../utils/ObjectKeys"
import { DescriptionContainer } from "../../../../description-container"
import { objectsToJsx } from "../../../../objects-to-jsx"
// console.log("🚀 --> file: index.tsx --> line 6 --> objectsToJsx", objectsToJsx);
import "./style.scss" 

export const ContactPage: RoutePageComponent = () => {


    return <DescriptionContainer>
        <div>
            {objectsToJsx(currentVersionState.pagesData.contact)}
        </div>
    </DescriptionContainer>
}