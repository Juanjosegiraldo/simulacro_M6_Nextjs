// i18n configuration - initializes i18n with react-i18next
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { translations } from "./translations";

// Only initialize once
if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: translations.en },
      es: { translation: translations.es },
      pt: { translation: translations.pt },
    },
    // Always initialize with the same language on server and client so the
    // first render matches. The stored language is applied after hydration
    // (see Providers) to avoid hydration mismatches.
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;
