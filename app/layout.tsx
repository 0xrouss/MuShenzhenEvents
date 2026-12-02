import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { locales, restoreLanguageBeforePaint } from "../lib/language";
import { getRequestLanguage } from "../lib/request-language";
import { restoreThemeBeforePaint, systemColorScheme } from "../lib/theme";
import { LanguageProvider } from "./language-provider";
import { SiteBrand, SiteHeader } from "./site-chrome";
import "@fontsource-variable/geist";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Event Schedule | muMaxxing",
    template: "%s | muMaxxing",
  },
  description: "Browse public muShenzhen events from Luma and Sola Day in Shenzhen time.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={locales.en} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content={systemColorScheme} />
        <script dangerouslySetInnerHTML={{ __html: `${restoreThemeBeforePaint}\n${restoreLanguageBeforePaint}` }} />
      </head>
      <body>
        <LanguageProvider initialLanguage={getRequestLanguage()}>
          <Suspense fallback={<header className="site-header"><div className="shell header-content"><SiteBrand /></div></header>}>
            <SiteHeader />
          </Suspense>
          <main id="main-content" tabIndex={-1}>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
