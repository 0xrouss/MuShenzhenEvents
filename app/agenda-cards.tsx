"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { formatDay } from "../lib/events/days";
import { EventCoverFallback } from "./event-cover-fallback";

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

export function EventThumbnail({ cover, thumbnail }: { cover: string | null; thumbnail: string | null }) {
  const [failed, setFailed] = useState<string[]>([]);
  const src = [thumbnail, cover].find((candidate) => candidate && !failed.includes(candidate));
  if (!src) return <EventCoverFallback className="event-thumbnail" />;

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

export function AgendaEventCard({ title, time, thumbnail, details, actions }: {
  title: ReactNode;
  time?: ReactNode;
  thumbnail?: ReactNode;
  details?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <article className="event-card">
      {thumbnail}
      <header className="event-card-header">
        {time && <p className="event-time">{time}</p>}
        <h3 className="event-title">{title}</h3>
      </header>
      {details && <div className="event-card-meta">{details}</div>}
      {actions && <footer className="event-card-actions">{actions}</footer>}
    </article>
  );
}
