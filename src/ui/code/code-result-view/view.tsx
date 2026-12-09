import kix from "kix"
import { currentTheme, onThemeChange } from "../../../theme"

/** Base styles of a live demo, light and dark (the iframe can't see the site's CSS). */
const demoStyle = `
:root { color-scheme: light; --bg: #fff; --text: #111; --border: #d4d4d8; --button: #f4f4f5; --button-hover: #e4e4e7; --link: #2f54d6; }
:root[data-theme="dark"] { color-scheme: dark; --bg: #16161a; --text: #e8e8ec; --border: #3a3a44; --button: #26262d; --button-hover: #32323b; --link: #8fb0ff; }
body { margin: 12px; font: 15px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--text); }
h1, h2, h3 { margin: 0.4em 0; line-height: 1.25; }
h1 { font-size: 1.6em; } h2 { font-size: 1.3em; } h3 { font-size: 1.1em; }
p { margin: 0.5em 0; }
button, input { font: inherit; font-size: 14px; color: var(--text); border: 1px solid var(--border); border-radius: 6px; margin: 0 6px 6px 0; }
button { padding: 4px 12px; background: var(--button); cursor: pointer; }
button:hover { background: var(--button-hover); }
button:disabled { opacity: 0.5; cursor: not-allowed; }
input { padding: 4px 8px; background: var(--bg); max-width: 100%; box-sizing: border-box; }
a { color: var(--link); }
ul { padding-left: 20px; margin: 0.5em 0; }
`
import { CodeHighlighterBox, CodeViewType } from "../code-highlighter-box"
import "./style.scss"
export type CodeBoxViewType = CodeViewType & {
    emitCode?: () => void
}
type Props = CodeBoxViewType
export const CodeResultView = (props: Props) => {
    return <div class="tab-code flex h100 content-end">
        {props.emitCode && <div class="result ">
            <iframe class="h100 w100" title="code output visual view" src="" frameborder="0" onLoad={(e, element) => {
                const frame = element as HTMLIFrameElement
                const doc = frame.contentWindow?.document
                if (!doc) return
                // The demo gets the site's look and follows its theme.
                const style = doc.createElement("style")
                style.textContent = demoStyle
                doc.head.appendChild(style)
                doc.documentElement.dataset.theme = currentTheme()
                const stop = onThemeChange((theme) => {
                    if (!frame.isConnected) return stop()
                    doc.documentElement.dataset.theme = theme
                })
                kix(doc.body, props.emitCode?.())
            }}>
            </iframe>
        </div>}
        <div class={"code w100 flex content-center " + (!props.emitCode && "w100")}>
            <CodeHighlighterBox
                fileName={props.fileName}
                code={props.code}
            />
        </div>
    </div>
} 