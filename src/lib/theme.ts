"use client";

import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
export { THEME_KEY } from "./theme-key";
import { THEME_KEY } from "./theme-key";

/** Current theme, kept in sync with html[data-theme] (set by the toggle). */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("light");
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
  root.classList.add("bj-theme-anim");
  root.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode */ }
  window.setTimeout(() => root.classList.remove("bj-theme-anim"), 420);
}
