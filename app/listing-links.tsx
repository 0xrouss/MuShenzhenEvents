"use client";

import { ArrowUpRight } from "lucide-react";
import { formatListingRange, listingTimesDiffer, shenzhenDay } from "../lib/events/days";
import { isRegistrationClosed, type LocalizedEvent } from "../lib/events/types";
import { sourceNames } from "../lib/language";
import { useLanguage } from "./language-provider";

export function ListingLinks({ event, title, hideClosed = false }: { event: LocalizedEvent; title: string; hideClosed?: boolean }) {
  const { language, text } = useLanguage();
  const differentTimes = listingTimesDiffer(event);
  const includeDate = differentTimes && event.listings.some((listing) => shenzhenDay(listing.startAt) !== shenzhenDay(event.startAt));

  return (
    <div className="event-labels">
      {event.listings.map((listing) => (
        <div className="event-listing" key={listing.id}>
          <a
            className={`event-source event-source-${listing.source}`}
            href={listing.url}
            target="_blank"
            rel="noreferrer"
            aria-label={text.listingFor(sourceNames[listing.source], title)}
          >
            {sourceNames[listing.source]} <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          {differentTimes && <span className="listing-time">{formatListingRange(listing, language, includeDate)}</span>}
          {(listing.status === "cancelled" || (!hideClosed && isRegistrationClosed(listing))) && (
            <span className="event-status">{listing.status === "cancelled" ? text.cancelled : text.closed}</span>
          )}
        </div>
      ))}
    </div>
  );
}
