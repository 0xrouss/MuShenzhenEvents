import type { EventTextArchive } from "./localize-text";
import type { CalendarEvent, EventListing, EventSource, ScheduleEvent } from "./types";

export type OriginalListingText = {
  title: string;
  description: string | null;
  imageUrl?: string | null;
  images?: string[];
  registrationClosed?: boolean;
};

type ListingReference = { source: EventSource; url: string };

export function withArchivedRegistration<T extends ScheduleEvent>(event: T, archive: EventTextArchive): T {
  const listings = event.listings.map((listing): EventListing => {
    if (listing.status === "cancelled") return listing;
    const closed = archive[listing.url]?.original.registrationClosed;
    if (typeof closed !== "boolean") return listing;

    if (listing.source === "sola") {
      // The Sola calendar already carries organizer closures. Capacity can change independently.
      if (listing.status !== "scheduled" || closed === (listing.registrationClosed ?? false)) return listing;
      return { ...listing, registrationClosed: closed };
    }

    const status = closed ? "closed" : "scheduled";
    return status === listing.status ? listing : { ...listing, status };
  });
  if (listings.every((listing, index) => listing === event.listings[index])) return event;

  const primary = listings.find(({ id }) => id === event.id);
  return { ...event, listings, status: primary?.status ?? event.status };
}

export function listingImageUrl(value: unknown): string | null {
  if (typeof value !== "string" || !URL.canParse(value)) return null;
  const image = new URL(value);
  if (image.protocol !== "https:" || image.username || image.password || image.port) return null;

  if (image.hostname === "images.lumacdn.com") {
    // Luma also embeds resized versions of the same upload in descriptions.
    image.pathname = image.pathname.replace(/^\/cdn-cgi\/image\/[^/]+(?=\/(?:uploads|api-uploads|event-social)\/)/, "");
    if (!/^\/(?:uploads|api-uploads|event-social)\/.+/.test(image.pathname)) return null;
  } else if (image.hostname !== "datastore.sola.day" || image.pathname === "/") {
    return null;
  }

  image.search = "";
  image.hash = "";
  return image.href;
}

export function listingImages(values: unknown[]): string[] {
  return [...new Set(values.map(listingImageUrl).filter((url) => url !== null))];
}

type LumaDescriptionNode = { type?: string; attrs?: { src?: unknown }; content?: LumaDescriptionNode[] };
type LumaPageData = {
  event?: { api_id?: unknown; cover_url?: unknown; visibility?: unknown };
  description_mirror?: LumaDescriptionNode;
  registration_availability?: unknown;
  waitlist_active?: unknown;
};
type LumaEventData = {
  "@type"?: string | string[];
  name?: unknown;
  description?: unknown;
  image?: unknown;
  startDate?: string;
  endDate?: string;
  eventStatus?: string;
  location?: { "@type"?: string; name?: unknown };
};

function lumaPageData(markup: string): LumaPageData | undefined {
  const script = markup.match(/<script\b[^>]*\bid=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i)?.[1];
  if (!script) return undefined;
  try {
    return JSON.parse(script)?.props?.pageProps?.initialData?.data;
  } catch {
    return undefined;
  }
}

function lumaDescriptionImages(node: LumaDescriptionNode | undefined): unknown[] {
  if (!node) return [];
  const children = Array.isArray(node.content) ? node.content.flatMap(lumaDescriptionImages) : [];
  return node.type === "image" ? [node.attrs?.src, ...children] : children;
}

function lumaRegistrationClosed(data: LumaPageData | undefined): boolean | undefined {
  switch (data?.registration_availability) {
    case "sold-out": return data.waitlist_active !== true;
    case "open":
    case "waitlist": return false;
    default: return undefined;
  }
}

