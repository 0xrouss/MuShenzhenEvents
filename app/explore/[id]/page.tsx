import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getRequestLanguage } from "../../../lib/request-language";
import { RouteLoading } from "../../route-loading";
import { RouteTransition } from "../../route-transition";
import { categoryLabels, exploreCategory, withExploreCategory } from "../categories";
import { photoCredits } from "../photo-credits";
import { placeDetails, relatedPlaceLinks } from "../place-details";
import { recommendations } from "../recommendations";
import { VisitPage } from "../visit-page";

type Props = PageProps<"/explore/[id]">;

const backLabel = { en: "Explore", zh: "探索深圳" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const place = recommendations.find((item) => item.id === id);
  if (!place) notFound();
  const language = await getRequestLanguage();
  return { title: `${place.name[language]} | Explore Shenzhen`, description: place.description[language] };
}

async function ExplorePlaceContent({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const place = recommendations.find((item) => item.id === id);
  const details = placeDetails[id];
  if (!place || !details) notFound();
  const category = exploreCategory(query.category);

  return (
    <VisitPage
      name={place.name}
      description={place.description}
      category={categoryLabels[place.category]}
      district={place.district}
      appointment={place.appointment}
      photo={place.photo ? { src: `/explore/${place.photo}.webp`, subject: photoCredits[place.photo]?.subject } : undefined}
      details={details}
      coordinates={place.coordinates}
      copyAddress={place.coordinates || place.mapQuery ? details.address?.zh : undefined}
      back={{ href: withExploreCategory("/explore", category), label: backLabel }}
      related={relatedPlaceLinks(details.related, category)}
    />
  );
}

export default function ExplorePlacePage(props: Props) {
  return (
    <RouteTransition>
      <Suspense fallback={<div className="shell detail-page"><RouteLoading /></div>}>
        <ExplorePlaceContent {...props} />
      </Suspense>
    </RouteTransition>
  );
}
