export type Theme = "dark" | "light" | "auto";

const KEY = "cc_theme";
const listeners = new Set<() => void>();

export function resolveTheme(t: Theme): "dark" | "light" {
  if (t === "auto") {
    return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return t;
}

export function applyTheme(t: Theme) {
  const resolved = resolveTheme(t);
  const html = document.documentElement;
  html.classList.remove("light", "dark");
  html.classList.add(resolved);
  html.style.colorScheme = resolved;
  localStorage.setItem(KEY, t);
  listeners.forEach((fn) => fn());
}

export function getStoredTheme(): Theme {
  return (localStorage.getItem(KEY) as Theme) || "dark";
}

/** True if the user has explicitly chosen a theme on this device. */
export function hasStoredTheme(): boolean {
  return !!localStorage.getItem(KEY);
}

/** Subscribe to theme changes (returns unsubscribe). */
export function onThemeChange(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Apply theme as early as possible (call in main.tsx). */
export function initTheme() {
  applyTheme(getStoredTheme());
  // keep "auto" in sync with system changes
  window.matchMedia?.("(prefers-color-scheme: light)").addEventListener?.("change", () => {
    if (getStoredTheme() === "auto") applyTheme("auto");
  });
}
