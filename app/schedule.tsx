"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarDays, CalendarX, ChevronDown, History, List, MapPin } from "lucide-react";
import { parseCalendarSpan, scheduleEventHref, type CalendarSpan } from "../lib/events/calendar";
import {
  addDays, daysInRange, formatDay, formatListingRange, formatShenzhenTime, groupEventsByStartDay,
  listingTimesDiffer, parseCalendarDay, shenzhenDay,
  type DatedEvent,
} from "../lib/events/days";
import type { EventSource, EventsFeed } from "../lib/events/types";
import { eventClosure, eventLocation, eventTitle, sourceNames } from "../lib/language";
import { AgendaCalendar } from "./agenda-calendar";
import { AgendaDay, AgendaEventCard } from "./agenda-cards";
import { EventClosureBadge } from "./event-closure-badge";
import { useLanguage } from "./language-provider";
import { ListingLinks } from "./listing-links";
import { RouteLoading } from "./route-loading";
import { ScheduleCalendar } from "./schedule-calendar";

type FeedState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; feed: EventsFeed };

const jumpDayOptions = { month: "short", day: "numeric", weekday: "short" } as const;

type ScheduleView = "list" | "calendar";

function setScheduleUrl(view: ScheduleView, day: string | null, showPast: boolean, span?: CalendarSpan) {
  const url = new URL(window.location.href);
  if (view === "calendar") url.searchParams.set("view", view);
  else url.searchParams.delete("view");
  if (view === "list" || span === "week") url.searchParams.delete("span");
  else if (span) url.searchParams.set("span", span);
  if (day) url.searchParams.set("day", day);
  else url.searchParams.delete("day");
  if (showPast) url.searchParams.set("past", "1");
  else url.searchParams.delete("past");
  if (url.href !== window.location.href) window.history.replaceState(null, "", url);
}

function useTodayInShenzhen(initialDay: string) {
  const [today, setToday] = useState(initialDay);

  useEffect(() => {
    let timer: number | undefined;

    function updateDay() {
      window.clearTimeout(timer);
      const now = Date.now();
      setToday(shenzhenDay(now));
      const [hour, minute] = formatShenzhenTime(new Date(now).toISOString()).split(":").map(Number);
      const minutesUntilMidnight = 24 * 60 - hour * 60 - minute;
      timer = window.setTimeout(updateDay, minutesUntilMidnight * 60_000 - now % 60_000);
    }

    updateDay();
    document.addEventListener("visibilitychange", updateDay);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", updateDay);
    };
  }, []);

  return today;
}

function EventThumbnail({ cover, thumbnail }: { cover: string; thumbnail: string | null }) {
  const [failed, setFailed] = useState<string[]>([]);
  const src = [thumbnail, cover].find((candidate) => candidate && !failed.includes(candidate));
  if (!src) return null;

  return (
    <Image
      className="event-thumbnail"
      src={src}
      alt=""
      width={120}
      height={120}
      unoptimized
      onError={() => setFailed((images) => [...images, src])}
    />
  );
}

function EventList({ events, day, showPast }: { events: DatedEvent[]; day: string; showPast: boolean }) {
  const { language, text } = useLanguage();
  return (
    <ol className="event-list" role="list">
      {events.map((event) => {
        const spansDays = event.firstDay !== event.lastDay;
        const differentStarts = event.listings.some((listing) => (
          listing.startAt !== event.startAt || listing.allDay !== event.allDay
        ));
        const differentTimes = listingTimesDiffer(event);
        const title = eventTitle(event, language);
        const closure = eventClosure(event, language);
        const location = eventLocation(event, language);
        const dateRange = spansDays && !differentTimes ? formatListingRange(event, language, true) : null;

        return (
          <li key={event.id}>
            <AgendaEventCard
              thumbnail={event.imageUrl && <EventThumbnail key={event.imageUrl} cover={event.imageUrl} thumbnail={event.thumbnailUrl} />}
              title={(
                <Link className="event-title-link" href={scheduleEventHref(event.id, day, { showPast })}>
                  {title}
                  {closure && <>{" "}<EventClosureBadge label={closure.label} /></>}
                </Link>
              )}
              time={differentStarts ? text.timesVary : event.allDay || spansDays ? (
                event.allDay ? text.allDay : text.multiDay
              ) : (
                <>
                  <time dateTime={event.startAt}>{formatShenzhenTime(event.startAt)}</time>
                  {!differentTimes && event.startAt !== event.endAt && (
                    <> – <time dateTime={event.endAt}>
                      {shenzhenDay(event.endAt) === event.firstDay ? formatShenzhenTime(event.endAt) : "24:00"}
                    </time></>
                  )}
                </>
              )}
              details={(dateRange || location) && (
                <>
                  {dateRange && <p className="event-meta"><CalendarDays aria-hidden="true" size={16} /> {dateRange}</p>}
                  {location && <p className="event-meta event-location"><MapPin aria-hidden="true" size={16} /> <span>{location}</span></p>}
                </>
              )}
              actions={<ListingLinks event={event} title={title} hideClosed={closure !== null} />}
            />
          </li>
        );
      })}
    </ol>
  );
}

