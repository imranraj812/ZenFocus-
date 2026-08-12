import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { LANGUAGES, TRANSLATIONS, Language, TranslationSchema } from "./translations";

interface LocaleContextType {
  currentLanguage: Language;
  setLanguage: (code: string) => void;
  t: TranslationSchema;
  isRtl: boolean;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [langCode, setLangCode] = useState<string>(() => {
    return localStorage.getItem("zenfocus_language") || "en";
  });

  const currentLanguage = useMemo(
    () => LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0],
    [langCode]
  );

  const isRtl = !!currentLanguage.isRtl;

  const t = useMemo(() => {
    const rawT = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS["en"];
    const englishT = TRANSLATIONS["en"];
    return new Proxy(rawT, {
      get(target, prop: string) {
        if (prop in target && (target as any)[prop] !== undefined && (target as any)[prop] !== "") {
          return (target as any)[prop];
        }
        return (englishT as any)[prop] ?? "";
      },
    }) as TranslationSchema;
  }, [currentLanguage.code]);

  useEffect(() => {
    localStorage.setItem("zenfocus_language", currentLanguage.code);
    document.documentElement.lang = currentLanguage.code;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [currentLanguage, isRtl]);

  const setLanguage = (code: string) => {
    if (LANGUAGES.some((l) => l.code === code)) {
      setLangCode(code);
    }
  };

  return (
    <LocaleContext.Provider value={{ currentLanguage, setLanguage, t, isRtl }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
};

