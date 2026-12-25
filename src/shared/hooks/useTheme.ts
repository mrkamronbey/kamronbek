"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

/* The `light` class on <html> is the source of truth; an inline script in the root layout sets it before paint. */
const isLight = () => document.documentElement.classList.contains("light");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, () => (isLight() ? "light" : "dark"), () => "dark");

  const toggleTheme = () => {
    const next: Theme = isLight() ? "dark" : "light";
    document.documentElement.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
  };

  return { theme, toggleTheme };
}
