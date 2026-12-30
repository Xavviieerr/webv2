import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";

// Preload common namespace so translations are available on first paint (avoids i18n placeholders on load/refresh)
import enCommon from "../../public/locales/en/common.json";
import urhoboCommon from "../../public/locales/urhobo/common.json";

// Start every render with the same language on the server and client so the
// first client render hydrates the server HTML. Stored preferences are applied
// after mount by useInitTranslation.
const getDefaultLang = () => "en";

if (!i18n.isInitialized) {
  i18n
    .use(HttpBackend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      lng: getDefaultLang(),
      fallbackLng: "en",
      defaultNS: "common",
      ns: ["common"],
      resources: {
        en: { common: enCommon as Record<string, string> },
        urhobo: { common: urhoboCommon as Record<string, string> },
      },
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ["localStorage", "sessionStorage", "navigator"],
        caches: ["localStorage", "sessionStorage"],
        lookupLocalStorage: "lang",
        lookupSessionStorage: "lang",
      },
      react: {
        useSuspense: false,
      },
      backend: {
        loadPath: "/locales/{{lng}}/{{ns}}.json",
      },
    });
}

export default i18n;

