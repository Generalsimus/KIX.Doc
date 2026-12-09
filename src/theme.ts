/**
 * Light / dark theme. Without a choice the site follows the device (prefers-color-scheme); the
 * header switch stores a choice in localStorage ("theme"). index.html applies a stored choice
 * before the first paint. Live demos (iframes) follow through `onThemeChange`.
 */

export type Theme = "light" | "dark";

const media = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<(theme: Theme) => void>();

const stored = (): Theme | null => {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : null;
};

/** The theme the page shows now. */
export const currentTheme = (): Theme => stored() ?? (media.matches ? "dark" : "light");

const notify = () => {
    const theme = currentTheme();
    listeners.forEach((listener) => listener(theme));
};

/** Show `theme` and remember it. */
export function setTheme(theme: Theme): void {
    localStorage.setItem("theme", theme);
    document.documentElement.dataset.theme = theme;
    notify();
}

/** Call `listener` with the new theme every time it changes. Returns a function that stops it. */
export function onThemeChange(listener: (theme: Theme) => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

// The device setting changed: follow it, unless the visitor picked a theme.
media.addEventListener("change", () => {
    if (stored() === null) notify();
});
