import type { Metadata } from "next";
import { shenzhenDay } from "../../../lib/events/days";
import { getRequestLanguage } from "../../../lib/request-language";
import { categories } from "../recommendations";
import { upcomingMakerDays } from "./events";
import { MakerAgenda } from "./maker-agenda";
import { makerText } from "./messages";

export async function generateMetadata(): Promise<Metadata> {
  const text = makerText[await getRequestLanguage()];
  return { title: `${text.title} | muShenzhen`, description: text.intro };
}

export default async function MakerEventsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  const origin = categories.find((id) => id === category);
  const backHref = origin ? `/explore?category=${origin}` : "/explore";
  return <MakerAgenda days={upcomingMakerDays(shenzhenDay(Date.now()))} backHref={backHref} />;
}
