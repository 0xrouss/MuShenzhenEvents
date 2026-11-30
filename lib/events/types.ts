export const SHENZHEN_TIME_ZONE = "Asia/Shanghai";

export type EventSource = "luma" | "sola";
export type Language = "en" | "zh";
export type LocalizedText = Record<Language, string | null>;

export type EventCoordinates = { latitude: number; longitude: number };
export type EventMapLocation = { coordinates?: EventCoordinates; address?: string };

export type CalendarEvent = {
  id: string;
  source: EventSource;
  title: string;
  startAt: string;
  endAt: string;
  allDay: boolean;
  status: "scheduled" | "closed" | "cancelled";
  location: string | null;
  mapLocation?: EventMapLocation;
  imageUrl: string | null;
  url: string;
};

export type SourceEvent = CalendarEvent & { externalUrl?: string | null };

export type EventListing = Pick<CalendarEvent, "id" | "source" | "title" | "url" | "startAt" | "endAt" | "allDay" | "status">;

export type ScheduleEvent = CalendarEvent & { listings: EventListing[] };
export type LocalizedEvent = ScheduleEvent & { titles: LocalizedText; locations: LocalizedText; thumbnailUrl: string | null };

export type EventSourceSummary = {
  url: string;
  status: "ok" | "unavailable";
  count: number;
  fetchedAt: string | null;
};

export type EventsFeed = {
  timeZone: string;
  count: number;
  sources: Partial<Record<EventSource, EventSourceSummary>>;
  events: LocalizedEvent[];
};
