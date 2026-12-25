"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/shared/hooks";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      className="size-11 flex items-center justify-center rounded-md text-muted hover:text-content transition-all"
    >
      {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
