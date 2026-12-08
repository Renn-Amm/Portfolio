/* =============================================================
   useTheme: light / dark theme.
   The theme lives on <html data-theme="light|dark">. index.html
   sets it before the first paint (saved choice, else the system
   setting). toggle() flips it, saves the choice and tells every
   component using this hook (e.g. the hero scene) to redraw.
   ============================================================= */
import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
const EVENT = "themechange";

const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function apply(theme: Theme, save: boolean) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#fafaf8" : "#0a0a0a");
  if (save) {
    try { localStorage.setItem("theme", theme); } catch { /* private mode: just don't remember */ }
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    const sync = () => setTheme(current());
    window.addEventListener(EVENT, sync);

    // follow the system setting until the visitor picks a theme themselves
    const media = matchMedia("(prefers-color-scheme: light)");
    const onSystem = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem("theme"); } catch { /* ignore */ }
      if (!saved) apply(media.matches ? "light" : "dark", false);
    };
    media.addEventListener("change", onSystem);
    apply(current(), false); // sync the theme-color meta on load

    return () => {
      window.removeEventListener(EVENT, sync);
      media.removeEventListener("change", onSystem);
    };
  }, []);

  const toggle = useCallback(() => apply(current() === "light" ? "dark" : "light", true), []);
  return { theme, toggle };
}

/** for places outside React state (e.g. the ⌘K menu) */
export const toggleTheme = () => apply(current() === "light" ? "dark" : "light", true);
