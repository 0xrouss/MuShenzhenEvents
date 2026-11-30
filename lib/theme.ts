export type Theme = "system" | "light" | "dark";

export const colorSchemeSelector = 'meta[name="color-scheme"]';
export const systemColorScheme = "light dark";
export const themeStorageKey = "mushenzhen-color-scheme";

export function chooseTheme(value: string | null | undefined): Theme {
  return value === "light" || value === "dark" ? value : "system";
}

export const restoreThemeBeforePaint = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {}`;
