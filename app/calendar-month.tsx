import Link from "next/link";
import { scheduleEventHref } from "../lib/events/calendar";
import { addDays, daysInRange, formatDay, formatShenzhenTime, mondayOfWeek, type DatedEvent } from "../lib/events/days";
import { eventClosure, eventTitle } from "../lib/language";
import { EventClosureBadge } from "./event-closure-badge";
import { useLanguage } from "./language-provider";

const weekday = { weekday: "short" } as const;
const fullDate = { weekday: "long", month: "long", day: "numeric" } as const;
const previewLimit = 3;

export function CalendarMonth({ events, monthStart, monthEnd, activeDay, firstDay, lastDay, showPast, openDay }: {
  events: DatedEvent[];
  monthStart: string;
  monthEnd: string;
  activeDay: string;
  firstDay: string;
  lastDay: string;
  showPast: boolean;
  openDay: (date: string) => void;
}) {
  const { language, locale, text } = useLanguage();
  const dates = daysInRange(mondayOfWeek(monthStart), addDays(mondayOfWeek(monthEnd), 6));

  return (
    <div className="calendar-month">
      {dates.slice(0, 7).map((date) => (
        <div className="calendar-month-weekday" key={date}>{formatDay(date, weekday, locale)}</div>
      ))}
      {dates.map((date) => {
        const inactive = date < monthStart || date > monthEnd || date < firstDay || date > lastDay;
        const dailyEvents = inactive ? [] : events.filter((event) => event.firstDay <= date && date <= event.lastDay);
        const previews = dailyEvents
          .sort((left, right) => Number(right.firstDay === date) - Number(left.firstDay === date))
          .slice(0, previewLimit);
        const remaining = dailyEvents.length - previews.length;
        const formattedDate = formatDay(date, fullDate, locale);
        const dayLabel = text.openCalendarDay(formattedDate);
        const label = dailyEvents.length ? `${dayLabel} · ${text.eventCount(dailyEvents.length)}` : dayLabel;

        return (
          <div
            className="calendar-month-cell"
            data-active={date === activeDay || undefined}
            data-inactive={inactive || undefined}
            key={date}
          >
            <button
              type="button"
              className="calendar-month-date"
              aria-label={label}
              disabled={inactive}
              onClick={() => openDay(date)}
            >
              <time dateTime={date}>{Number(date.slice(-2))}</time>
              {dailyEvents.length > 0 ? <span className="calendar-month-count">{dailyEvents.length}</span> : null}
            </button>
            {previews.length > 0 ? (
              <div className="calendar-month-events">
                {previews.map((event) => {
                  const title = eventTitle(event, language);
                  const closure = eventClosure(event, language);
                  const time = !event.allDay && event.firstDay === event.lastDay ? formatShenzhenTime(event.startAt) : null;
                  const label = closure ? [title, time, closure.label].filter(Boolean).join(" · ") : title;
                  return (
                    <Link
                      key={event.id}
                      className="calendar-month-event"
                      data-extended={!time || undefined}
                      href={scheduleEventHref(event.id, date, { span: "month", showPast })}
                      title={label}
                      aria-label={closure ? label : undefined}
                    >
                      {time && <time dateTime={event.startAt}>{time}</time>}
                      <span className="calendar-month-event-title">
                        {closure && <EventClosureBadge label={closure.shortLabel} compact />}
                        {title}
                      </span>
                    </Link>
                  );
                })}
                {remaining > 0 ? (
                  <button
                    type="button"
                    className="calendar-month-more"
                    aria-label={`${text.moreEvents(remaining)} · ${formattedDate}`}
                    onClick={() => openDay(date)}
                  >
                    {text.moreEvents(remaining)}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
