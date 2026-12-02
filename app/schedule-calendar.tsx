"use client";

import { ChevronLeft, ChevronRight, Clock3 } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { buildCalendarLayout, scheduleEventHref, calendarSpans, type CalendarSpan } from "../lib/events/calendar";
import {
  addDays, daysInRange, formatDay, formatListingRange, formatShenzhenTime,
  listingTimesDiffer, mondayOfWeek, startOfMonth, type DatedEvent,
} from "../lib/events/days";
import { eventClosure, eventTitle } from "../lib/language";
import { CalendarMonth } from "./calendar-month";
import { EventClosureBadge } from "./event-closure-badge";
import { useLanguage } from "./language-provider";

const hourHeight = 62;
const shortDate = { month: "short", day: "numeric" } as const;
const fullDate = { ...shortDate, weekday: "long" } as const;
const monthLabel = { month: "long", year: "numeric" } as const;

function getCalendarPeriod(day: string, span: CalendarSpan) {
  if (span === "month") return { start: startOfMonth(day), end: addDays(startOfMonth(day, 1), -1) };
  if (span === "week") {
    const start = mondayOfWeek(day);
    return { start, end: addDays(start, 6) };
  }
  return { start: day, end: day };
}

function CalendarEvent({ event, href, style, extended = false, alternate = false, short = false }: {
  event: DatedEvent;
  href: string;
  style: CSSProperties;
  extended?: boolean;
  alternate?: boolean;
  short?: boolean;
}) {
  const { language, text } = useLanguage();
  const title = eventTitle(event, language);
  const closure = eventClosure(event, language);
  const range = formatListingRange(event, language, extended);
  const timesDiffer = listingTimesDiffer(event);
  const label = [title, range, timesDiffer ? text.timesVary : null, closure?.label].filter(Boolean).join(" · ");

  return (
    <Link
      className={extended ? "calendar-extended-event" : "calendar-event"}
      data-alternate={alternate || undefined}
      data-short={short || undefined}
      href={href}
      style={style}
      title={label}
      aria-label={label}
    >
      {extended ? null : (
        <span className="calendar-event-time">
          <span className="calendar-event-range">{range.replace(" – ", "–")}</span>
          <span className="calendar-event-start">{formatShenzhenTime(event.startAt)}</span>
          {timesDiffer ? <Clock3 size={11} aria-hidden="true" /> : null}
        </span>
      )}
      <span className="calendar-event-title">
        {closure && <EventClosureBadge label={closure.shortLabel} compact />}
        {title}
      </span>
    </Link>
  );
}

function CalendarTimeGrid({ events, span, activeDay, periodStart, periodEnd, firstDay, lastDay, showPast, openDay }: {
  events: DatedEvent[];
  span: Exclude<CalendarSpan, "month">;
  activeDay: string;
  periodStart: string;
  periodEnd: string;
  firstDay: string;
  lastDay: string;
  showPast: boolean;
  openDay: (date: string) => void;
}) {
  const { text, locale } = useLanguage();
  const week = span === "week";
  const scrollArea = useRef<HTMLDivElement>(null);
  const timeZone = useRef<HTMLDivElement>(null);
  const selectedDate = useRef<HTMLButtonElement>(null);

  const dates = useMemo(() => daysInRange(periodStart, periodEnd), [periodStart, periodEnd]);
  const { extended, timed, hours } = useMemo(() => buildCalendarLayout(dates, events, firstDay), [dates, events, firstDay]);
  const columns = `repeat(${dates.length}, minmax(${week ? "var(--calendar-min-day-width)" : "0"}, 1fr))`;
  const hasEvents = extended.length > 0 || hours.length > 0;
  const firstMinute = (hours[0] ?? 0) * 60;
  const timeGridStyle = {
    "--calendar-hour-height": `${hourHeight}px`,
    height: hours.length * hourHeight,
  } as CSSProperties;

  useEffect(() => {
    const area = scrollArea.current;
    const date = selectedDate.current;
    const zone = timeZone.current;
    if (!week || !area || !date || !zone) return;
    const dateOffset = date.getBoundingClientRect().left - area.getBoundingClientRect().left + area.scrollLeft;
    area.scrollLeft = dateOffset - zone.offsetWidth - area.clientLeft;
  }, [activeDay, week]);

  useEffect(() => {
    const area = scrollArea.current;
    if (
      !week || !area ||
      CSS.supports("container-type", "inline-size scroll-state") ||
      CSS.supports("animation-timeline", "scroll(inline)")
    ) return;

    const [startEdge, endEdge] = area.querySelectorAll(".calendar-scroll-edge");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        area.toggleAttribute(target === startEdge ? "data-more-start" : "data-more-end", intersectionRatio < 1);
      }
    }, { root: area, rootMargin: "0px 1px", threshold: 1 });
    observer.observe(startEdge);
    observer.observe(endEdge);
    return () => {
      observer.disconnect();
      area.removeAttribute("data-more-start");
      area.removeAttribute("data-more-end");
    };
  }, [week]);

  if (!week && !hasEvents) return <div className="schedule-message">{text.noEvents}</div>;

  return (
    <div
      className="calendar-scroll"
      data-span={span}
      ref={scrollArea}
      tabIndex={week ? 0 : undefined}
      role={week ? "group" : undefined}
      aria-label={week ? text.calendarSpan.week : undefined}
    >
      <div className="calendar-sheet" style={{ gridTemplateColumns: `var(--calendar-time-width) ${columns}` }}>
        {week ? (
          <>
            <span className="calendar-scroll-edge" data-edge="start" aria-hidden="true" />
            <span className="calendar-scroll-edge" data-edge="end" aria-hidden="true" />
            <div ref={timeZone} className="calendar-zone" title={text.shenzhenTime}>UTC+8</div>
            {dates.map((date) => (
              <button
                className="calendar-date"
                ref={date === activeDay ? selectedDate : undefined}
                type="button"
                data-active={date === activeDay || undefined}
                disabled={date < firstDay || date > lastDay}
                key={date}
                aria-label={text.openCalendarDay(formatDay(date, fullDate, locale))}
                onFocus={({ currentTarget }) => {
                  if (currentTarget.matches(":focus-visible")) {
                    currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                  }
                }}
                onClick={() => openDay(date)}
              >
                <time dateTime={date}>
                  <span>{formatDay(date, { weekday: "short" }, locale)}</span>
                  <strong>{Number(date.slice(-2))}</strong>
                </time>
              </button>
            ))}
          </>
        ) : null}

        {extended.length > 0 ? (
          <>
            <div className="calendar-extended-label">{text.allDay}<br />{text.multiDay}</div>
            <div
              className="calendar-extended"
              style={{ gridTemplateColumns: columns }}
              role="group"
              aria-label={`${text.allDay}, ${text.multiDay}`}
            >
              {extended.map(({ event, start, end, lane }) => (
                <CalendarEvent
                  key={event.id}
                  event={event}
                  href={scheduleEventHref(event.id, dates[start], { span, showPast })}
                  extended
                  style={{ gridColumn: `${start + 1} / ${end + 1}`, gridRow: lane + 1 }}
                />
              ))}
            </div>
          </>
        ) : null}

        {hours.length > 0 ? (
          <>
            <div className="calendar-hours" style={timeGridStyle} aria-hidden="true">
              {hours.map((hour) => <span key={hour}>{String(hour).padStart(2, "0")}:00</span>)}
            </div>
            {dates.map((date, index) => (
              <div
                className="calendar-column"
                key={date}
                style={timeGridStyle}
                role="group"
                aria-label={formatDay(date, fullDate, locale)}
              >
                {timed[index].map(({ event, start, end, lane, laneCount }) => (
                  <CalendarEvent
                    key={event.id}
                    event={event}
                    href={scheduleEventHref(event.id, date, { span, showPast })}
                    alternate={lane % 2 === 1}
                    short={end - start <= 35}
                    style={{
                      top: (start - firstMinute) * hourHeight / 60 + 1,
                      height: Math.max(3, (end - start) * hourHeight / 60 - 2),
                      left: `calc(${lane / laneCount * 100}% + 3px)`,
                      width: `calc(${100 / laneCount}% - 6px)`,
                    }}
                  />
                ))}
              </div>
            ))}
          </>
        ) : null}
        {hasEvents ? null : <div className="calendar-empty">{text.noEvents}</div>}
      </div>
    </div>
  );
}