function scrollToDate(day: string, focusHeading = false) {
  const section = document.getElementById(`schedule-${day}`);
  section?.scrollIntoView({ block: "start" });
  if (focusHeading) section?.querySelector("h2")?.focus({ preventScroll: true });
}

function ReadySchedule({ feed, initialDay, retry }: { feed: EventsFeed; initialDay: string; retry: () => void }) {
  const { locale, text } = useLanguage();
  const searchParams = useSearchParams();
  const view = searchParams.get("view") === "calendar" ? "calendar" : "list";
  const requestedDay = parseCalendarDay(searchParams.get("day"));
  const today = useTodayInShenzhen(initialDay);
  // A historical bookmark opens the archive. Midnight alone should keep the upcoming view.
  const [linkedPastDay] = useState(() => requestedDay !== null && requestedDay < today ? requestedDay : null);
  const hasPastEvents = feed.events.some(({ startAt }) => shenzhenDay(startAt) < today);
  const showPast = hasPastEvents && (searchParams.get("past") === "1" || (linkedPastDay !== null && requestedDay === linkedPastDay));
  const schedule = useRef<HTMLDivElement>(null);
  const { eventsByDay, days, datedEvents, lastDay } = useMemo(() => {
    const eventsByDay = groupEventsByStartDay(feed.events, showPast ? undefined : today);
    const days = [...eventsByDay];
    const datedEvents = days.flatMap(([, events]) => events);
    const lastDay = datedEvents.reduce((latest, event) => event.lastDay > latest ? event.lastDay : latest, "");
    return { eventsByDay, days, datedEvents, lastDay };
  }, [feed.events, showPast, today]);
  const firstStartDay = days[0]?.[0];
  const firstDay = showPast ? firstStartDay : today;
  const lastStartDay = days.at(-1)?.[0];
  const listDay = requestedDay ? days.find(([day]) => day >= requestedDay)?.[0] ?? lastStartDay : undefined;
  const unavailableSources = (Object.keys(sourceNames) as EventSource[])
    .filter((source) => feed.sources[source]?.status === "unavailable");

  useEffect(() => {
    if (view === "list" && listDay) scrollToDate(listDay);
  }, [listDay, view]);

  function changeView(nextView: ScheduleView) {
    if (view === nextView) return;
    if (schedule.current && schedule.current.getBoundingClientRect().top < 0) {
      schedule.current.scrollIntoView({ block: "start" });
    }
    setScheduleUrl(nextView, requestedDay, showPast);
  }

  function selectDate(day: string) {
    if (view === "list") scrollToDate(day, true);
    setScheduleUrl(view, day, showPast);
  }

  function togglePastEvents() {
    const day = view === "calendar" && !showPast ? addDays(today, -1) : null;
    setScheduleUrl(view, day, !showPast);
    schedule.current?.scrollIntoView({ block: "start" });
  }

  const jumpDates = view === "calendar" && firstDay
    ? daysInRange(firstDay, lastDay)
    : days.map(([day]) => day);

  return (
    <>
      {unavailableSources.length > 0 && (
        <div className="feed-notice" role="status">
          <span>{text.unavailable(unavailableSources.map((source) => sourceNames[source]))}</span>
          <button className="control" onClick={retry}>{text.retry}</button>
        </div>
      )}

      <div ref={schedule} className="schedule-content" data-has-past={hasPastEvents || undefined}>
        {feed.events.length > 0 && (
          <div className="schedule-toolbar" data-view={view}>
            <div className="view-switcher" role="group" aria-label={text.scheduleView}>
              <button type="button" aria-pressed={view === "list"} onClick={() => changeView("list")}>
                <List aria-hidden="true" size={16} /> {text.listView}
              </button>
              <button type="button" aria-pressed={view === "calendar"} onClick={() => changeView("calendar")}>
                <CalendarDays aria-hidden="true" size={16} /> {text.calendarView}
              </button>
            </div>
            <div className="schedule-actions">
              <span className="schedule-total">{text.eventCount(datedEvents.length)}</span>
              {jumpDates.length > 0 && (
                <div className="date-jump">
                  <select
                    className="control"
                    aria-label={text.jumpToDate}
                    value=""
                    onChange={(event) => selectDate(event.currentTarget.value)}
                  >
                    <option value="" disabled>{text.jumpToDate}</option>
                    {jumpDates.map((day) => (
                      <option key={day} value={day}>{formatDay(day, jumpDayOptions, locale)}</option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden="true" size={14} />
                </div>
              )}
              {hasPastEvents && (
                <button className="control past-events-toggle" type="button" aria-pressed={showPast} onClick={togglePastEvents}>
                  <History aria-hidden="true" size={16} /> {text.pastEvents}
                </button>
              )}
            </div>
          </div>
        )}

        {!firstDay || !firstStartDay ? (
          <div className="schedule-message schedule-load" role="status">
            <span className="message-icon"><CalendarX aria-hidden="true" size={22} /></span>
            <p>{hasPastEvents ? text.noUpcomingEvents : text.noEvents}</p>
          </div>
        ) : view === "calendar" ? (
          <ScheduleCalendar
            events={datedEvents}
            requestedDay={requestedDay}
            span={parseCalendarSpan(searchParams.get("span"))}
            firstDay={firstDay}
            lastDay={lastDay}
            showPast={showPast}
            selectDate={selectDate}
            selectSpan={(day, span) => setScheduleUrl("calendar", day, showPast, span)}
          />
        ) : (
          <div className="schedule-agenda">
            <AgendaCalendar
              key={listDay ?? firstStartDay}
              activeDay={listDay ?? firstStartDay}
              firstDay={firstStartDay}
              lastDay={lastStartDay ?? firstDay}
              eventsByDay={eventsByDay}
              selectDate={selectDate}
            />
            <div className="agenda-timeline">
              {days.map(([day, events]) => (
                <AgendaDay day={day} id={`schedule-${day}`} locale={locale} key={day}>
                  <EventList events={events} day={day} showPast={showPast} />
                </AgendaDay>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export function Schedule({ initialFeed, initialDay }: { initialFeed: EventsFeed | null; initialDay: string }) {
  const { text } = useLanguage();
  const [state, setState] = useState<FeedState>(() => initialFeed ? { status: "ready", feed: initialFeed } : { status: "error" });
  const [request, setRequest] = useState(0);

  useEffect(() => {
    if (request === 0) return;
    const controller = new AbortController();

    async function loadEvents() {
      try {
        const response = await fetch("/api/events", { signal: controller.signal });
        if (!response.ok) throw new Error("Events request failed");
        const feed: EventsFeed = await response.json();
        if (!Array.isArray(feed.events) || !feed.sources) throw new Error("Invalid events response");
        if (!controller.signal.aborted) setState({ status: "ready", feed });
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }

    void loadEvents();
    return () => controller.abort();
  }, [request]);

  function retry() {
    setState({ status: "loading" });
    setRequest((attempt) => attempt + 1);
  }

  if (state.status === "loading") {
    return <RouteLoading events />;
  }

  if (state.status === "error") {
    return (
      <div className="schedule-message schedule-load">
        <span className="message-icon"><CalendarX aria-hidden="true" size={22} /></span>
        <p role="alert">{text.loadError}</p>
        <button className="control" onClick={retry}>{text.retry}</button>
      </div>
    );
  }

  return <ReadySchedule feed={state.feed} initialDay={initialDay} retry={retry} />;
}
