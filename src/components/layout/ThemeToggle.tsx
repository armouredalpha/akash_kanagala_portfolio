"use client";

import { Moon, Sun } from "lucide-react";
import { currentTheme, setTheme } from "@/lib/theme";

/** Light / dark switch. Both icons are always rendered; CSS shows the right one, so SSR and the first client render match. */
/** `className` must set the display, e.g. "inline-flex" or "hidden lg:inline-flex". */
export function ThemeToggle({ className = "inline-flex" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark mode"
      title="Light / dark"
      className={`theme-toggle h-8 w-8 items-center justify-center transition-colors duration-200 hover:text-[color:var(--c-primary)] ${className}`}
      style={{ border: "1px solid var(--c-border)", color: "var(--c-text)" }}
    >
      <Moon size={15} className="theme-icon-moon" />
      <Sun size={15} className="theme-icon-sun" />
    </button>
  );
}
