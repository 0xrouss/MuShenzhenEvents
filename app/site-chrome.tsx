"use client";

import { ArrowUpRight, CalendarDays, ChevronDown, Clock3, Languages, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { chooseLanguage } from "../lib/language";
import { useLanguage } from "./language-provider";
import { ThemeSelect } from "./theme-select";

export function SiteHeader() {
  const { language, setLanguage, text } = useLanguage();
  const pathname = usePathname();
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">{text.skipToContent}</a>
      <div className="shell header-content">
        <Link className="brand" href="/">
          <span className="brand-mark"><CalendarDays aria-hidden="true" size={19} /></span>
          muShenzhen
        </Link>
        <nav className="site-nav" aria-label={text.mainNavigation}>
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>{text.scheduleNav}</Link>
          <Link href="/explore" aria-current={pathname === "/explore" ? "page" : pathname.startsWith("/explore/") ? "location" : undefined}>
            {text.exploreNav}
          </Link>
        </nav>
        <div className="header-controls">
          <div className="timezone" role="group" aria-label={text.shenzhenTime}>
            <Clock3 aria-hidden="true" size={16} />
            <span className="timezone-label">{text.shenzhenTime}</span>
            <span className="timezone-offset">UTC+8</span>
          </div>
          <div className="language-select">
            <Languages className="language-icon" aria-hidden="true" size={16} />
            <select className="control" aria-label={text.language} value={language} onChange={(event) => setLanguage(chooseLanguage(event.target.value))}>
              <option value="en" lang="en">English</option>
              <option value="zh" lang="zh-CN">简体中文</option>
            </select>
            <ChevronDown className="language-chevron" aria-hidden="true" size={14} />
          </div>
          <ThemeSelect />
        </div>
      </div>
    </header>
  );
}

export function ScheduleHero() {
  const { text } = useLanguage();
  return <ShenzhenHero title={text.schedule} subtitle={text.programDates} />;
}

export function ShenzhenHero({ title, subtitle }: { title: string; subtitle: string }) {
  const { text } = useLanguage();
  return (
    <section className="hero" aria-labelledby="page-title">
      <Image
        src="/shenzhen-skyline.webp"
        alt=""
        className="hero-image"
        fill
        preload
        sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1088px) calc(100vw - 64px), 1024px"
      />
      <div className="hero-content">
        <p className="hero-location"><MapPin aria-hidden="true" size={14} /> {text.city}</p>
        <h1 id="page-title">{title}</h1>
        <p className="hero-dates">{subtitle}</p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { text } = useLanguage();
  return (
    <footer className="shell site-footer">
      <span>{text.sources}</span>
      <a href="https://luma.com/the_mu" target="_blank" rel="noreferrer">
        Luma <ArrowUpRight aria-hidden="true" size={14} />
      </a>
      <a href="https://sola.day/event/mushenzhen" target="_blank" rel="noreferrer">
        Sola Day <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    </footer>
  );
}
