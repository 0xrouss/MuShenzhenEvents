"use client";

import { ChevronDown, Moon, Sun, SunMoon } from "lucide-react";
import { useEffect, useState } from "react";
import { chooseTheme, colorSchemeSelector, systemColorScheme, themeStorageKey, type Theme } from "../lib/theme";
import { useLanguage } from "./language-provider";

function applyTheme(theme: Theme) {
  const scheme = theme === "system" ? systemColorScheme : theme;
  const meta = document.querySelector<HTMLMetaElement>(colorSchemeSelector);
  if (meta) meta.content = scheme;
  if (!CSS.supports("selector(:has(*))")) document.documentElement.style.colorScheme = scheme;
}

export function ThemeSelect({ id }: { id?: string }) {
  const { text } = useLanguage();
  const [theme, setTheme] = useState<Theme>("system");
  const [systemTheme, setSystemTheme] = useState<Exclude<Theme, "system">>();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function syncSystemTheme() {
      setSystemTheme(preference.matches ? "dark" : "light");
    }

    function syncStoredTheme(event: StorageEvent) {
      if ((event.key !== themeStorageKey && event.key !== null) || event.storageArea !== localStorage) return;
      const nextTheme = chooseTheme(event.newValue);
      applyTheme(nextTheme);
      setTheme(nextTheme);
    }

    const initialTheme = chooseTheme(
      document.documentElement.dataset.theme ?? document.querySelector<HTMLMetaElement>(colorSchemeSelector)?.content,
    );
    applyTheme(initialTheme);
    delete document.documentElement.dataset.theme;
    setTheme(initialTheme);
    syncSystemTheme();
    preference.addEventListener("change", syncSystemTheme);
    window.addEventListener("storage", syncStoredTheme);
    return () => {
      preference.removeEventListener("change", syncSystemTheme);
      window.removeEventListener("storage", syncStoredTheme);
    };
  }, []);

  function selectTheme(nextTheme: Theme) {
    applyTheme(nextTheme);
    setTheme(nextTheme);
    try {
      if (nextTheme === "system") localStorage.removeItem(themeStorageKey);
      else localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The choice still applies for this page if the browser blocks storage.
    }
  }

  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : SunMoon;

  return (
    <div className="select-field theme-select">
      <span className="theme-indicator" aria-hidden="true"><ThemeIcon size={17} /></span>
      <select id={id} aria-label={text.theme} title={text.theme} value={theme} onChange={(event) => selectTheme(chooseTheme(event.currentTarget.value))}>
        <option value="system">{systemTheme ? text.systemTheme(text.themeOptions[systemTheme]) : text.themeOptions.system}</option>
        <option value="light">{text.themeOptions.light}</option>
        <option value="dark">{text.themeOptions.dark}</option>
      </select>
      <ChevronDown className="select-chevron" aria-hidden="true" size={16} />
    </div>
  );
}
