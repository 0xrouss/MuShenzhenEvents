import type { Metadata } from "next";
import type { ReactNode } from "react";
import { locales } from "../lib/language";
import { getRequestLanguage } from "../lib/request-language";
import { restoreThemeBeforePaint, systemColorScheme } from "../lib/theme";
import { LanguageProvider } from "./language-provider";
import { SiteFooter, SiteHeader } from "./site-chrome";
import "@fontsource-variable/geist";
import "./globals.css";

export const metadata: Metadata = {
  title: "Event Schedule | muShenzhen",
  description: "Browse the muShenzhen event schedule from Luma and Sola Day in Shenzhen time.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const language = await getRequestLanguage();
  return (
    <html lang={locales[language]} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content={systemColorScheme} />
        {/* Apply saved colors before paint while React hydrates the color-scheme metadata. */}
        <script dangerouslySetInnerHTML={{ __html: restoreThemeBeforePaint }} />
      </head>
      <body>
        <LanguageProvider initialLanguage={language}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
