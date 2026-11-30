import type { EventSource } from "./types";

export type OriginalListingText = {
  title: string;
  description: string | null;
  imageUrl?: string | null;
  images?: string[];
};

type ListingReference = { source: EventSource; url: string };

export function listingImageUrl(value: unknown): string | null {
  if (typeof value !== "string" || !URL.canParse(value)) return null;
  const image = new URL(value);
  if (image.protocol !== "https:" || image.username || image.password || image.port) return null;

  if (image.hostname === "images.lumacdn.com") {
    // Luma also embeds resized versions of the same upload in descriptions.
    image.pathname = image.pathname.replace(/^\/cdn-cgi\/image\/[^/]+(?=\/(?:uploads|event-social)\/)/, "");
    if (!/^\/(?:uploads|event-social)\/.+/.test(image.pathname)) return null;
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
type LumaPageData = { event?: { cover_url?: unknown }; description_mirror?: LumaDescriptionNode };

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

    const event: { title?: unknown; content?: unknown; image_url?: unknown } = await response.json();
    if (typeof event.title !== "string") throw new Error("Sola returned an invalid event");
    const description = typeof event.content === "string" ? event.content : null;
    const embedded = (description ?? "").matchAll(/!\[[^\]\n]*\]\(\s*(?:<([^>\s]+)>|([^\s)]+))/g);
    return {
      title: event.title,
      description,
      imageUrl: listingImageUrl(event.image_url),
      images: listingImages(Array.from(embedded, ([, angleUrl, plainUrl]) => angleUrl ?? plainUrl)),
    };
  }

  if (!["luma.com", "www.luma.com", "lu.ma"].includes(listing.hostname)) {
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
    const event: { "@type"?: string | string[]; name?: unknown; description?: unknown; image?: unknown } = JSON.parse(block);
    if (!event["@type"]?.includes("Event") || typeof event.name !== "string") continue;
    const data = lumaPageData(markup);
    const coverImages = Array.isArray(event.image) ? event.image : [event.image];
    return {
      title: event.name,
      description: typeof event.description === "string" ? event.description : null,
      imageUrl: listingImageUrl(data?.event?.cover_url) ?? listingImages(coverImages)[0] ?? null,
      images: listingImages(lumaDescriptionImages(data?.description_mirror)),
    };
  }

  throw new Error("Luma did not publish event description data");
}
