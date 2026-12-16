import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { cache } from "react";
import eventFeed from "../../data/event-feed.json";
import { readEventTextArchive } from "./archive";
import { getEvents } from "./index";
import { fetchOriginalListingText, listingImages, withArchivedRegistration } from "./listing-text";
import { localizeListingText } from "./localize-text";
import type { EventSource, Language, LocalizedEvent } from "./types";

type Description = {
  text: string;
  source: EventSource;
  translated: boolean;
};

const savedEvents = new Map<string, LocalizedEvent>();
for (const event of eventFeed.events as LocalizedEvent[]) {
  for (const { id } of event.listings) {
    if (!savedEvents.has(id)) savedEvents.set(id, event);
  }
  savedEvents.set(event.id, event);
}
const savedImages: Record<string, string> = eventFeed.images;
const preferredDescriptionListings = new Set([
  "sola:3n2ya76yc543g", // Confirmed Huaqiu speakers and session topics
  "sola:3n3o74hinsazc", // Founders Pitch registration instructions for speakers and audience
  "sola:3n3qrfucrw73d", // TapNow's required registration form
  "sola:3n32efbnge5fj", // Vibe Jam submission rules and schedule
  "sola:3n3o7se3kp2zc", // Dec 17 Founders Breakfast speaker and room
  "sola:3n4cazzuggkz3", // Western GTM Roast pass eligibility and interpretation
  "sola:3n32efbzimhfj", // SmallWOD admission instructions and Luma application link
]);

export function getSavedEventImage(url: string | null) {
  return url ? savedImages[url] ?? null : null;
}

async function getListingText(source: EventSource, url: string) {
  "use cache: remote";
  cacheLife({ revalidate: 300 });
  return fetchOriginalListingText({ source, url });
}

function decodeEventId(id: string) {
  try {
    return decodeURIComponent(id);
  } catch {
    return null;
  }
}

function getSavedEvent(id: string) {
  const eventId = decodeEventId(id);
  return eventId ? savedEvents.get(eventId) : undefined;
}

const getLiveEventSummary = cache(async (id: string) => {
  const eventId = decodeEventId(id);
  if (!eventId) return null;

  await connection();
  const { events } = await getEvents();
  return events.find((item) => item.id === eventId || item.listings.some((listing) => listing.id === eventId)) ?? null;
});

export async function getPageEventSummary(id: string) {
  return getSavedEvent(id) ?? getLiveEventSummary(id);
}

async function loadDetails(event: LocalizedEvent, refresh: boolean) {
  const archive = await readEventTextArchive();
  const originals = (await Promise.all(event.listings.map(async ({ id, source, url }) => {
    let record = archive[url];
    if (refresh) {
      try {
        const original = await getListingText(source, url);
        record = localizeListingText(original, record);
      } catch (error) {
        console.error(`Failed to load listing details for ${id}`, error);
      }
    }
    return record ? { id, source, url, ...record } : null;
  }))).filter((record) => record !== null);

  const descriptions: Record<Language, Description | null> = { en: null, zh: null };
  for (const language of ["en", "zh"] as const) {
    const selected = originals.find((record) => preferredDescriptionListings.has(record.id) && record.descriptions[language])
      ?? originals.find((record) => record.descriptions[language]);
    const description = selected?.descriptions[language];
    if (selected && description) {
      descriptions[language] = { text: description, source: selected.source, translated: selected.translated.includes(language) };
    }
  }

  const [publishedCover] = listingImages(originals.map(({ original }) => original.imageUrl));
  const imageUrl = publishedCover ?? event.imageUrl;
  const images = listingImages(originals.flatMap(({ original }) => original.images ?? []))
    .filter((image) => image !== imageUrl);
  const registrationArchive = refresh ? Object.fromEntries(originals.map((record) => [record.url, record])) : archive;

  return {
    event: { ...withArchivedRegistration(event, registrationArchive), imageUrl, thumbnailUrl: imageUrl === event.imageUrl ? event.thumbnailUrl : null },
    descriptions,
    images,
    originals,
  };
}

export const getEventDetails = cache(async (id: string) => {
  const event = await getLiveEventSummary(id);
  return event ? loadDetails(event, true) : null;
});

export async function getPageEventDetails(id: string) {
  const event = getSavedEvent(id);
  return event ? loadDetails(event, false) : getEventDetails(id);
}
