import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { parseCalendarSpan } from "../../../lib/events/calendar";
import { getEventDetails } from "../../../lib/events/details";
import { parseCalendarDay, shenzhenDay } from "../../../lib/events/days";
import { eventMap } from "../../../lib/events/event-map";
import { eventTitle } from "../../../lib/language";
import { getRequestLanguage } from "../../../lib/request-language";
import { EventDetail } from "../../event-detail";

type DetailPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ day?: string | string[]; view?: string | string[]; span?: string | string[]; past?: string | string[] }>;
};

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const [detail, language] = await Promise.all([getEventDetails(id), getRequestLanguage()]);
  return detail ? { title: `${eventTitle(detail.event, language)} | muShenzhen` } : {};
}

function renderDescription(description: NonNullable<Awaited<ReturnType<typeof getEventDetails>>>["descriptions"]["en"]) {
  if (!description) return null;
  return {
    source: description.source,
    translated: description.translated,
    content: (
      <Markdown remarkPlugins={[remarkGfm]} skipHtml disallowedElements={["img"]} components={{ h1: "h3", h2: "h3" }}>
        {description.text}
      </Markdown>
    ),
  };
}

export default async function EventPage({ params, searchParams }: DetailPageProps) {
  const [{ id }, { day, view, span, past }] = await Promise.all([params, searchParams]);
  const detail = await getEventDetails(id);
  if (!detail) notFound();
  const backDay = parseCalendarDay(day) ?? shenzhenDay(detail.event.startAt);
  const backParams = new URLSearchParams({ day: backDay });
  if (past === "1") backParams.set("past", past);
  if (view === "calendar") {
    backParams.set("view", view);
    const calendarSpan = parseCalendarSpan(span);
    if (calendarSpan !== "week") backParams.set("span", calendarSpan);
  }

  return (
    <EventDetail
      event={detail.event}
      descriptions={{ en: renderDescription(detail.descriptions.en), zh: renderDescription(detail.descriptions.zh) }}
      images={detail.images}
      map={eventMap(detail.event)}
      backHref={`/?${backParams}`}
    />
  );
}
