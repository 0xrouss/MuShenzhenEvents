import { isRegistrationClosed, type Language, type LocalizedEvent } from "./events/types";

export const languageCookie = "mushenzhen-language";
export const locales = { en: "en-US", zh: "zh-CN" } as const;
export const sourceNames = { luma: "Luma", sola: "Sola Day" } as const;

export const restoreLanguageBeforePaint = `if (document.cookie.split(/;\\s*/).includes(${JSON.stringify(`${languageCookie}=zh`)})) {
  document.documentElement.lang = ${JSON.stringify(locales.zh)};
}`;

export function chooseLanguage(value: unknown): Language {
  return value === "zh" ? "zh" : "en";
}

export function eventTitle(event: LocalizedEvent, language: Language): string {
  const title = event.titles[language] ?? event.titles[language === "en" ? "zh" : "en"] ?? event.title;
  return event.status === "pending" ? `${messages[language].pending} · ${title}` : title;
}

export function eventLocation(event: LocalizedEvent, language: Language): string | null {
  return event.locations[language] ?? event.locations[language === "en" ? "zh" : "en"] ?? event.location;
}

export function eventClosure(event: LocalizedEvent, language: Language) {
  const closed = event.listings.filter(isRegistrationClosed);
  if (!closed.length) return null;

  const text = messages[language];
  if (closed.length === event.listings.length) {
    return { label: text.registrationClosed, shortLabel: text.closed };
  }

  const provider = closed.find(({ source }) => (
    event.listings.every((listing) => listing.source !== source || isRegistrationClosed(listing))
  ))?.source;
  if (!provider) return null;

  const name = provider === "sola" ? "Sola" : sourceNames[provider];
  return { label: text.closedOn(name), shortLabel: text.closedOnShort(name) };
}

export const messages = {
  en: {
    settings: "Settings",
    language: "Language",
    theme: "Appearance",
    themeOptions: { system: "System", light: "Light", dark: "Dark" },
    systemTheme: (scheme: string) => `System (${scheme})`,
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    scheduleNav: "Schedule",
    exploreNav: "Explore",
    makerEventsNav: "Maker events",
    schedule: "Event schedule",
    city: "Shenzhen, China",
    programDates: "Main program · Nov 29 – Dec 18, 2026",
    shenzhenTime: "Shenzhen time",
    scheduleView: "Schedule view",
    listView: "List",
    calendarView: "Calendar",
    calendarPeriod: "Calendar period",
    calendarSpan: { day: "Day", week: "Week", month: "Month" },
    openCalendarDay: (date: string) => `Open ${date} in day view`,
    jumpToDate: "Jump to date",
    pastEvents: "Past events",
    previousPeriod: { day: "Previous day", week: "Previous week", month: "Previous month" },
    nextPeriod: { day: "Next day", week: "Next week", month: "Next month" },
    moreEvents: (count: number) => `+${count} more`,
    eventCount: (count: number) => `${count} ${count === 1 ? "event" : "events"}`,
    noEvents: "No events are listed.",
    noUpcomingEvents: "No upcoming events.",
    allDay: "All day",
    multiDay: "Multi-day",
    timesVary: "Times vary by listing",
    closed: "Closed",
    registrationClosed: "Registration closed",
    closedOn: (source: string) => `Closed on ${source}`,
    closedOnShort: (source: string) => `${source} closed`,
    cancelled: "Cancelled",
    pending: "Pending confirmation",
    loading: "Loading events…",
    loadError: "Couldn’t load events.",
    unavailable: (sources: string[]) => `${sources.join(" and ")} events are temporarily unavailable.`,
    retry: "Retry",
    listingFor: (source: string, title: string) => `${source} listing for ${title}`,
    locationMap: (location: string) => `Map of ${location}`,
    openInAmap: "Open in Amap",
    searchInAmap: "Search in Amap",
    about: "About this event",
    eventImages: "Event images",
    openCover: (title: string) => `Open the original cover for ${title}`,
    openEventImage: (title: string, number: number) => `Open image ${number} for ${title}`,
    originalListings: "Original listings",
    noDescription: "The organizer hasn’t published a description.",
    originalLanguage: { en: "Published in English", zh: "Published in Chinese" },
    from: (source: string) => `From ${source}`,
    translatedFrom: (source: string) => `Translated from ${source}`,
  },
  zh: {
    settings: "设置",
    language: "语言",
    theme: "外观",
    themeOptions: { system: "跟随系统", light: "浅色", dark: "深色" },
    systemTheme: (scheme: string) => `跟随系统（${scheme}）`,
    skipToContent: "跳至正文",
    mainNavigation: "主导航",
    scheduleNav: "活动日程",
    exploreNav: "探索深圳",
    makerEventsNav: "创客活动",
    schedule: "活动日程",
    city: "中国深圳",
    programDates: "主会期 · 2026 年 11 月 29 日至 12 月 18 日",
    shenzhenTime: "深圳时间",
    scheduleView: "日程视图",
    listView: "列表",
    calendarView: "日历",
    calendarPeriod: "日历范围",
    calendarSpan: { day: "日", week: "周", month: "月" },
    openCalendarDay: (date: string) => `查看${date}的日程`,
    jumpToDate: "跳转日期",
    pastEvents: "往期活动",
    previousPeriod: { day: "上一天", week: "上一周", month: "上一月" },
    nextPeriod: { day: "下一天", week: "下一周", month: "下一月" },
    moreEvents: (count: number) => `另有 ${count} 场`,
    eventCount: (count: number) => `${count} 场活动`,
    noEvents: "暂无活动。",
    noUpcomingEvents: "暂无即将举行的活动。",
    allDay: "全天",
    multiDay: "跨日活动",
    timesVary: "各平台时间不同",
    closed: "已关闭",
    registrationClosed: "报名已关闭",
    closedOn: (source: string) => `${source} 报名已关闭`,
    closedOnShort: (source: string) => `${source} 已关闭`,
    cancelled: "已取消",
    pending: "待确认",
    loading: "正在加载活动…",
    loadError: "无法加载活动。",
    unavailable: (sources: string[]) => `暂时无法获取 ${sources.join(" 和 ")} 的活动。`,
    retry: "重试",
    listingFor: (source: string, title: string) => `在 ${source} 查看${title}`,
    locationMap: (location: string) => `${location}的地图`,
    openInAmap: "在高德地图中打开",
    searchInAmap: "在高德地图中搜索",
    about: "活动介绍",
    eventImages: "活动图片",
    openCover: (title: string) => `查看${title}的原始封面`,
    openEventImage: (title: string, number: number) => `查看${title}的第 ${number} 张图片`,
    originalListings: "原始活动页面",
    noDescription: "主办方尚未发布活动介绍。",
    originalLanguage: { en: "原文为英文", zh: "原文为中文" },
    from: (source: string) => `来源 ${source}`,
    translatedFrom: (source: string) => `译自 ${source}`,
  },
};
