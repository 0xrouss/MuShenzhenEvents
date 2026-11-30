"use client";

import { ArrowLeft, ArrowUpRight, CalendarDays, CalendarX, MapPin } from "lucide-react";
import Link from "next/link";
import { amapSearchUrl } from "../../../lib/amap";
import { formatDay } from "../../../lib/events/days";
import { AgendaDay, AgendaEventCard } from "../../agenda-cards";
import { useLanguage } from "../../language-provider";
import { ShenzhenHero } from "../../site-chrome";
import type { MakerDay, MakerOccurrence } from "./events";
import { makerText } from "./messages";
import styles from "./maker-agenda.module.css";

const shortDate = { month: "short", day: "numeric" } as const;

function MakerCard({ event }: { event: MakerOccurrence }) {
  const { language, locale, text } = useLanguage();
  const copy = makerText[language];
  const name = event.name[language];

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
          <a className={`event-source ${styles.details}`} href={event.source} target="_blank" rel="noreferrer" aria-label={copy.eventDetailsFor(name)}>
            {copy.eventDetails} <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          {event.mapQuery && (
            <a className={`event-source ${styles.map}`} href={amapSearchUrl(event.mapQuery)} target="_blank" rel="noreferrer" aria-label={`${text.openInAmap} · ${name}`}>
              <MapPin aria-hidden="true" size={14} /> {text.openInAmap}
            </a>
          )}
        </div>
      )}
    />
  );
}

export function MakerAgenda({ days, backHref }: { days: readonly MakerDay[]; backHref: string }) {
  const { language, locale, text } = useLanguage();
  const copy = makerText[language];

  return (
    <main id="main-content" className="shell main-content" tabIndex={-1}>
      <Link className="detail-back" href={backHref}>
        <ArrowLeft aria-hidden="true" size={17} /> {text.exploreNav}
      </Link>
      <ShenzhenHero title={copy.title} subtitle={copy.intro} />

      <div className={styles.agenda}>
        {days.length > 0 ? (
          <div className="agenda-timeline">
            {days.map(({ day, events }) => (
              <AgendaDay key={day} day={day} id={`maker-${day}`} locale={locale}>
                <ol className="event-list" role="list">
                  {events.map((event) => (
                    <li key={`${event.id}-${event.start}`}><MakerCard event={event} /></li>
                  ))}
                </ol>
              </AgendaDay>
            ))}
          </div>
        ) : (
          <div className={`schedule-message ${styles.empty}`} role="status">
            <span className="message-icon"><CalendarX aria-hidden="true" size={22} /></span>
            <p>{text.noUpcomingEvents}</p>
          </div>
        )}

        <aside className={styles.sources} aria-labelledby="maker-calendars">
          <h2 id="maker-calendars">{copy.moreEventCalendars}</h2>
          <a href="https://angelmr.dev/shenzhen" target="_blank" rel="noreferrer">
            {copy.angelCalendar} <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <a href="https://shenzhenassistant.com/events" target="_blank" rel="noreferrer">
            Shenzhen Assistant <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </aside>
      </div>
    </main>
  );
}
