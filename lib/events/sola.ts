import type { CalendarEvent, SourceEvent } from "./types";

export const SOLA_CALENDAR_URL = "https://sola.day/event/mushenzhen";
const SOLA_EVENTS_URL = "https://api.sola.day/api/v1/events";
const GROUP_NAME = "mushenzhen";
const publicVisibilities = new Set(["normal", "open_registration"]);
const testListingIds = new Set(["3n37ijqhrbsmc", "3n3ch32e2d37z"]);
const cancelledEventId = "3n32efba4iefj"; // Sola removed the Personal Agent talk from the group feed.
const publishedVenueById = new Map([
  ["3n3bnq6otvqyt", "OCT-LOFT Creative Cultural Park, Shenzhen"], // Area in the public Future Human Lab listing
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
  const address = addressLink ? undefined : placeAddress;
  const href = nameLink ?? addressLink;
  const venue = event.venue?.name?.trim();
  const place = (nameLink ? undefined : placeName) || address;
  const location = [...new Set([venue, place].filter(Boolean))].join(" · ");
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
    location: location || publishedVenueById.get(event.id) || null,
    ...((address || href) && { mapLocation: { ...(address && { address }), ...(href && { href }) } }),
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

  if (!events.some(({ id }) => id === `sola:${cancelledEventId}`)) {
    try {
      const response = await fetch(`${SOLA_EVENTS_URL}/${cancelledEventId}?include_participants=false`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(5_000),
      });
      if (!response.ok) throw new Error(`Sola event returned HTTP ${response.status}`);
      const event = (await response.json()) as SolaEvent;
      if (event.id === cancelledEventId) {
        const listing = readSolaEvent(event);
        if (listing?.status === "cancelled") events.push(listing);
      }
    } catch (error) {
      console.error(`Failed to confirm the Sola cancellation for ${cancelledEventId}`, error);
    }
  }

  return events;
}
