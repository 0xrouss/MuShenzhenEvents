import ICAL from "ical.js";
import { readCoordinates } from "./event-map";
import type { CalendarEvent } from "./types";

export const LUMA_CALENDAR_URL = "https://luma.com/the_mu";
const LUMA_FEED_URL = "https://api.lu.ma/ics/get?entity=calendar&id=cal-1IFMkJfGqP0OSGp";
const PROGRAM_START = Date.parse("2026-11-29T00:00:00+08:00");
const PROGRAM_END = Date.parse("2026-12-19T00:00:00+08:00");
const SOGOOD_RIDE_ID = "evt-sGy9nqmk1BbDOAf";
const publishedVenueById = new Map([
  ["evt-1yi8HmHA7h33EyB", "OCT-LOFT Creative Cultural Park, Shenzhen"], // Park named in the public Claw Hack description
]);

function toTimestamp(time: InstanceType<typeof ICAL.Time>): string {
  if (time.isDate || time.zone === ICAL.Timezone.localTimezone) {
    const localTime = time.isDate ? `${time.toString()}T00:00:00` : time.toString();
    return new Date(`${localTime}+08:00`).toISOString();
  }

  return time.toJSDate().toISOString();
}

export async function fetchLumaEvents(): Promise<CalendarEvent[]> {
  const response = await fetch(LUMA_FEED_URL, {
    headers: { Accept: "text/calendar" },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`Luma calendar returned HTTP ${response.status}`);
  }

  const calendar = new ICAL.Component(ICAL.parse(await response.text()));
  if (calendar.name !== "vcalendar") {
    throw new Error("Luma returned an invalid iCalendar feed");
  }

  const events: CalendarEvent[] = [];
  for (const component of calendar.getAllSubcomponents("vevent")) {
    const event = new ICAL.Event(component);
    const sourceId = event.uid?.split("@")[0];
    const title = event.summary?.trim();
    const start = event.startDate;
    if (!sourceId || !title || !start) {
      throw new Error("Luma calendar event is missing an ID, title, or start date");
    }

    const startAt = toTimestamp(start);
    const startTime = Date.parse(startAt);
    const inProgram = startTime >= PROGRAM_START && startTime < PROGRAM_END;
    const isLeadUp = /\bmu[\s-]*shenzhen\b/i.test(title) || sourceId === SOGOOD_RIDE_ID;
    if (!inProgram && !isLeadUp) continue;

    const eventUrl = event.description?.match(/Get up-to-date information at: (https:\/\/(?:luma\.com|lu\.ma)\/[^\s]+)/)?.[1];
    const label = event.location?.trim();
    const listedLocation = label && !/^https?:\/\//i.test(label) ? label : null;
    const location = listedLocation ?? publishedVenueById.get(sourceId) ?? null;
    const geo = component.getFirstPropertyValue("geo");
    const coordinates = listedLocation && Array.isArray(geo) ? readCoordinates(geo[0], geo[1]) : undefined;
    events.push({
      id: `luma:${sourceId}`,
      source: "luma",
      title,
      startAt,
      endAt: toTimestamp(event.endDate),
      allDay: start.isDate,
      status: component.getFirstPropertyValue("status") === "CANCELLED" ? "cancelled" : "scheduled",
      location,
      ...(coordinates && { mapLocation: { coordinates } }),
      imageUrl: null,
      url: eventUrl ?? `https://luma.com/event/${encodeURIComponent(sourceId)}`,
    });
  }

  return events;
}
