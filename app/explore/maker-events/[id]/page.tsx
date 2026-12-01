import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRequestLanguage } from "../../../../lib/request-language";
import { exploreCategory, withExploreCategory } from "../../categories";
import { relatedPlaceLinks } from "../../place-details";
import { VisitPage } from "../../visit-page";
import { makerEventDetails } from "../event-details";
import { makerEvents } from "../events";

type Props = PageProps<"/explore/maker-events/[id]">;
const makerLabel = { en: "Maker events", zh: "创客活动" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = makerEvents.find((item) => item.id === id);
  if (!event) notFound();
  const language = await getRequestLanguage();
  return { title: `${event.name[language]} | muShenzhen`, description: event.description[language] };
}

export default async function MakerEventDetailPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const event = makerEvents.find((item) => item.id === id);
  const details = makerEventDetails[id];
  if (!event || !details) notFound();
  const { references, ...visitDetails } = details;
  const category = exploreCategory(query.category);
  const hours = details.hours ?? (event.hours ? { en: event.hours, zh: event.hours } : undefined);

  return (
    <VisitPage
      name={event.name}
      category={makerLabel}
      dates={event.dates}
      programLinks={references}
      details={{ ...visitDetails, hours, address: event.venue }}
      coordinates={event.coordinates}
      copyAddress={event.mapQuery ? event.venue.zh : undefined}
      back={{ href: withExploreCategory("/explore/maker-events", category), label: makerLabel }}
      related={relatedPlaceLinks(details.related, category)}
    />
  );
}
