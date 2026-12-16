import type { EventListing, ScheduleEvent, SourceEvent } from "./types";

// Map a second listing to the primary listing for the same event.
const confirmedPairs = new Map([
  ["sola:3n32ef4wgkyfj", "luma:evt-4IprTjPuE6vfuLX"], // Opening ceremony
  ["sola:3n2yajaopju3g", "luma:evt-1ujrglKvfV8cVvj"], // Startup Grind Shenzhen
  ["sola:3n2yajazg3m3g", "luma:evt-2BfqezBKA0fEUjI"], // ClawCon Shenzhen
  ["sola:3n2ya76yc543g", "luma:evt-oXDaHN8ZYVjU1KA"], // Huaqiu on-device computing session
  ["sola:3n2ya76tarq3g", "luma:evt-OsGJ3CdtuFtxeHY"], // AI assurance workshop and panel
  ["sola:3n32ef546rjfj", "luma:evt-BLs8e0GHr7G3HCq"], // Ralphthon DayDream
  ["sola:3n32efauvhufj", "luma:evt-HVj97mJTdyD9RHP"], // AAIF Shenzhen meetup
  ["sola:3n37bugfzrvrk", "sola:3n3hharnbaotc"], // Reissued Hong Lok Club Farm trip
  ["sola:3n3o74hinsazc", "luma:evt-7uaCjE2ylTcmO5R"], // Founders Pitch Shenzhen
  ["sola:3n32ef7ln3ifj", "sola:3n46aqf554mz3"], // Reissued Education & Sustainability Day overview
  ["sola:3n32efb2o2efj", "luma:evt-21bGDTwIJBzAb5I"], // Proof of Intelligence AI Ideathon
  ["sola:3n3o7ketkjbzc", "luma:evt-qS8OavmJHN1VijX"], // Dec 13 Founders Breakfast coffee mixer
  ["sola:3n3qrfucrw73d", "luma:evt-fdLyYcq82ggtdus"], // TapNow short film workshop
  ["sola:3n3o7se3kp2zc", "luma:evt-Q91PEWCpTbxoM9S"], // Dec 17 Founders Breakfast #003
]);
const preferredVenueListings = new Set([
  "sola:3n3o74hinsazc", // Founders Pitch moved from Room B to Workshop Room C on Sola.
  "sola:3n3hguvda4ltc", // Founders Breakfast #001 specifies Room B.
  "sola:3n4en63dkooz3", // The 14:30 agent panel specifies Space A within C2.
  "sola:3n4cazzuggkz3", // Western GTM Roast specifies Room B.
  "sola:3n3o7se3kp2zc", // The Dec 17 talk moved to Room B on Sola.
]);

function comparableTitle(title: string): string {
  const parts = title.normalize("NFKC").toLowerCase()
    .split(/\s+\/\s+|\|/u)
    .map((part) => part.replace(/[^\p{L}\p{N}]+/gu, " ").trim())
    .filter(Boolean);

  if (parts.length === 2 && parts.some((part) => /\p{Script=Han}/u.test(part))) {
    const englishTitle = parts.find((part) => part.includes(" ") && /^[\p{Script=Latin}\p{N} ]+$/u.test(part));
    return englishTitle ?? parts.sort().join(" / ");
  }

  return parts.join(" / ");
}

function lumaPath(url: string | null | undefined): string | null {
  if (!url || !URL.canParse(url)) return null;
  const { hostname, pathname, protocol } = new URL(url);
  if (protocol !== "https:" || !["luma.com", "www.luma.com", "lu.ma"].includes(hostname)) return null;
  return pathname.replace(/\/+$/, "") || null;
}

function listingDetails({ id, source, title, url, startAt, endAt, allDay, status }: SourceEvent): EventListing {
  return { id, source, title, url, startAt, endAt, allDay, status };
}

export function deduplicateEvents(events: SourceEvent[]): ScheduleEvent[] {
  const lumaEvents = events.filter((event) => event.source === "luma");
  const solaEvents = events.filter((event) => event.source === "sola");
  const matches = new Map<SourceEvent, SourceEvent>();
  const matchedSola = new Set<SourceEvent>();
  const eventsById = new Map(events.map((event) => [event.id, event]));

  for (const [secondaryId, primaryId] of confirmedPairs) {
    const primary = eventsById.get(primaryId);
    const secondary = eventsById.get(secondaryId);
    if (primary && secondary) {
      matches.set(primary, secondary);
      matchedSola.add(secondary);
    }
  }

  function matchUnique(rule: (luma: SourceEvent, sola: SourceEvent) => boolean) {
    const candidates = new Map<SourceEvent, SourceEvent[]>();
    const solaMatchCounts = new Map<SourceEvent, number>();

    for (const luma of lumaEvents) {
      if (matches.has(luma)) continue;
      const possible = solaEvents.filter((sola) => !matchedSola.has(sola) && !matches.has(sola) && rule(luma, sola));
      candidates.set(luma, possible);
      for (const sola of possible) {
        solaMatchCounts.set(sola, (solaMatchCounts.get(sola) ?? 0) + 1);
      }
    }

    for (const [luma, possible] of candidates) {
      if (possible.length === 1 && solaMatchCounts.get(possible[0]) === 1) {
        matches.set(luma, possible[0]);
        matchedSola.add(possible[0]);
      }
    }
  }

  matchUnique((luma, sola) => {
    // Sessions may link to a longer parent event for registration.
    if (luma.startAt !== sola.startAt || luma.endAt !== sola.endAt || luma.allDay !== sola.allDay) return false;
    const linkedPath = lumaPath(sola.externalUrl);
    return linkedPath !== null && (
      linkedPath === lumaPath(luma.url) || linkedPath === `/event/${luma.id.slice("luma:".length)}`
    );
  });

  matchUnique((luma, sola) => {
    if (luma.startAt !== sola.startAt || luma.allDay !== sola.allDay) return false;
    const title = comparableTitle(luma.title);
    return title !== "" && title === comparableTitle(sola.title);
  });

  return events.filter((event) => !matchedSola.has(event)).map((event) => {
    const other = matches.get(event);
    const { externalUrl: _externalUrl, ...primary } = event;
    const venue = other?.location && preferredVenueListings.has(other.id) ? other : event;
    // Sola replaced the generic coffee mixer with the speaker announcement and poster.
    // Keep the calendar ID and times stable while using the updated listing first.
    const listings = other ? [event, other] : [event];
    if (other?.id === "sola:3n3o7se3kp2zc") listings.reverse();
    if (venue !== event) delete primary.mapLocation;
    const mapLocation = venue.mapLocation ?? (!venue.location || venue.location === other?.location ? other?.mapLocation : undefined);
    return {
      ...primary,
      title: listings[0].title,
      location: venue.location ?? other?.location ?? null,
      ...(mapLocation && { mapLocation }),
      imageUrl: listings[0].imageUrl ?? listings[1]?.imageUrl ?? null,
      listings: listings.map(listingDetails),
    };
  });
}
