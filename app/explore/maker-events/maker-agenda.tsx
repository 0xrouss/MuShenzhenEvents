"use client";

import { ArrowRight, CalendarDays, CalendarX, MapPin } from "lucide-react";
import Link from "next/link";
import { formatDay } from "../../../lib/events/days";
import { AgendaDay, AgendaEventCard } from "../../agenda-cards";
import { useLanguage } from "../../language-provider";
import { ShenzhenHero } from "../../site-chrome";
import { withExploreCategory, type Category } from "../categories";
import { guideText } from "../recommendations";
import type { MakerDay, MakerOccurrence } from "./events";
import { makerText } from "./messages";
import styles from "./maker-agenda.module.css";

const shortDate = { month: "short", day: "numeric" } as const;

function MakerCard({ event, category }: { event: MakerOccurrence; category?: Category }) {
  const { language, locale, text } = useLanguage();
  const copy = makerText[language];
  const guide = guideText[language];
  const name = event.name[language];
  const href = withExploreCategory(`/explore/maker-events/${event.id}`, category);

  return (
    <AgendaEventCard
      title={name}
      time={event.end ? text.multiDay : event.hours}
      details={(
        <>
          {event.end && (
            <p className="event-meta">
              <CalendarDays aria-hidden="true" size={16} />
              <span>
                <time dateTime={event.start}>{formatDay(event.start, shortDate, locale)}</time> –{" "}
                <time dateTime={event.end}>{formatDay(event.end, shortDate, locale)}</time>
              </span>
            </p>
          )}
          <p className="event-meta">
            <MapPin aria-hidden="true" size={16} />
            <span>
              {event.venue[language]}
              {language === "en" && event.mapQuery && (
                <span className={styles.venueChinese} lang="zh-CN">{event.venue.zh}</span>
              )}
            </span>
          </p>
          <p className={styles.description}>{event.description[language]}</p>
        </>
      )}
      actions={(
        <div className={`event-labels ${styles.actions}`}>
          <Link className={`event-source ${styles.details}`} href={href} prefetch={false} aria-label={copy.eventDetailsFor(name)}>
            {copy.eventDetails} <ArrowRight aria-hidden="true" size={14} />
          </Link>
          {event.mapQuery && (
            <Link className={`event-source ${styles.map}`} href={`${href}#location`} prefetch={false} aria-label={event.coordinates ? guide.mapFor(name) : guide.locationFor(name)}>
              <MapPin aria-hidden="true" size={14} /> {event.coordinates ? guide.map : guide.location}
            </Link>
          )}
        </div>
      )}
    />
  );
}

export function MakerAgenda({ days, backHref, category }: { days: readonly MakerDay[]; backHref: string; category?: Category }) {
  const { language, locale, text } = useLanguage();
  const copy = makerText[language];

  return (
    <main id="main-content" className="shell main-content" tabIndex={-1}>
      <Link className="detail-back" href={backHref}>
        {text.exploreNav}
      </Link>
      <ShenzhenHero title={copy.title} subtitle={copy.intro} />

      <div className={styles.agenda}>
        {days.length > 0 ? (
          <div className="agenda-timeline">
            {days.map(({ day, events }) => (
              <AgendaDay key={day} day={day} id={`maker-${day}`} locale={locale}>
                <ol className="event-list" role="list">
                  {events.map((event) => (
                    <li key={`${event.id}-${event.start}`}><MakerCard event={event} category={category} /></li>
                  ))}
                </ol>
              </AgendaDay>
            ))}
          </div>
        ) : (
          <div className="schedule-message" role="status">
            <span className="message-icon"><CalendarX aria-hidden="true" size={22} /></span>
            <p>{text.noUpcomingEvents}</p>
          </div>
        )}
      </div>
    </main>
  );
}
