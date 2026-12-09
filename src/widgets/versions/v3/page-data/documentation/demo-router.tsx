/**
 * The live routing demos run inside this documentation site: a real <route-link> would change the
 * site's own URL. They use this small stand-in instead, which follows the same matching rules
 * and keeps its own history (for the back / forward demos).
 */

/** Does `path` match `url`? Without `unique`, `url` only has to start with `path` (at a `/`). */
export const matches = (path: string, url: string, unique = false): boolean =>
    unique ? url === path : path === "/" || url === path || url.startsWith(path + "/");

/** A demo's current URL, its history, and the links that change it. `onNavigate` plays popstate. */
export function demoRouter(start: string, onNavigate: () => void = () => {}) {
    const route = { url: start };
    const stack = [start];
    let at = 0;

    /** Like pushState (or replaceState with `replace`) followed by a popstate event. */
    const go = (url: string, replace = false) => {
        if (replace) stack[at] = url;
        else {
            stack.length = at + 1;
            stack.push(url);
            at++;
        }
        route.url = url;
        onNavigate();
    };
    const back = () => {
        if (at > 0) (route.url = stack[--at]!), onNavigate();
    };
    const forward = () => {
        if (at < stack.length - 1) (route.url = stack[++at]!), onNavigate();
    };

    const Link = (props: { href: string; replace?: boolean; children?: unknown }) => (
        <a href={props.href} onClick={(event: Event) => {
            event.preventDefault();
            go(props.href, props.replace);
        }}>{props.children}</a>
    );
    return { route, Link, go, back, forward };
}
