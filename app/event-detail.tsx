"use client";

import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { formatDay, formatListingRange, listingTimesDiffer, shenzhenDay } from "../lib/events/days";
import type { EventMap } from "../lib/events/event-map";
import type { EventSource, Language, LocalizedEvent } from "../lib/events/types";
import { eventLocation, eventTitle, locales, sourceNames } from "../lib/language";
import { useLanguage } from "./language-provider";
import { ListingLinks } from "./listing-links";

type DescriptionView = { content: ReactNode; source: EventSource; translated: boolean };

function EventMapPreview({ src, title }: { src: string; title: string }) {
  const previewRef = useRef<HTMLIFrameElement>(null);

  useLayoutEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    if (preview.getAttribute("src") !== src) preview.src = src;
    // AMap needs a visible viewport. Unload the iframe when Next hides this route.
    return () => preview.removeAttribute("src");
  }, [src]);

  return (
    <iframe
      ref={previewRef}
      src={src}
      title={title}
      width={800}
      height={240}
      loading="lazy"
      referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-same-origin"
      inert
      tabIndex={-1}
    />
  );
}

export function EventDetail({ event, descriptions, images, map, backHref }: {
  event: LocalizedEvent;
  descriptions: Record<Language, DescriptionView | null>;
  images: string[];
  map: EventMap | null;
  backHref: string;
}) {
  const { language, locale, text } = useLanguage();
  const eventId = useId();
  const [missingImages, setMissingImages] = useState<string[]>([]);
  const title = eventTitle(event, language);
  const location = eventLocation(event, language);
  const date = formatDay(shenzhenDay(event.startAt), { weekday: "long", month: "long", day: "numeric", year: "numeric" }, locale);
  const descriptionLanguage = descriptions[language] ? language : language === "en" ? "zh" : "en";
  const description = descriptions[descriptionLanguage];
  const time = listingTimesDiffer(event) ? text.timesVary : formatListingRange(event, language, false);
  const cover = [event.imageUrl, event.thumbnailUrl].find((image) => image && !missingImages.includes(image));
  const photos = images.filter((image) => !missingImages.includes(image));

  function hideImage(image: string) {
    setMissingImages((missing) => missing.includes(image) ? missing : [...missing, image]);
  }

  return (
    <div className="shell detail-page">
      <Link className="detail-back" href={backHref}>
        <ArrowLeft size={17} aria-hidden="true" /> {text.schedule}
      </Link>

      <section className={cover ? "detail-hero detail-hero-with-cover" : "detail-hero"} aria-labelledby={`${eventId}-title`}>
        <div className="detail-heading">
          <p className="detail-date"><CalendarDays size={17} aria-hidden="true" /> {date}</p>
          <h1 id={`${eventId}-title`}>{title}</h1>
          <div className="detail-facts">
            <p><Clock3 size={17} aria-hidden="true" /> {time}</p>
            {location && (
              <p>
                <MapPin size={17} aria-hidden="true" />
                <span>
                  <span id={`${eventId}-location`}>{location}</span>
                  {map && !map.previewUrl && (
                    <>{" · "}<a className="detail-location-link" href={map.href} target="_blank" rel="noreferrer" aria-describedby={`${eventId}-location`}>{text.searchInAmap}</a></>
                  )}
                </span>
              </p>
            )}
          </div>
        </div>
        {cover && (
          <a className="detail-cover" href={event.imageUrl ?? cover} target="_blank" rel="noreferrer" aria-label={text.openCover(title)}>
            <Image src={cover} alt="" fill unoptimized loading="eager" fetchPriority="high" onError={() => hideImage(cover)} />
          </a>
        )}
      </section>

      {map?.previewUrl && location && (
        <div className="detail-map">
          <EventMapPreview src={map.previewUrl} title={text.locationMap(location)} />
          <a className="detail-map-link" href={map.href} target="_blank" rel="noreferrer" aria-describedby={`${eventId}-location`}>
            {text.openInAmap} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="detail-grid">
        <aside className="detail-panel detail-sources" aria-labelledby={`${eventId}-listings`}>
          <h2 id={`${eventId}-listings`}>{text.originalListings}</h2>
          <ListingLinks event={event} title={title} />
        </aside>

        <article className="detail-panel detail-about" aria-labelledby={`${eventId}-description`}>
          <div className="detail-about-heading">
            <h2 id={`${eventId}-description`}>{text.about}</h2>
            {description && (
              <span className="detail-attribution">
                {description.translated ? text.translatedFrom(sourceNames[description.source]) : text.from(sourceNames[description.source])}
              </span>
            )}
          </div>
          {description ? (
            <>
              {descriptionLanguage !== language && (
                <p className="detail-language-note">{text.originalLanguage[descriptionLanguage]}</p>
              )}
              <div className="detail-prose" lang={locales[descriptionLanguage]}>{description.content}</div>
            </>
          ) : (
            <p className="detail-language-note">{text.noDescription}</p>
          )}
          {photos.length > 0 && (
            <section className="detail-gallery" aria-labelledby={`${eventId}-images`}>
              <h3 id={`${eventId}-images`}>{text.eventImages}</h3>
              <div className="detail-photos">
                {photos.map((photo, index) => (
                  <a className="detail-photo" key={photo} href={photo} target="_blank" rel="noreferrer" aria-label={text.openEventImage(title, index + 1)}>
                    <Image src={photo} alt="" fill unoptimized loading="lazy" onError={() => hideImage(photo)} />
                  </a>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
