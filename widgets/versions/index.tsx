import { useListener } from "kix"
// import { v1 } from "./doc"
import kix, { Component } from "kix"
import { DropDownSmallInput } from "../../ui/dropdown-input"
import { ValueOf } from "../../generics"
import { ObjectKeys } from "../../utils/ObjectKeys"
import { v3 } from "./v3"
import { ObjectMultiItemsTypes } from "../objects-to-jsx"
import { sponsorPageData } from "./v3/page-data/sponsor"

export type RoutePageComponent = JSX.EL<{
    path: string;
}>



class VersionController extends Component {
    versions:Record<number, typeof v3> = {
        [v3.v]: v3,
        // [4]: {
        //     ...v3,
        //     v: 4,
        //     pagesData: {
        //         ...v3.pagesData,
        //         sponsor: [],
        //     }
        // }
    }
    currentVersionState: typeof v3 = this.setVersionName();
    constructor() {
        super();
    }
    setVersionName() {
        let version: string | number = String(localStorage.getItem("version"));
        if (!(version in this.versions)) {
            version = ObjectKeys(this.versions)[0]
        }

        if (this.currentVersionState) {
            return Object.assign(this.currentVersionState, this.versions[version as any])
        }
        return { ...this.versions[version as any] }
    }
    render() {
        return <DropDownSmallInput
            value={String(this.currentVersionState.v)}
            options={Object.keys(this.versions).map(versionName => {
                return {
                    label: `v${versionName}.x`,
                    value: versionName
                }
            })}
            onChange={({ value }) => {
                localStorage.setItem("version", value + "");
                this.setVersionName()
            }} />
    }
}
const controller = new VersionController();
export const { currentVersionState } = controller;

export const VersionComponent = () => controller.render() 