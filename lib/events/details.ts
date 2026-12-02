import { cacheLife } from "next/cache";
import { cache } from "react";
import { readEventTextArchive } from "./archive";
import { getEvents } from "./index";
import { fetchOriginalListingText, listingImages } from "./listing-text";
import { localizeListingText } from "./localize-text";
import type { EventSource, Language } from "./types";

type Description = {
  text: string;
  source: EventSource;
  translated: boolean;
};

async function getListingText(source: EventSource, url: string) {
  "use cache: remote";
  cacheLife({ revalidate: 300 });
  return fetchOriginalListingText({ source, url });
}

export const getEventSummary = cache(async (id: string) => {
  let eventId: string;
  try {
    eventId = decodeURIComponent(id);
  } catch {
    return null;
  }

  const { events } = await getEvents();
  return events.find((item) => item.id === eventId || item.listings.some((listing) => listing.id === eventId)) ?? null;
});

export const getEventDetails = cache(async (id: string) => {
  const [event, archive] = await Promise.all([getEventSummary(id), readEventTextArchive()]);
  if (!event) return null;

  const originals = (await Promise.all(event.listings.map(async ({ id, source, url }) => {
    let record = archive[url];
    try {
      const original = await getListingText(source, url);
      record = localizeListingText(original, record);
    } catch (error) {
      console.error(`Failed to load listing details for ${id}`, error);
    }
    return record ? { id, source, url, ...record } : null;
  }))).filter((record) => record !== null);

  const descriptions: Record<Language, Description | null> = { en: null, zh: null };
  for (const language of ["en", "zh"] as const) {
    const selected = originals.find((record) => record.descriptions[language]);
    const description = selected?.descriptions[language];
    if (selected && description) {
      descriptions[language] = { text: description, source: selected.source, translated: selected.translated.includes(language) };
    }
  }

  const [publishedCover] = listingImages(originals.map(({ original }) => original.imageUrl));
  const imageUrl = publishedCover ?? event.imageUrl;
  const images = listingImages(originals.flatMap(({ original }) => original.images ?? []))
    .filter((image) => image !== imageUrl);

  return {
    event: { ...event, imageUrl, thumbnailUrl: imageUrl === event.imageUrl ? event.thumbnailUrl : null },
    descriptions,
    images,
    originals,
  };
});
