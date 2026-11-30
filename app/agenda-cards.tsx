import type { ReactNode } from "react";
import { formatDay } from "../lib/events/days";

const shortDate = { month: "short", day: "numeric" } as const;
const weekday = { weekday: "long" } as const;

export function AgendaDay({ day, id, locale, children }: { day: string; id: string; locale: string; children: ReactNode }) {
  return (
    <section className="day-schedule" id={id}>
      <h2 className="day-heading" tabIndex={-1}>
        <time dateTime={day}>
          {formatDay(day, shortDate, locale)} <span>{formatDay(day, weekday, locale)}</span>
        </time>
      </h2>
      {children}
    </section>
  );
}

export function AgendaEventCard({ title, time, thumbnail, details, actions }: {
  title: ReactNode;
  time?: ReactNode;
  thumbnail?: ReactNode;
  details?: ReactNode;
  actions: ReactNode;
}) {
  return (
    <article className="event-card">
      {thumbnail}
      <header className="event-card-header">
        {time && <p className="event-time">{time}</p>}
        <h3 className="event-title">{title}</h3>
      </header>
      {details && <div className="event-card-meta">{details}</div>}
      <footer className="event-card-actions">{actions}</footer>
    </article>
  );
}
