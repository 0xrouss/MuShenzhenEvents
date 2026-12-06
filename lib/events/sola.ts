import type { CalendarEvent, SourceEvent } from "./types";

export const SOLA_CALENDAR_URL = "https://sola.day/event/mushenzhen";
const SOLA_EVENTS_URL = "https://api.sola.day/api/v1/events";
const GROUP_NAME = "mushenzhen";
const publicVisibilities = new Set(["normal", "open_registration"]);
const testListingIds = new Set(["3n37ijqhrbsmc", "3n3ch32e2d37z"]);
// The group feed omits these cancellations, but their public detail pages still confirm them.
const cancelledEventIds = [
  "3n32efba4iefj", // Personal Agent talk
  "3n3oekmttquzc", // Dec 7 PaXini visit
  "3n3njaullxrbn", // Dec 9 Wake-Up Session
];
// Meeting points and directions published in the listing descriptions.
const publishedVenueById = new Map<string, { location: string; place?: string; href?: string }>([
  ["3n3bnq6otvqyt", { location: "OCT-LOFT Creative Cultural Park, Shenzhen" }],
  ["3n3srgqnl4bln", { place: "Mu Entrance", location: "Entrance, C2 Exhibition Hall, OCT-LOFT North / 华侨城创意文化园北区 C2 展厅入口" }],
  ["3n3v5r4yoi6px", { location: "7-Eleven near SEG Plaza, Huaqiangbei / 华强北赛格广场附近的 7-Eleven" }],
  ["3n3rmoiwd6pln", { location: "Huangmugang Metro Station, Futian (meeting point) / 福田区黄木岗地铁站（集合）" }],
  ["3n3umj3i4hspx", { place: "Tenz Spa", location: "Tenz Spa, Futian / 福田区 · Tenz Spa", href: "https://surl.amap.com/dwaB4yuW5JO" }],
]);

type SolaEvent = {
  id: string;
  group: { name: string };
  title: string;
  start_time: string;
  end_time: string;
  visibility: string;
  status: string;
  venue: { name: string } | null;
  place: { name: string; address: string | null } | null;
  image_url: string | null;
  external_url?: string | null;
};

type SolaPage = {
  data: SolaEvent[];
  meta: { page: number; next_page: number | null };
};

function amapShareUrl(value: string | undefined) {
  return value?.match(/^(?:Amap[:：]\s*)?(https:\/\/surl\.amap\.com\/[a-z\d]+)$/i)?.[1];
}

function readSolaEvent(event: SolaEvent): SourceEvent | null {
  if (event.group?.name !== GROUP_NAME || !publicVisibilities.has(event.visibility) || testListingIds.has(event.id)) return null;
  if (!event.id || !event.title?.trim() || !event.start_time || !event.end_time) {
    throw new Error("Sola returned an incomplete muShenzhen event");
  }

  const placeName = event.place?.name?.trim();
  const placeAddress = event.place?.address?.trim();
  const nameLink = amapShareUrl(placeName);
  const addressLink = amapShareUrl(placeAddress);
  const address = /^https?:\/\//i.test(placeAddress ?? "") || addressLink ? undefined : placeAddress;
  const venue = event.venue?.name?.trim();
  const place = (nameLink ? undefined : placeName) || address;
  const location = [...new Set([venue, place].filter(Boolean))].join(" · ");
  const published = publishedVenueById.get(event.id);
  const preferredVenue = published && (!location || location === published.place) ? published : undefined;
  const mapAddress = preferredVenue ? undefined : address;
  const href = preferredVenue?.href ?? nameLink ?? addressLink;
  let status: CalendarEvent["status"] = "scheduled";
  if (event.status === "closed") status = "closed";
  if (event.status === "cancelled" || event.status === "cancelling") status = "cancelled";

  return {
    id: `sola:${event.id}`,
    source: "sola",
    title: event.title.trim(),
    startAt: new Date(event.start_time).toISOString(),
    endAt: new Date(event.end_time).toISOString(),
    allDay: false,
    status,
    location: preferredVenue?.location ?? (location || null),
    ...((mapAddress || href) && { mapLocation: { ...(mapAddress && { address: mapAddress }), ...(href && { href }) } }),
    imageUrl: event.image_url?.startsWith("https://") ? event.image_url : null,
    url: `https://sola.day/event/detail/${encodeURIComponent(event.id)}`,
    externalUrl: event.external_url,
  };
}

export async function fetchSolaEvents(): Promise<SourceEvent[]> {
  const events: SourceEvent[] = [];
  const signal = AbortSignal.timeout(15_000);

  for (let page: number | null = 1; page !== null;) {
    const query = new URLSearchParams({ group_id: GROUP_NAME, page: String(page), limit: "100" });
    const response = await fetch(`${SOLA_EVENTS_URL}?${query}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal,
    });

    if (!response.ok) {
      throw new Error(`Sola events page ${page} returned HTTP ${response.status}`);
    }

    const payload = (await response.json()) as SolaPage;
    if (!Array.isArray(payload?.data) || payload.meta?.page !== page) {
      throw new Error(`Sola returned an invalid events page ${page}`);
    }
    const nextPage: number | null = payload.meta.next_page;
    if (nextPage !== null && nextPage !== page + 1) {
      throw new Error(`Sola returned invalid pagination for events page ${page}`);
    }

    for (const event of payload.data) {
      const listing = readSolaEvent(event);
      if (listing) events.push(listing);
    }

    page = nextPage;
  }

  const missingCancellations = cancelledEventIds.filter((id) => !events.some((event) => event.id === `sola:${id}`));
  const cancellations = await Promise.all(missingCancellations.map(async (id) => {
    try {
      const response = await fetch(`${SOLA_EVENTS_URL}/${id}?include_participants=false`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(5_000),
      });
      if (!response.ok) throw new Error(`Sola event returned HTTP ${response.status}`);
      const event = (await response.json()) as SolaEvent;
      if (event.id === id) {
        const listing = readSolaEvent(event);
        if (listing?.status === "cancelled") return listing;
      }
    } catch (error) {
      console.error(`Failed to confirm the Sola cancellation for ${id}`, error);
    }
    return null;
  }));
  events.push(...cancellations.filter((event) => event !== null));

  return events;
}
