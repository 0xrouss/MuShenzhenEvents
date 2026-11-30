import { unstable_cache } from "next/cache";
import { readEventTextArchive } from "./archive";
import { shenzhenDay } from "./days";
import { deduplicateEvents } from "./deduplicate";
import { listingImageUrl, listingImages } from "./listing-text";
import { localizeLocation, splitTitle } from "./localize-text";
import { fetchLumaEvents, LUMA_CALENDAR_URL } from "./luma";
import { fetchSolaEvents, SOLA_CALENDAR_URL } from "./sola";
import { SHENZHEN_TIME_ZONE, type EventSource, type EventSourceSummary, type EventsFeed } from "./types";

const sources = {
  luma: { url: LUMA_CALENDAR_URL, fetchEvents: fetchLumaEvents },
  sola: { url: SOLA_CALENDAR_URL, fetchEvents: fetchSolaEvents },
};
const firstScheduleDay = "2026-11-26";

const getCachedEvents = unstable_cache(
  async (source: EventSource) => {
    const events = await sources[source].fetchEvents();
    return { events, fetchedAt: new Date().toISOString() };
  },
  ["mushenzhen-public-listings-v2"],
  { revalidate: 300 },
);

export async function getEvents(selectedSources: EventSource[] = ["luma", "sola"]): Promise<EventsFeed> {
  const [results, archive] = await Promise.all([
    Promise.all(selectedSources.map(async (source) => {
      const { url } = sources[source];
      try {
        const cached = await getCachedEvents(source);
        const events = cached.events.filter(({ startAt }) => shenzhenDay(startAt) >= firstScheduleDay);
        const summary: EventSourceSummary = { url, status: "ok", count: events.length, fetchedAt: cached.fetchedAt };
        return { source, summary, events };
      } catch (error) {
        console.error(`Failed to load muShenzhen events from ${source}`, error);
        const summary: EventSourceSummary = { url, status: "unavailable", count: 0, fetchedAt: null };
        return { source, summary, events: [] };
      }
    })),
    readEventTextArchive(),
  ]);

  const thumbnails = new Map<string, string>();
  for (const { original, thumbnailUrl } of Object.values(archive)) {
    if (original.imageUrl && thumbnailUrl) thumbnails.set(original.imageUrl, thumbnailUrl);
  }

  const events = deduplicateEvents(results.flatMap(({ events }) => events))
    .map((event) => {
      const titles = event.listings.map(({ title }) => splitTitle(title));
      const [archivedCover] = listingImages(event.listings.map(({ url }) => archive[url]?.original.imageUrl));
      const imageUrl = archivedCover ?? listingImageUrl(event.imageUrl);
      return {
        ...event,
        imageUrl,
        thumbnailUrl: imageUrl ? thumbnails.get(imageUrl) ?? null : null,
        titles: { en: titles.find(({ en }) => en)?.en ?? null, zh: titles.find(({ zh }) => zh)?.zh ?? null },
        locations: localizeLocation(event.location),
      };
    })
    .sort((a, b) => a.startAt.localeCompare(b.startAt) || a.id.localeCompare(b.id));

  return {
    timeZone: SHENZHEN_TIME_ZONE,
    count: events.length,
    sources: Object.fromEntries(results.map(({ source, summary }) => [source, summary])),
    events,
  };
}

export async function eventsResponse(selectedSources: EventSource[]): Promise<Response> {
  const feed = await getEvents(selectedSources);
  const anySourceAvailable = Object.values(feed.sources).some((summary) => summary.status === "ok");

  return Response.json(feed, {
    status: anySourceAvailable ? 200 : 502,
    headers: { "Cache-Control": "no-store" },
  });
}
