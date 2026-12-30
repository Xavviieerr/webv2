import i18n from "@/lib/i18n";
import { getLanguageForLocalizedPath } from "@/lib/localized-routes";
import { languageStore, setLanguage } from "@/slice/changeLangSlice";
import { useAppDispatch } from "@/types/hooks";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export const useInitTranslation = () => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  useEffect(() => {
    // A localized URL decides its language; other routes follow the stored
    // preference.
    const lang = getLanguageForLocalizedPath(pathname) ?? languageStore.getLang();
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "urhobo" ? "urh" : "en";
    }
    if (typeof i18n.changeLanguage === "function") {
      void i18n.changeLanguage(lang);
    }
    dispatch(setLanguage(lang));
  }, [pathname, dispatch]);
};
