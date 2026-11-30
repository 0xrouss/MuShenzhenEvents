import type { Metadata } from "next";
import { getRequestLanguage } from "../../lib/request-language";
import { categories } from "./categories";
import { ExploreGuide } from "./explore-guide";
import { guideText } from "./recommendations";

export async function generateMetadata(): Promise<Metadata> {
  const text = guideText[await getRequestLanguage()];
  return { title: `${text.title} | muShenzhen`, description: text.intro };
}

export default async function ExplorePage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  return <ExploreGuide category={categories.find((id) => id === category)} />;
}
