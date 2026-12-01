import type { Metadata } from "next";
import { shenzhenDay } from "../../../lib/events/days";
import { getRequestLanguage } from "../../../lib/request-language";
import { exploreCategory, withExploreCategory } from "../categories";
import { upcomingMakerDays } from "./events";
import { MakerAgenda } from "./maker-agenda";
import { makerText } from "./messages";

export async function generateMetadata(): Promise<Metadata> {
  const text = makerText[await getRequestLanguage()];
  return { title: `${text.title} | muShenzhen`, description: text.intro };
}

export default async function MakerEventsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  const origin = exploreCategory(category);
  return <MakerAgenda days={upcomingMakerDays(shenzhenDay(Date.now()))} backHref={withExploreCategory("/explore", origin)} category={origin} />;
}
