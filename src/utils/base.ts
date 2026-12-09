/**
 * Where the site is served. Locally at "/"; on GitHub Pages at "/KIX.Doc/" (BASE_PATH, set by the
 * build, see webpack.config.js). App code uses plain paths like "/docs/"; `withBase` turns them
 * into the URLs the browser sees.
 */
declare const __BASE__: string;
declare const __SITE__: string;

/** The base path, with a trailing "/": "/" or "/KIX.Doc/". */
export const BASE: string = __BASE__;

/** The site's origin, for canonical URLs: "https://generalsimus.github.io". */
export const SITE: string = __SITE__;

/** "/docs/" → "/KIX.Doc/docs/". */
export const withBase = (path: string): string => BASE + path.replace(/^\//, "");

/** "/KIX.Doc/docs/" → "/docs/". */
export const withoutBase = (pathname: string): string => (pathname.startsWith(BASE) ? "/" + pathname.slice(BASE.length) : pathname);
