"use client";

import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
export { THEME_KEY } from "./theme-key";
import { THEME_KEY } from "./theme-key";

/** Current theme, kept in sync with html[data-theme] (set by the toggle). */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return theme;
}

export function setTheme(next: Theme) {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode */ }
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  if (!reduce && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(apply);
    return;
  }

  apply();
}
