import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useState } from "react";
import { addDays, daysInRange, formatDay, mondayOfWeek, startOfMonth, type DatedEvent } from "../lib/events/days";
import { useLanguage } from "./language-provider";

const monthLabel = { month: "long", year: "numeric" } as const;
const shortWeekday = { weekday: "short" } as const;
const fullDate = { weekday: "long", month: "long", day: "numeric" } as const;

export function AgendaCalendar({ activeDay, firstDay, lastDay, eventsByDay, selectDate }: {
  activeDay: string;
  firstDay: string;
  lastDay: string;
  eventsByDay: ReadonlyMap<string, DatedEvent[]>;
  selectDate: (date: string) => void;
}) {
  const { locale, text } = useLanguage();
  const headingId = useId();
  const [month, setMonth] = useState(() => startOfMonth(activeDay));
  const previousMonth = startOfMonth(month, -1);
  const nextMonth = startOfMonth(month, 1);
  const canGoBack = previousMonth >= startOfMonth(firstDay);
  const canGoForward = nextMonth <= startOfMonth(lastDay);
  const weekStart = mondayOfWeek(month);
  const lastWeekStart = mondayOfWeek(addDays(nextMonth, -1));
  const weeks = Array.from({ length: 6 }, (_, index) => addDays(weekStart, 7 * index))
    .filter((start) => start <= lastWeekStart);

  return (
    <aside className="agenda-sidebar" aria-label={text.jumpToDate}>
      <div className="agenda-calendar-header">
        <h2 id={headingId} aria-live="polite">{formatDay(month, monthLabel, locale)}</h2>
        <div className="agenda-calendar-nav">
          <button
            type="button"
            aria-label={text.previousPeriod.month}
            aria-disabled={!canGoBack}
            onClick={() => { if (canGoBack) setMonth(previousMonth); }}
          >
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={text.nextPeriod.month}
            aria-disabled={!canGoForward}
            onClick={() => { if (canGoForward) setMonth(nextMonth); }}
          >
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <table className="agenda-calendar" aria-labelledby={headingId}>
        <thead>
          <tr>
            {daysInRange(weekStart, addDays(weekStart, 6)).map((date) => (
              <th key={date} scope="col">{formatDay(date, shortWeekday, locale)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((start) => (
            <tr key={start}>
              {daysInRange(start, addDays(start, 6)).map((date) => {
                const inMonth = date >= month && date < nextMonth;
                const count = inMonth ? eventsByDay.get(date)?.length : undefined;
                const day = <time dateTime={date}>{Number(date.slice(-2))}</time>;

                return (
                  <td key={date}>
                    {count ? (
                      <button
                        className="agenda-calendar-day"
                        type="button"
                        aria-current={date === activeDay ? "true" : undefined}
                        aria-label={`${formatDay(date, fullDate, locale)} · ${text.eventCount(count)}`}
                        onClick={() => selectDate(date)}
                      >
                        {day}
                      </button>
                    ) : <span className="agenda-calendar-day">{inMonth ? day : null}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}
