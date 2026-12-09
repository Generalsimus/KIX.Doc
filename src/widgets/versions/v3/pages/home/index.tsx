import { withBase } from "../../../../../utils/base";


import { RoutePageComponent } from "../../..";
import { CodeView } from "../../../../../ui/code/code-view";
import { CommandView } from "../../../../../ui/command-view";
import { Banner } from "../../../../banner";
import { languageState } from "../../../../language-switch";
import "./style.scss";
const render = () => {
    return <div>Hello World!</div>
}

export const HomePage: RoutePageComponent = () => {

    return <>
        <Banner />
        <div class="home-page flex content-center direction-column items-center">
            <div class="code-revision flex items-start content-center">
                <CodeView codeTypes={[
                    {
                        typeName: "JavaScript",
                        files: [
                            {
                                fileName: "function.jsx",
                                code: `import kix from \"kix\"\n\nfunction Hello(props) {\n\n    return <div>Hello {props.name}!</div>\n}\n\nkix(document.body, <Hello name=\"World\" />)`,
                                emitCode: render
                            },
                            {
                                fileName: "class.jsx",
                                code: `import kix from \"kix\"\n\nclass Hello {\n    render() {\n        return <div>Hello {this.name}!</div>\n    }\n}\n\nkix(document.body, <Hello name=\"World\" />)`,
                                emitCode: render
                            }
                        ]
                    },
                    {
                        typeName: "TypeScript",
                        files: [
                            {
                                fileName: "function.tsx",
                                code: `import kix from \"kix\"\n\ninterface Props {\n    name: string\n}\nfunction Hello(props: Props) {\n\n    return <div>Hello {props.name}!</div>\n}\n\nkix(document.body, <Hello name=\"World\" />)`,
                                emitCode: render
                            },
                            {
                                fileName: "class.tsx",
                                code: `import kix, { Component } from \"kix\"\n\ninterface Props {\n    name: string\n}\nclass Hello extends Component<Props> {\n    render() {\n        return <div>Hello {this.name}!</div>\n    }\n}\n\nkix(document.body, <Hello name=\"World\" />)`,
                                emitCode: render
                            }
                        ]
                    }
                ]} />
                <div>
                    <h1 class="home-page-title">{languageState.Text_71}</h1>
                    <p class="read-simple-text">

                        {languageState.Text_1}
                    </p>
                </div>
            </div>
            {/* <iframe frameborder="0" width="100%" height="500px" src="https://replit.com/@TotoTotoroto/KIX?v=1&embed=true&theme=replitLight"></iframe> */}
            <div class="install-instruction flex">
                <div class="install-text">
                    <h1 class="home-page-title">{languageState.Text_105}</h1>
                    <p class="read-simple-text">{languageState.Text_2}</p>
                </div>
                <div class="run-commands-list flex direction-column items-start">
                    <CommandView command="npm i -g kix" />
                    <CommandView command="kix new app-name" />
                    <CommandView command="cd app-name" />
                    <CommandView command="kix start" />
                    <route-link href={withBase("/docs/")} class="learn-button flex items-center">
                        {languageState.Text_106}
                        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 8H14" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M10.6667 4.66669L14.0001 8.00002L10.6667 11.3334" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </route-link>
                </div>
            </div>
        </div>
    </>
}


