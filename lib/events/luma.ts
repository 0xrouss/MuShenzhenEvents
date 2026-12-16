import ICAL from "ical.js";
import { readCoordinates } from "./event-map";
import { fetchPublicLumaEvent } from "./listing-text";
import type { CalendarEvent } from "./types";

export const LUMA_CALENDAR_URL = "https://luma.com/the_mu";
const LUMA_FEED_URL = "https://api.lu.ma/ics/get?entity=calendar&id=cal-1IFMkJfGqP0OSGp";
const PROGRAM_START = Date.parse("2026-11-29T00:00:00+08:00");
const PROGRAM_END = Date.parse("2026-12-19T00:00:00+08:00");
const SOGOOD_RIDE_ID = "evt-sGy9nqmk1BbDOAf";
// The program links these public events even when the iCalendar feed omits them.
const linkedEventUrls = [
  "https://luma.com/team-j8tg",
  "https://luma.com/nxr53nvg",
  "https://luma.com/xs8p5f6w",
  "https://luma.com/5qn54uk7",
  "https://luma.com/des3nj6r",
  "https://luma.com/9dvpb26c",
  "https://luma.com/the-r3tn", // Biotech Week remains public while the program is in progress.
  "https://luma.com/the-rd4g", // Alpha Camp Pop-Up remains public after the event.
  "https://luma.com/lc7s15ch", // Founders Pitch
  "https://luma.com/01mkdbpc", // AAIF Shenzhen meetup
  "https://luma.com/fptlcxty", // Founders Breakfast Shenzhen #002
  "https://luma.com/3vperchk", // INNOHUB's embodied AI meetup
  "https://luma.com/hackquest-tfaj", // Proof of Intelligence AI Ideathon
  "https://luma.com/the-vuqr", // AI Week
  "https://luma.com/the-8hzb", // TapNow AI short film workshop
  "https://luma.com/the-i8e5", // Open Agent Day
  "https://luma.com/the-yt4c", // How Agents Deliver Real Work
  "https://luma.com/the-sfl7", // Vibe Jam
];
const c2ExhibitionHall = "华侨城创意文化园北区C2展厅";
const publishedVenueById = new Map<string, { feed: string | null; page?: string; venue: string }>([
  ["evt-3A6tuPMQKoXghCF", { feed: null, venue: "Online" }], // Final community call on Google Meet
  ["evt-4Q0jNCfy49MlhGp", { feed: null, venue: "TBA" }], // Merchandise pickup
  ["evt-9yQFp7Ps4IkuIHj", { feed: null, venue: "TBA" }], // Litchee Lab paid workshop
  ["evt-1yi8HmHA7h33EyB", { feed: null, venue: c2ExhibitionHall }], // Claw Hack
  ["evt-2BfqezBKA0fEUjI", { feed: "Nanshan, Shenzhen, Guangdong Province, China", page: "OCT-Loft Northern District C2 Exhibition Hall, Shenzhen", venue: c2ExhibitionHall }], // ClawCon
  ["evt-BiDbP1d2JXO3E7m", { feed: "华侨城创意文化园, China, Guang Dong Sheng, Shen Zhen Shi, Nan Shan Qu, 创意文化园 邮政编码: 518053", venue: c2ExhibitionHall }], // Hardware Playground
  ["evt-7YKB47JhsA5Gpfs", { feed: null, page: "Shenzhen, China", venue: "Nanshan, Shenzhen, Guangdong Province, China" }], // Robotics tour
  ["evt-PaRsNmaRHoE4UaM", { feed: "Shenzhen, Guangdong Province, China", page: "Shenzhen", venue: "Shenzhen, Guangdong Province, China" }], // Biotech Week
  ["evt-FDUcCvVR19HgXR2", { feed: "Shenzhen, Guangdong Province, China", page: "Shenzhen", venue: "Shenzhen, Guangdong Province, China" }], // AI Week
  ["evt-S8Qdnx8xM1fNh8Z", { feed: "华侨城创意文化园", page: "华侨城创意文化园", venue: "B 小剧场 / Small event space" }],
  ["evt-AUvNkaiDvj8wMQd", { feed: null, venue: "Main entrance, Sea World Culture and Arts Center, Shekou / 蛇口海上世界文化艺术中心正门" }],
  ["evt-nF1aVBdWPMg3CiA", { feed: "C2, OCT-LOFT Creative Culture Park, Nanshan", venue: c2ExhibitionHall }],
  ["evt-V6j1iwwrLOicz5K", {
    feed: "Shenzhen, China",
    venue: "INNO100, Level 1, North Hall, Shenzhen Bay Culture Square, Nanshan (northeast entrance near Talent Park) / 深圳市南山区深圳湾文化广场北馆 L1 层 INNO100（东北门，近人才公园）",
  }],
]);

function toTimestamp(time: InstanceType<typeof ICAL.Time>): string {
  if (time.isDate || time.zone === ICAL.Timezone.localTimezone) {
    const localTime = time.isDate ? `${time.toString()}T00:00:00` : time.toString();
    return new Date(`${localTime}+08:00`).toISOString();
  }

  return time.toJSDate().toISOString();
}

async function fetchLumaCalendarEvents(): Promise<CalendarEvent[]> {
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
    const published = publishedVenueById.get(sourceId);
    const location = published && (listedLocation === published.feed || listedLocation === published.page) ? published.venue : listedLocation;
    const geo = component.getFirstPropertyValue("geo");
    const coordinates = location && location === listedLocation && Array.isArray(geo) ? readCoordinates(geo[0], geo[1]) : undefined;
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

export async function fetchLumaEvents(): Promise<CalendarEvent[]> {
  const [events, linkedEvents] = await Promise.all([
    fetchLumaCalendarEvents(),
    Promise.allSettled(linkedEventUrls.map(fetchPublicLumaEvent)),
  ]);
  const ids = new Set(events.map(({ id }) => id));
  for (const [index, result] of linkedEvents.entries()) {
    if (result.status === "rejected") {
      console.error(`Failed to load linked Luma event ${linkedEventUrls[index]}`, result.reason);
    } else {
      const event = result.value;
      if (ids.has(event.id)) continue;
      const published = publishedVenueById.get(event.id.slice("luma:".length));
      events.push(published && published.page === event.location ? { ...event, location: published.venue } : event);
      ids.add(event.id);
    }
  }
  return events;
}
