import { withBase } from "../utils/base";

/** Shown for a URL that has no page (the head gets "noindex", see seo.ts). */
export const NotFound = () => (
    <div class="not-found flex direction-column items-center content-center">
        <h1>404</h1>
        <p>This page doesn't exist.</p>
        <route-link href={withBase("/docs/")}>Go to the docs</route-link>
    </div>
);
