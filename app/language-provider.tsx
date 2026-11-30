"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Language } from "../lib/events/types";
import { languageCookie, locales, messages } from "../lib/language";

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void } | null>(null);

export function LanguageProvider({ initialLanguage, children }: { initialLanguage: Language; children: ReactNode }) {
  const [language, updateLanguage] = useState(initialLanguage);

  function setLanguage(nextLanguage: Language) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${languageCookie}=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    document.documentElement.lang = locales[nextLanguage];
    updateLanguage(nextLanguage);
  }

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const settings = useContext(LanguageContext);
  if (!settings) throw new Error("Expected the language provider");
  return { ...settings, locale: locales[settings.language], text: messages[settings.language] };
}
