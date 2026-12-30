"use client";

import { useCallback, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import i18n from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/localized-routes";
import { setLanguage, type Language } from "@/slice/changeLangSlice";
import { useAppDispatch, useAppSelector } from "@/types/hooks";

/**
 * Single source of truth for switching the interface language. Every control
 * (dropdown, segmented toggle, future settings page) goes through this hook so
 * redux, i18n, the cookie/localStorage store and route mapping never drift.
 */
export function useLanguageSwitch() {
  const router = useRouter();
  const pathname = usePathname();
  const language = useAppSelector((state) => state.language.language) as Language;
  const dispatch = useAppDispatch();

  // Keep i18next aligned with the stored preference, including on first mount
  // and on any external change to the redux language.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language === "urhobo" ? "urh" : "en";
    }
    if (typeof i18n.changeLanguage === "function") {
      void i18n.changeLanguage(language);
    }
  }, [language]);

  const changeLanguage = useCallback(
    (next: Language) => {
      if (next === language) return;

      dispatch(setLanguage(next));
      if (typeof i18n.changeLanguage === "function") {
        void i18n.changeLanguage(next);
      }

      const mapped = getLocalizedPath(pathname, next);
      if (mapped && mapped !== pathname) {
        window.setTimeout(() => router.push(mapped), 100);
      }
    },
    [dispatch, language, pathname, router],
  );

  return { language, changeLanguage };
}

export type { Language };
