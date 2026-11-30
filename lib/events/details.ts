import { unstable_cache } from "next/cache";
import { cache } from "react";
import { readEventTextArchive } from "./archive";
import { getEvents } from "./index";
import { fetchOriginalListingText, listingImageUrl, listingImages } from "./listing-text";
import { localizeListingText } from "./localize-text";
import type { EventSource, Language } from "./types";

type Description = {
  text: string;
  source: EventSource;
  translated: boolean;
};

const getNewListingText = unstable_cache(
  async (source: EventSource, url: string) => localizeListingText(await fetchOriginalListingText({ source, url })),
  ["mushenzhen-event-details"],
  { revalidate: 3_600 },
);

export const getEventDetails = cache(async (id: string) => {
  let eventId: string;
  try {
    eventId = decodeURIComponent(id);
  } catch {
    return null;
  }

  const [{ events }, archive] = await Promise.all([getEvents(), readEventTextArchive()]);
  const event = events.find((item) => item.id === eventId || item.listings.some((listing) => listing.id === eventId));
  if (!event) return null;

  const originals = (await Promise.all(event.listings.map(async ({ id, source, url }) => {
    let record = archive[url];
    if (record?.original.imageUrl === undefined) {
      try {
        const fresh = await getNewListingText(source, url);
        const { imageUrl, images } = fresh.original;
        record = record ? { ...record, original: { ...record.original, imageUrl, images } } : fresh;
      } catch (error) {
        console.error(`Failed to load listing details for ${id}`, error);
      }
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

  const imageUrl = listingImages(originals.map(({ original }) => original.imageUrl))[0] ?? listingImageUrl(event.imageUrl);
  const images = listingImages(originals.flatMap(({ original }) => original.images ?? []))
    .filter((image) => image !== imageUrl);

  return {
    event: { ...event, imageUrl, thumbnailUrl: imageUrl === event.imageUrl ? event.thumbnailUrl : null },
    descriptions,
    images,
    originals,
  };
});