export async function fetchOriginalListingText({ source, url }: ListingReference): Promise<OriginalListingText> {
  const listing = new URL(url);
  if (listing.protocol !== "https:") throw new Error("Expected an HTTPS event listing");

  if (source === "sola") {
    const id = listing.pathname.match(/^\/event\/detail\/([a-z0-9]+)\/?$/i)?.[1];
    if (listing.hostname !== "sola.day" || !id) throw new Error("Invalid Sola event URL");

    const response = await fetch(`https://api.sola.day/api/v1/events/${id}?include_participants=false`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`Sola event returned HTTP ${response.status}`);

    const event: {
      title?: unknown;
      content?: unknown;
      image_url?: unknown;
      registration_full?: unknown;
      waitlist_enabled?: unknown;
    } = await response.json();
    if (typeof event.title !== "string") throw new Error("Sola returned an invalid event");
    // Keep the text of inline image captions and omit embedded binary data from the text archive.
    const description = typeof event.content === "string"
      ? event.content.replace(/!\[([^\]\n]*)\]\(\s*<?data:image\/[^>\s)]+>?\s*\)/gi, "$1")
      : null;
    const embedded = (description ?? "").matchAll(/!\[[^\]\n]*\]\(\s*(?:<([^>\s]+)>|([^\s)]+))/g);
    const registrationClosed = typeof event.registration_full === "boolean" && typeof event.waitlist_enabled === "boolean"
      ? event.registration_full && !event.waitlist_enabled
      : undefined;
    return {
      title: event.title,
      description,
      imageUrl: listingImageUrl(event.image_url),
      images: listingImages(Array.from(embedded, ([, angleUrl, plainUrl]) => angleUrl ?? plainUrl)),
      ...(registrationClosed !== undefined && { registrationClosed }),
    };
  }

  return (await fetchLumaListing(listing)).original;
}

async function fetchLumaListing(listing: URL) {
  if (listing.protocol !== "https:" || !["luma.com", "www.luma.com", "lu.ma"].includes(listing.hostname)) {
    throw new Error("Invalid Luma event URL");
  }

  const response = await fetch(listing, {
    headers: { Accept: "text/html", "Accept-Language": "en" },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Luma event returned HTTP ${response.status}`);

  const markup = await response.text();
  const blocks = markup.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const [, block] of blocks) {
    const event: LumaEventData = JSON.parse(block);
    if (!event["@type"]?.includes("Event") || typeof event.name !== "string") continue;
    const data = lumaPageData(markup);
    const coverImages = Array.isArray(event.image) ? event.image : [event.image];
    const registrationClosed = lumaRegistrationClosed(data);
    const original: OriginalListingText = {
      title: event.name,
      description: typeof event.description === "string" ? event.description : null,
      imageUrl: listingImageUrl(data?.event?.cover_url) ?? listingImages(coverImages)[0] ?? null,
      images: listingImages(lumaDescriptionImages(data?.description_mirror)),
      ...(registrationClosed !== undefined && { registrationClosed }),
    };
    return { event, original, data };
  }

  throw new Error("Luma did not publish event description data");
}

export async function fetchPublicLumaEvent(url: string): Promise<CalendarEvent> {
  const { event, original, data } = await fetchLumaListing(new URL(url));
  const id = data?.event?.api_id;
  const start = Date.parse(event.startDate ?? "");
  const end = Date.parse(event.endDate ?? "");
  if (data?.event?.visibility !== "public" || typeof id !== "string" || !/^evt-[a-z0-9]+$/i.test(id)
    || !Number.isFinite(start) || !Number.isFinite(end) || end < start) {
    throw new Error("Luma did not publish a valid public event schedule");
  }

  const venue = event.location?.["@type"] === "Place" ? event.location.name : null;
  return {
    id: `luma:${id}`,
    source: "luma",
    title: original.title,
    startAt: new Date(start).toISOString(),
    endAt: new Date(end).toISOString(),
    allDay: false,
    status: event.eventStatus === "https://schema.org/EventCancelled" ? "cancelled" : "scheduled",
    location: typeof venue === "string" ? venue.trim() || null : null,
    imageUrl: original.imageUrl ?? null,
    url,
  };
}
