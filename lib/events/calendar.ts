import type { DatedEvent } from "./days";

export const calendarSpans = ["day", "week", "month"] as const;
export type CalendarSpan = typeof calendarSpans[number];

export function parseCalendarSpan(value: unknown): CalendarSpan {
  return value === "day" || value === "month" ? value : "week";
}

export function scheduleEventHref(id: string, date: string, { span, showPast }: {
  span?: CalendarSpan;
  showPast: boolean;
}): string {
  const params = new URLSearchParams({ day: date });
  if (span) {
    params.set("view", "calendar");
    if (span !== "week") params.set("span", span);
  }
  if (showPast) params.set("past", "1");
  return `/events/${encodeURIComponent(id)}?${params}`;
}

type EventInterval = { event: DatedEvent; start: number; end: number };
type PlacedInterval = EventInterval & { lane: number; laneCount: number };

function placeIntervals(intervals: EventInterval[]): PlacedInterval[] {
  const placements: PlacedInterval[] = [];
  let group: Omit<PlacedInterval, "laneCount">[] = [];
  let laneEnds: number[] = [];
  let groupEnd = -Infinity;

  function closeGroup() {
    for (const interval of group) {
      placements.push({ ...interval, laneCount: laneEnds.length });
    }
    group = [];
    laneEnds = [];
  }

  const sorted = [...intervals].sort((a, b) => a.start - b.start || b.end - a.end);
  for (const interval of sorted) {
    if (interval.start >= groupEnd) {
      closeGroup();
      groupEnd = interval.end;
    }
    const freeLane = laneEnds.findIndex((end) => end <= interval.start);
    const lane = freeLane === -1 ? laneEnds.length : freeLane;
    laneEnds[lane] = interval.end;
    groupEnd = Math.max(groupEnd, interval.end);
    group.push({ ...interval, lane });
  }
  closeGroup();
  return placements;
}

export function buildCalendarLayout(dates: string[], events: DatedEvent[], visibleFrom?: string) {
  const firstDay = visibleFrom ? dates.find((date) => date >= visibleFrom) : dates[0];
  const lastDay = dates.at(-1);
  const extended: EventInterval[] = [];
  const timed = dates.map((): EventInterval[] => []);
  const dateIndices = new Map(dates.map((date, index) => [date, index]));
  let earliest = Infinity;
  let latest = -Infinity;

  for (const event of events) {
    if (!firstDay || !lastDay || event.lastDay < firstDay || event.firstDay > lastDay) continue;

    if (event.allDay || event.firstDay !== event.lastDay) {
      const start = dateIndices.get(event.firstDay < firstDay ? firstDay : event.firstDay) ?? 0;
      const end = (dateIndices.get(event.lastDay) ?? dates.length - 1) + 1;
      extended.push({ event, start, end });
      continue;
    }

    const index = dateIndices.get(event.firstDay);
    if (index === undefined) continue;
    const midnight = Date.parse(`${event.firstDay}T00:00:00+08:00`);
    const start = (Date.parse(event.startAt) - midnight) / 60_000;
    // Give instant events a marker without altering the displayed source times.
    const end = Math.min(24 * 60, Math.max(start + 1, (Date.parse(event.endAt) - midnight) / 60_000));
    timed[index].push({ event, start, end });
    earliest = Math.min(earliest, start);
    latest = Math.max(latest, end);
  }

  const firstHour = Math.floor(earliest / 60);
  const hours = Number.isFinite(firstHour)
    ? Array.from({ length: Math.ceil(latest / 60) - firstHour }, (_, index) => firstHour + index)
    : [];

  return { extended: placeIntervals(extended), timed: timed.map(placeIntervals), hours };
}
