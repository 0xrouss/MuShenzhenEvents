"use client";

import { useRouter } from "next/navigation";
import { createContext, use, useContext, useState, type ReactNode } from "react";
import type { Language } from "../lib/events/types";
import { languageCookie, locales, messages } from "../lib/language";

const LanguageContext = createContext<{ language: Language | Promise<Language>; setLanguage: (language: Language) => void } | null>(null);

export function LanguageProvider({ initialLanguage, children }: { initialLanguage: Promise<Language>; children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>();
  const router = useRouter();

  function setLanguage(nextLanguage: Language) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${languageCookie}=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    document.documentElement.lang = locales[nextLanguage];
    updateLanguage(nextLanguage);
    router.refresh();
  }

  return <LanguageContext.Provider value={{ language: language ?? initialLanguage, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const settings = useContext(LanguageContext);
  if (!settings) throw new Error("Expected the language provider");
  const language = typeof settings.language === "string" ? settings.language : use(settings.language);
  return { language, setLanguage: settings.setLanguage, locale: locales[language], text: messages[language] };
}
