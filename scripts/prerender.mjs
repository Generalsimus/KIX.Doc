// Prerender: save every page's finished HTML into dist/, and write dist/sitemap.xml.
// Search engines and link previews then get the full content, title and description of each
// page without running JavaScript. The app replaces this HTML with the live page when it loads.
//
//   node scripts/prerender.mjs          (after `webpack --mode=production`; part of `npm run build`)
//   CHROME=/path/to/chrome              use another Chrome / Chromium
//   BASE_PATH=/KIX.Doc/ SITE_URL=...    where the site is served (the same values as the build)
//
// Also writes 404.html (GitHub Pages serves it for unknown URLs: the app shows its 404 page),
// sitemap.xml and robots.txt.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = ("/" + (process.env.BASE_PATH || "/") + "/").replace(/\/+/g, "/");
const SITE = (process.env.SITE_URL || "https://generalsimus.github.io").replace(/\/$/, "");
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const chrome = process.env.CHROME ?? ["/usr/bin/google-chrome-stable", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(existsSync);
if (!chrome) {
    console.warn("prerender: no Chrome found (set CHROME=...); the site works, but pages are not prerendered.");
    process.exit(0);
}
const { chromium } = await import("playwright-core");

// The built site, with the same fallback as the real server: unknown paths get index.html.
const template = readFileSync(join(dist, "index.html"));
const types = { ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".ico": "image/x-icon", ".ttf": "font/ttf", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".txt": "text/plain" };
const server = createServer((req, res) => {
    const pathname = decodeURI(new URL(req.url, "http://x").pathname);
    const path = normalize(pathname.startsWith(BASE) ? "/" + pathname.slice(BASE.length) : pathname).replace(/^(\.\.[/\\])+/, "");
    const file = join(dist, path);
    if (path !== "/" && existsSync(file) && !file.endsWith("/")) {
        try {
            res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
            return;
        } catch { /* a directory: fall back */ }
    }
    res.writeHead(200, { "content-type": "text/html" }).end(template);
}).listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ executablePath: chrome, args: ["--no-sandbox"] });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const pages = new Map();
const queue = [BASE];
while (queue.length > 0) {
    const path = queue.shift();
    if (pages.has(path)) continue;
    await page.goto(base + path, { waitUntil: "networkidle" });
    const result = await page.evaluate(() => {
        // The saved HTML is the plain page: no theme choice, no demo iframes' running state.
        document.documentElement.removeAttribute("data-theme");
        return {
            html: "<!DOCTYPE html>\n" + document.documentElement.outerHTML,
            index: document.querySelector('meta[name="robots"]')?.getAttribute("content") !== "noindex",
            links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
        };
    });
    pages.set(path, result);
    for (const href of result.links) {
        if (!href || !href.startsWith(BASE) || href.startsWith("//")) continue;
        const next = href.split("#")[0].split("?")[0];
        if (next && !pages.has(next) && extname(next) === "") queue.push(next.endsWith("/") ? next : next + "/");
    }
}
await browser.close();
server.close();
if (errors.length > 0) {
    console.error("prerender: errors on the pages:\n  " + [...new Set(errors)].join("\n  "));
    process.exit(1);
}

const indexed = [...pages].filter(([, p]) => p.index);
// GitHub Pages serves 404.html for any unknown URL: the plain app, which shows its 404 page.
writeFileSync(join(dist, "404.html"), template);
for (const [path, p] of indexed) {
    const out = join(dist, path.slice(BASE.length - 1), "index.html");
    mkdirSync(dirname(out), { recursive: true });
    // Styles and assets were resolved against the local server: make them site-relative.
    writeFileSync(out, p.html.split(base + "/").join("/"));
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map(([path]) => `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}${BASE}sitemap.xml\n`);
console.log(`prerender: ${indexed.length} pages saved, sitemap.xml written`);