export function ScheduleCalendar({ events, requestedDay, span, firstDay, lastDay, showPast, selectDate, selectSpan }: {
  events: DatedEvent[];
  requestedDay: string | null;
  span: CalendarSpan;
  firstDay: string;
  lastDay: string;
  showPast: boolean;
  selectDate: (date: string) => void;
  selectSpan: (date: string, span: CalendarSpan) => void;
}) {
  const { text, locale } = useLanguage();
  const heading = useRef<HTMLHeadingElement>(null);
  let activeDay = requestedDay ?? firstDay;
  if (activeDay < firstDay) activeDay = firstDay;
  if (activeDay > lastDay) activeDay = lastDay;
  const { start, end } = getCalendarPeriod(activeDay, span);
  const previous = addDays(start, -1);
  const next = addDays(end, 1);
  const periodLabel = span === "month"
    ? formatDay(start, monthLabel, locale)
    : span === "day"
      ? formatDay(start, fullDate, locale)
      : `${formatDay(start, shortDate, locale)} – ${formatDay(end, shortDate, locale)}`;

  function openDay(date: string) {
    selectSpan(date, "day");
    heading.current?.focus({ preventScroll: true });
  }

  return (
    <section className="schedule-calendar" aria-labelledby="calendar-period">
      <div className="calendar-toolbar">
        <h2 ref={heading} id="calendar-period" tabIndex={-1} aria-live="polite">{periodLabel}</h2>
        <div className="view-switcher calendar-span-switcher" role="group" aria-label={text.calendarPeriod}>
          {calendarSpans.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={span === option}
              onClick={() => { if (span !== option) selectSpan(activeDay, option); }}
            >
              {text.calendarSpan[option]}
            </button>
          ))}
        </div>
        <div className="calendar-nav">
          <button
            className="control"
            type="button"
            aria-label={text.previousPeriod[span]}
            disabled={previous < firstDay}
            onClick={() => selectDate(previous)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            className="control"
            type="button"
            aria-label={text.nextPeriod[span]}
            disabled={next > lastDay}
            onClick={() => selectDate(next)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {span === "month" ? (
        <CalendarMonth
          events={events}
          monthStart={start}
          monthEnd={end}
          activeDay={activeDay}
          firstDay={firstDay}
          lastDay={lastDay}
          showPast={showPast}
          openDay={openDay}
        />
      ) : (
        <CalendarTimeGrid
          events={events}
          span={span}
          activeDay={activeDay}
          periodStart={start}
          periodEnd={end}
          firstDay={firstDay}
          lastDay={lastDay}
          showPast={showPast}
          openDay={openDay}
        />
      )}
    </section>
  );
}
