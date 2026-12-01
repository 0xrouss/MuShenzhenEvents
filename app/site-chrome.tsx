"use client";

import { ArrowUpRight, CalendarDays, ChevronDown, Compass, Cpu, Languages, MapPin, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { chooseLanguage } from "../lib/language";
import { exploreCategory, withExploreCategory } from "./explore/categories";
import { useLanguage } from "./language-provider";
import { ThemeSelect } from "./theme-select";

const makerEventsPath = "/explore/maker-events";
const settingsId = "site-settings";
// Match the phone header styles in globals.css.
const phoneHeaderQuery = "(max-width: 640px)";

function isWithin(pathname: string, section: string) {
  return pathname === section || pathname.startsWith(`${section}/`);
}

function subscribeToPhoneHeader(onChange: () => void) {
  const media = window.matchMedia(phoneHeaderQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getPhoneHeader() {
  return window.matchMedia(phoneHeaderQuery).matches;
}

export function SiteHeader() {
  const { language, setLanguage, text } = useLanguage();
  const pathname = usePathname();
  const phoneHeader = useSyncExternalStore(subscribeToPhoneHeader, getPhoneHeader, () => false);
  const nativeSettings = phoneHeader && "popoverTargetElement" in HTMLButtonElement.prototype;
  const [settingsOpen, setSettingsOpen] = useState(false);
  const fallbackSettingsOpen = phoneHeader && !nativeSettings && settingsOpen;
  const navigationRef = useRef<HTMLElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const settingsPanelRef = useRef<HTMLDivElement>(null);
  const settingsToggleRef = useRef<HTMLButtonElement>(null);
  const categoryValues = useSearchParams().getAll("category");
  const isMakerEvents = isWithin(pathname, makerEventsPath);
  const isExplore = !isMakerEvents && isWithin(pathname, "/explore");
  const category = (isExplore || isMakerEvents) && categoryValues.length === 1
    ? exploreCategory(categoryValues[0])
    : undefined;
  const makerEventsHref = withExploreCategory(makerEventsPath, category);
  const destinations = [
    { key: "schedule", href: "/", label: text.scheduleNav, current: pathname === "/", Icon: CalendarDays },
    { key: "explore", href: "/explore", label: text.exploreNav, current: isExplore, Icon: Compass },
    { key: "maker-events", id: "maker-events", href: makerEventsHref, label: text.makerEventsNav, current: isMakerEvents, Icon: Cpu },
  ];

  useEffect(() => {
    const navigation = navigationRef.current;
    if (!phoneHeader || !navigation) return;

    const rootStyle = document.documentElement.style;
    const reserveNavigationSpace = () => {
      rootStyle.setProperty("--phone-nav-height", `${navigation.offsetHeight}px`);
    };
    reserveNavigationSpace();
    const observer = new ResizeObserver(reserveNavigationSpace);
    observer.observe(navigation, { box: "border-box" });
    return () => {
      observer.disconnect();
      rootStyle.removeProperty("--phone-nav-height");
    };
  }, [phoneHeader]);

  useEffect(() => {
    if (!fallbackSettingsOpen) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !settingsRef.current?.contains(event.target)) setSettingsOpen(false);
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setSettingsOpen(false);
      if (settingsRef.current?.contains(document.activeElement)) settingsToggleRef.current?.focus();
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [fallbackSettingsOpen]);

  function toggleSettings(event: MouseEvent<HTMLButtonElement>) {
    if (nativeSettings) {
      event.currentTarget.focus({ preventScroll: true });
      const offset = event.currentTarget.getBoundingClientRect().bottom + window.scrollY + 6;
      settingsPanelRef.current?.style.setProperty("--settings-offset", `${offset}px`);
    } else {
      setSettingsOpen((open) => !open);
    }
  }

  function closeSettings() {
    const panel = settingsPanelRef.current;
    if (nativeSettings && panel?.matches(":popover-open")) panel.hidePopover();
    setSettingsOpen(false);
  }

  const navigation = (
    <nav key="navigation" ref={navigationRef} className="site-nav" aria-label={text.mainNavigation}>
      {destinations.map(({ key, id, href, label, current, Icon }) => (
        <Link key={key} id={id} href={href} aria-current={current ? (pathname === href.split("?")[0] ? "page" : "location") : undefined} onNavigate={closeSettings}>
          <span className="site-nav-icon"><Icon size={17} aria-hidden="true" /></span>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
  const controls = (
    <div key="controls" ref={settingsRef} className="header-settings">
      <button
        ref={settingsToggleRef}
        className="header-settings-toggle"
        type="button"
        aria-label={text.settings}
        aria-controls={settingsId}
        aria-expanded={nativeSettings ? undefined : fallbackSettingsOpen}
        popoverTarget={nativeSettings ? settingsId : undefined}
        onClick={toggleSettings}
      >
        <SlidersHorizontal size={19} aria-hidden="true" />
      </button>
      <div
        ref={settingsPanelRef}
        id={settingsId}
        className="header-controls"
        popover={nativeSettings ? "auto" : undefined}
        data-open={fallbackSettingsOpen || undefined}
      >
        <div className="header-setting">
          <label className="header-setting-label" htmlFor="site-language">{text.language}</label>
          <div className="select-field language-select">
            <Languages className="language-icon" aria-hidden="true" size={16} />
            <select id="site-language" aria-label={text.language} value={language} onChange={(event) => setLanguage(chooseLanguage(event.target.value))}>
              <option value="en" lang="en">English</option>
              <option value="zh" lang="zh-CN">简体中文</option>
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" size={16} />
          </div>
        </div>
        <div className="header-setting">
          <label className="header-setting-label" htmlFor="site-appearance">{text.theme}</label>
          <ThemeSelect id="site-appearance" />
        </div>
      </div>
    </div>
  );

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">{text.skipToContent}</a>
      <div className="shell header-content">
        <Link className="brand" href="/" onNavigate={closeSettings}>
          <span className="brand-mark"><CalendarDays aria-hidden="true" size={19} /></span>
          muShenzhen
        </Link>
        {phoneHeader ? [controls, navigation] : [navigation, controls]}
      </div>
    </header>
  );
}

export function ScheduleHero() {
  const { language, text } = useLanguage();
  const author = <a href="https://x.com/0xRouss" target="_blank" rel="author noreferrer">Rouss</a>;

  return (
    <ShenzhenHero title={text.schedule} subtitle={text.programDates}>
      <p className="hero-byline">
        {language === "zh" ? <>由 {author} 用 ❤️ 制作</> : <>Made with ❤️ by {author}</>}
      </p>
    </ShenzhenHero>
  );
}

export function ShenzhenHero({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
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
        {children}
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { text } = useLanguage();
  const pathname = usePathname();
  if (isWithin(pathname, "/explore")) return null;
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
