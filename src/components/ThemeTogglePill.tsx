"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeTogglePill() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-[var(--nav-border)] bg-[var(--nav-bg)] p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setTheme("dark")}
          aria-label="Switch to dark mode"
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            theme === "dark"
              ? "bg-[var(--accent)] text-[#303030]"
              : "text-[var(--muted)] hover:text-[var(--fg)]"
          }`}
        >
          <Moon className="h-3.5 w-3.5" />
          <span>Dark</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("light")}
          aria-label="Switch to light mode"
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            theme === "light"
              ? "bg-[var(--accent)] text-white"
              : "text-[var(--muted)] hover:text-[var(--fg)]"
          }`}
        >
          <Sun className="h-3.5 w-3.5" />
          <span>Light</span>
        </button>
      </div>
    </div>
  );
}
