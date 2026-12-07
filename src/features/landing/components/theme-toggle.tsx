"use client";

import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import type { WelcomeTheme } from "../constants/landing-theme";

interface ThemeToggleProps {
  theme: WelcomeTheme;
  onToggle: () => void;
  className?: string;
}

/**
 * Swaps the landing page between its cream and deep-teal treatments.
 *
 * The icon shows the mode the button will switch *to*, which is the convention
 * most users already expect from a sun/moon control.
 */
export function ThemeToggle({ theme, onToggle, className }: ThemeToggleProps) {
  const isDark = theme === "dark";
  const palette = WELCOME_PALETTE[theme];

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2",
        palette.hairline,
        palette.muted,
        "hover:text-current",
        palette.focusRing,
        className,
      )}
    >
      {isDark ? (
        <Sun aria-hidden="true" className="h-4 w-4" />
      ) : (
        <Moon aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
}
