/**
 * Search engines and link previews: every page gets its own title, description, canonical URL
 * and social tags (pages not found get "noindex"). Computed from the same page data the site
 * shows, so nothing has to be kept in sync by hand. Runs on load and on every navigation.
 */

import { stringToRoutePath } from "./utils/stringToRoutePath";
import { SITE, withBase, withoutBase } from "./utils/base";
import { languageState } from "./widgets/language-switch";
import { ObjectMultiItemsTypes, ObjectTypes } from "./widgets/objects-to-jsx";
import { docPageData, DocPageSideBarRouts } from "./widgets/versions/v3/page-data/documentation";

interface PageMeta {
    title: string;
    description: string;
    index: boolean;
}

/** Text of a page's text parts, in the current language. */
const toText = (parts: unknown): string => {
    if (typeof parts === "string") return languageState[parts] ?? parts;
    if (Array.isArray(parts)) return parts.map(toText).join(" ");
    if (parts && typeof parts === "object" && "text" in parts) return toText((parts as { text: unknown }).text);
    return "";
};
const clean = (s: string): string => s.replace(/\s+/g, " ").replace(/\s+([.,:;!?)])/g, "$1").trim();

/** Up to ~160 characters, cut at a word. */
const short = (s: string): string => (s.length <= 160 ? s : s.slice(0, s.lastIndexOf(" ", 157)) + "…");

/**
 * Every doc page by its path, with the same rules as the docs menu (pages/docs/utils.tsx): the
 * first page of the first section is /docs/ itself.
 */
function docPages(doc: DocPageSideBarRouts, base = "/docs/", start = base, parentIndex = 0, out = new Map<string, ObjectMultiItemsTypes>()) {
    Object.keys(doc).forEach((name, i) => {
        const node = doc[name];
        if (!node) return;
        const path = stringToRoutePath(`${start}/${name}`);
        if ("component" in node) out.set(parentIndex === 0 && i === 0 ? base : path, node.component as ObjectMultiItemsTypes);
        else docPages(node as DocPageSideBarRouts, base, path, i, out);
    });
    return out;
}

function pageMeta(path: string): PageMeta {
    const name = `${toText("Text_103")} ${toText("Text_104")}`;
    if (path === "/") return { title: `KIX – ${name}`, description: short(clean(toText("Text_4"))), index: true };
    const page = docPages(docPageData).get(path);
    if (page) {
        const items = page.flat(Infinity) as { type?: ObjectTypes; text?: unknown }[];
        const title = clean(toText(items.find((item) => item.type === ObjectTypes.title)?.text ?? ""));
        const description = clean(toText(items.find((item) => item.type === ObjectTypes.description)?.text ?? ""));
        return { title: `${title} – KIX docs`, description: short(description || toText("Text_4")), index: true };
    }
    return { title: "Page not found – KIX", description: short(clean(toText("Text_4"))), index: false };
}

const setMeta = (attribute: "name" | "property", key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attribute, key);
        document.head.appendChild(el);
    }
    el.content = content;
};

/** Update the head for the current URL. */
export function updatePageMeta(): void {
    const pathname = location.pathname.endsWith("/") ? location.pathname : location.pathname + "/";
    const path = withoutBase(pathname);
    const meta = pageMeta(path);
    const url = SITE + withBase(path);
    document.title = meta.title;
    document.documentElement.lang = String(languageState.currentLanguage ?? "EN").toLowerCase();
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.index ? "index, follow" : "noindex");
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
    }
    canonical.href = url;
}
