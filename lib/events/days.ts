import { locales, messages } from "../language";
import { SHENZHEN_TIME_ZONE, type EventListing, type Language, type LocalizedEvent } from "./types";

const shenzhenDate = new Intl.DateTimeFormat("en-US", {
  timeZone: SHENZHEN_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const shenzhenTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: SHENZHEN_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export type DatedEvent = LocalizedEvent & {
  firstDay: string;
  lastDay: string;
};

export function shenzhenDay(timestamp: number | string): string {
  const parts = shenzhenDate.formatToParts(new Date(timestamp));
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

export function formatShenzhenTime(timestamp: string): string {
  return shenzhenTime.format(new Date(timestamp));
}

// Calendar keys are plain dates. Use UTC for arithmetic and labels so the
// viewer's time zone cannot shift a day that has already been localized.
function calendarDate(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

export function addDays(day: string, amount: number): string {
  const date = calendarDate(day);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

export function mondayOfWeek(day: string): string {
  const weekday = calendarDate(day).getUTCDay();
  return addDays(day, -((weekday + 6) % 7));
}

export function startOfMonth(day: string, offset = 0): string {
  const date = calendarDate(day);
  date.setUTCMonth(date.getUTCMonth() + offset, 1);
  return date.toISOString().slice(0, 10);
}

export function daysInRange(firstDay: string, lastDay: string): string[] {
  const days: string[] = [];
  for (let day = firstDay; day <= lastDay; day = addDays(day, 1)) {
    days.push(day);
  }
  return days;
}

export function formatDay(day: string, options: Intl.DateTimeFormatOptions, locale = "en-US"): string {
  return calendarDate(day).toLocaleDateString(locale, { ...options, timeZone: "UTC" });
}

export function parseCalendarDay(value: unknown): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = calendarDate(value);
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value) ? value : null;
}

export function listingTimesDiffer(event: LocalizedEvent): boolean {
  return event.listings.some((listing) => (
    listing.startAt !== event.startAt || listing.endAt !== event.endAt || listing.allDay !== event.allDay
  ));
}

export function formatListingRange(listing: EventListing, language: Language, includeDate: boolean): string {
  const locale = locales[language];
  const shortDate = { month: "short", day: "numeric" } as const;
  const firstDay = shenzhenDay(listing.startAt);
  const firstDate = formatDay(firstDay, shortDate, locale);

  if (listing.allDay) {
    const lastDay = shenzhenDay(Math.max(Date.parse(listing.startAt), Date.parse(listing.endAt) - 1));
    if (lastDay !== firstDay) return `${firstDate} – ${formatDay(lastDay, shortDate, locale)}`;
    const allDay = messages[language].allDay;
    return includeDate ? `${firstDate} · ${allDay}` : allDay;
  }

  const endDay = shenzhenDay(listing.endAt);
  const startTime = formatShenzhenTime(listing.startAt);
  const endTime = formatShenzhenTime(listing.endAt);
  const start = includeDate || firstDay !== endDay ? `${firstDate}, ${startTime}` : startTime;
  const end = firstDay !== endDay ? `${formatDay(endDay, shortDate, locale)}, ${endTime}` : endTime;
  return listing.startAt === listing.endAt ? start : `${start} – ${end}`;
}

export function groupEventsByStartDay(events: LocalizedEvent[], visibleFrom?: string): Map<string, DatedEvent[]> {
  const days = new Map<string, DatedEvent[]>();

  for (const event of events) {
    const start = Date.parse(event.startAt);
    const end = Date.parse(event.endAt);
    const firstDay = shenzhenDay(start);
    const lastDay = shenzhenDay(Math.max(start, end - 1));
    if (visibleFrom && lastDay < visibleFrom) continue;
    const day = visibleFrom && firstDay < visibleFrom ? visibleFrom : firstDay;
    const datedEvent = { ...event, firstDay, lastDay };
    const entries = days.get(day);
    if (entries) entries.push(datedEvent);
    else days.set(day, [datedEvent]);
  }

  return days;
}
