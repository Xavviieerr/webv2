"use client";

import { useCallback, useEffect, useState } from "react";

import {
  DEFAULT_WELCOME_THEME,
  WELCOME_THEME_STORAGE_KEY,
  isWelcomeTheme,
  nextWelcomeTheme,
  type WelcomeTheme,
} from "../constants/landing-theme";

interface UseWelcomeThemeResult {
  theme: WelcomeTheme;
  toggleTheme: () => void;
}

/**
 * Page-scoped colour mode for the welcome landing page.
 *
 * Deliberately independent of any global provider: the rest of the app has no
 * colour-mode system, and this page only needs to swap its own surfaces and
 * wordmark. The stored preference is read after mount to keep the server and
 * first client render identical.
 */
export function useWelcomeTheme(): UseWelcomeThemeResult {
  const [theme, setTheme] = useState<WelcomeTheme>(DEFAULT_WELCOME_THEME);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(WELCOME_THEME_STORAGE_KEY);
      if (isWelcomeTheme(stored)) {
        setTheme(stored);
      }
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the
      // default palette is a perfectly valid fallback.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const updated = nextWelcomeTheme(current);
      try {
        window.localStorage.setItem(WELCOME_THEME_STORAGE_KEY, updated);
      } catch {
        // Persisting the choice is a nicety, not a requirement.
      }
      return updated;
    });
  }, []);

  return { theme, toggleTheme };
}
