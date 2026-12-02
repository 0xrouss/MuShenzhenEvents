import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { readEventTextArchive } from "./archive";
import { shenzhenDay } from "./days";
import { deduplicateEvents } from "./deduplicate";
import { listingImageUrl, listingImages, withArchivedRegistration } from "./listing-text";
import { localizeLocation, splitTitle } from "./localize-text";
import { fetchLumaEvents, LUMA_CALENDAR_URL } from "./luma";
import { fetchSolaEvents, SOLA_CALENDAR_URL } from "./sola";
import { SHENZHEN_TIME_ZONE, type EventSource, type EventSourceSummary, type EventsFeed } from "./types";

const sources = {
  luma: { url: LUMA_CALENDAR_URL, fetchEvents: fetchLumaEvents },
  sola: { url: SOLA_CALENDAR_URL, fetchEvents: fetchSolaEvents },
};
const firstScheduleDay = "2026-11-26";
// Sola renders these default covers in the browser with the listing title and start time.
const solaDefaultCovers = new Map([
  ["sola:3n3llfx333mw7", {
    title: "Physical AI Basics Workshop",
    startAt: "2026-12-04T05:30:00.000Z",
    imageUrl: "/event-covers/physical-ai-basics.webp",
    thumbnailUrl: "/event-thumbnails/physical-ai-basics.webp",
  }],
  ["sola:3n3itv4rj7rr3", {
    title: "Fountain Workshop",
    startAt: "2026-12-08T06:00:00.000Z",
    imageUrl: "/event-covers/fountain-workshop.webp",
    thumbnailUrl: "/event-thumbnails/fountain-workshop.webp",
  }],
]);

async function getCachedEvents(source: EventSource) {
  "use cache: remote";
  cacheLife({ revalidate: 300 });
  const events = await sources[source].fetchEvents();
  return { events, fetchedAt: new Date().toISOString() };
}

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
      const publishedCover = archivedCover ?? listingImageUrl(event.imageUrl);
      const fallback = event.listings.map(({ id, title, startAt }) => {
        const cover = solaDefaultCovers.get(id);
        return cover?.title === title && cover.startAt === startAt ? cover : undefined;
      }).find(Boolean);
      return {
        ...withArchivedRegistration(event, archive),
        imageUrl: publishedCover ?? fallback?.imageUrl ?? null,
        thumbnailUrl: publishedCover ? thumbnails.get(publishedCover) ?? null : fallback?.thumbnailUrl ?? null,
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

export function hasAvailableSource(feed: EventsFeed) {
  return Object.values(feed.sources).some((summary) => summary.status === "ok");
}

export async function eventsResponse(selectedSources: EventSource[]): Promise<Response> {
  await connection();
  const feed = await getEvents(selectedSources);
  return Response.json(feed, {
    status: hasAvailableSource(feed) ? 200 : 502,
    headers: { "Cache-Control": "no-store" },
  });
}
